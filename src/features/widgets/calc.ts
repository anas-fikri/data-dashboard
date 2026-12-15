/*
 * Field terhitung (T-068, ADR-0009, rencana G-7 §3.2/§4.1): aritmetika antar ukuran TERAGREGASI,
 * disimpan sebagai pohon ekspresi JSON tervalidasi — tidak pernah teks SQL. Node: {op: add|sub|mul|div,
 * args: [a, b]}, {op: neg, args: [a]}, daun ukuran {agg, column?} (aturan tipe sama dengan ukuran
 * biasa, dicek saat resolve), konstanta {const: n} (berhingga, |n| ≤ 1e15; di-bind sebagai parameter).
 * Batas bentuk (≤ 32 node, kedalaman ≤ 6, ≤ 8 agregat unik) dicek dengan penjelajah iteratif yang
 * berhenti di batas, SEBELUM rekursi apa pun — pohon raksasa/dalam dari klien tidak bisa memicu stack
 * overflow. Murni (tanpa I/O); dipakai server dan klien.
 */
import { z } from "zod";
import type { Agg } from "@/features/query/spec";

export const CALC_OPS = ["add", "sub", "mul", "div", "neg"] as const;
export type CalcOp = (typeof CALC_OPS)[number];
export const CALC_NODES_MAX = 32;
export const CALC_DEPTH_MAX = 6;
export const CALC_AGGS_MAX = 8;
export const CALC_CONST_MAX = 1e15;
export const CALC_LABEL_MAX = 60;
/** Ukuran bersyarat (T-ddvg): maksimal syarat per ukuran rumus (di-AND, seperti COUNTIFS/SUMIFS). */
export const CALC_COND_MAX = 3;
export const CALC_COND_TEXT_MAX = 200;
export const CALC_COND_OPS = [
  "eq",
  "neq",
  "gt",
  "gte",
  "lt",
  "lte",
  "contains",
  "is_null",
  "not_null",
] as const;
export type CalcCondOp = (typeof CALC_COND_OPS)[number];
/** Tanggal kalender 'YYYY-MM-DD' yang benar-benar ada (isian syarat tanggal). */
export function isCalendarDay(v: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (!m) return false;
  const t = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return (
    t.getUTCFullYear() === Number(m[1]) &&
    t.getUTCMonth() === Number(m[2]) - 1 &&
    t.getUTCDate() === Number(m[3])
  );
}
/** Operator tanpa nilai. */
export const condNoValue = (op: CalcCondOp) => op === "is_null" || op === "not_null";
const CALC_AGGS = [
  "sum",
  "avg",
  "count",
  "count_distinct",
  "count_blank",
  "min",
  "max",
] as const satisfies Agg[];

/** Pohon ekspresi; `C` = rujukan kolom (posisi di spec widget, nama di spec query). */
export type CalcExpr<C = number> =
  | { op: "add" | "sub" | "mul" | "div"; args: [CalcExpr<C>, CalcExpr<C>] }
  | { op: "neg"; args: [CalcExpr<C>] }
  | CalcLeaf<C>
  | { const: number };
/**
 * Ukuran rumus, opsional bersyarat (T-ddvg): hanya baris yang memenuhi SEMUA syarat `where` yang
 * diagregasi (COUNTIFS/SUMIFS) — dikompilasi ke `agg(...) FILTER (WHERE ...)`, nilai lewat parameter.
 */
export type CalcLeaf<C = number> = { agg: Agg; column?: C; where?: CalcCond<C>[] };
/** Satu syarat ukuran: kolom, operator tertutup, nilai (tidak ada untuk kosong/tidak kosong). */
export type CalcCond<C = number> = { column: C; op: CalcCondOp; value?: string | number | boolean };

export const isCalcLeaf = <C>(e: CalcExpr<C>): e is CalcLeaf<C> => "agg" in e;
export const isCalcConst = <C>(e: CalcExpr<C>): e is { const: number } => "const" in e;

/** Semua daun ukuran, urut kiri ke kanan (dengan duplikat). */
export function calcLeaves<C>(e: CalcExpr<C>): CalcLeaf<C>[] {
  if (isCalcLeaf(e)) return [e];
  if (isCalcConst(e)) return [];
  return e.args.flatMap((a) => calcLeaves(a));
}

/**
 * Syarat yang ikut menyaring "Lihat baris data" (T-9ahg): null = tidak ada daun bersyarat; { where } =
 * semua daun ukuran bersyarat sama (baris yang dibuka = baris yang dihitung); "mixed" = syarat tiap
 * bagian rumus berbeda / sebagian tanpa syarat (mis. Pendapatan [Wilayah = B] ÷ Pendapatan), jadi
 * tidak ada satu himpunan baris yang mewakili nilai itu — dialog memberi catatan.
 */
export function calcDrillWhere<C>(e: CalcExpr<C>): { where: CalcCond<C>[] } | "mixed" | null {
  const leaves = calcLeaves(e);
  // Urutan syarat (AND) tidak mengubah barisnya.
  const keys = leaves.map((l) =>
    JSON.stringify((l.where ?? []).map((w) => JSON.stringify(w)).sort()),
  );
  if (keys.every((k) => k === "[]")) return null;
  // Jumlah kosong bersyarat: baris yang dihitung juga harus kosong kolomnya — tidak diwakili syarat saja.
  if (leaves.some((l) => l.agg === "count_blank")) return "mixed";
  return keys.every((k) => k === keys[0]) ? { where: leaves[0]!.where! } : "mixed";
}

/** Pohon yang sama dengan rujukan kolom daun dipetakan (remap versi, posisi → nama). */
export function mapCalcColumns<A, B>(e: CalcExpr<A>, f: (c: A) => B): CalcExpr<B> {
  if (isCalcLeaf(e)) {
    const leaf: CalcLeaf<B> =
      e.column === undefined ? { agg: e.agg } : { agg: e.agg, column: f(e.column) };
    if (e.where?.length) leaf.where = e.where.map((w) => ({ ...w, column: f(w.column) }));
    return leaf;
  }
  if (isCalcConst(e)) return { const: e.const };
  if (e.op === "neg") return { op: "neg", args: [mapCalcColumns(e.args[0], f)] };
  return { op: e.op, args: [mapCalcColumns(e.args[0], f), mapCalcColumns(e.args[1], f)] };
}

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Batas bentuk tanpa rekursi: node ≤ 32, kedalaman ≤ 6 (daun tunggal = 1). Berhenti segera saat batas
 * terlewati, jadi biaya ≤ 33 node walau masukan berisi ribuan tingkat. Isi node dicek sesudahnya.
 */
function shapeProblem(v: unknown): string | null {
  const stack: { v: unknown; depth: number }[] = [{ v, depth: 1 }];
  let nodes = 0;
  while (stack.length) {
    const { v: n, depth } = stack.pop()!;
    if (++nodes > CALC_NODES_MAX)
      return `Rumus terlalu panjang (maksimal ${CALC_NODES_MAX} bagian).`;
    if (depth > CALC_DEPTH_MAX) {
      return `Rumus terlalu bertingkat (maksimal ${CALC_DEPTH_MAX} tingkat kurung).`;
    }
    if (isObject(n) && Array.isArray(n.args)) {
      // Larik args lebih dari 2 ditolak saat parse; di sini cukup dibatasi agar tidak menelusuri ribuan.
      for (const a of n.args.slice(0, 3)) stack.push({ v: a, depth: depth + 1 });
    }
  }
  return null;
}

type Parsed<C> = { ok: true; expr: CalcExpr<C> } | { ok: false; message: string };
const bad = (message: string) => ({ ok: false, message }) as const;
const keysOk = (o: Record<string, unknown>, allowed: string[]) =>
  Object.keys(o).every((k) => allowed.includes(k));

/** Parse satu node (rekursi aman: kedalaman sudah dibatasi shapeProblem). */
function parseNode<C>(v: unknown, column: z.ZodType<C>): Parsed<C> {
  if (!isObject(v)) return bad("Bagian rumus tidak dikenal.");
  if ("op" in v) {
    if (!keysOk(v, ["op", "args"])) return bad("Bagian rumus tidak dikenal.");
    const op = z.enum(CALC_OPS).safeParse(v.op);
    if (!op.success) return bad("Operator rumus hanya +, −, ×, ÷, dan negatif.");
    const n = op.data === "neg" ? 1 : 2;
    if (!Array.isArray(v.args) || v.args.length !== n) {
      return bad(
        op.data === "neg" ? "Negatif butuh satu bagian." : "Operator butuh dua bagian rumus.",
      );
    }
    const args: CalcExpr<C>[] = [];
    for (const a of v.args) {
      const p = parseNode(a, column);
      if (!p.ok) return p;
      args.push(p.expr);
    }
    return op.data === "neg"
      ? { ok: true, expr: { op: "neg", args: [args[0]!] } }
      : { ok: true, expr: { op: op.data, args: [args[0]!, args[1]!] } };
  }
  if ("const" in v) {
    if (!keysOk(v, ["const"])) return bad("Bagian rumus tidak dikenal.");
    const c = v.const;
    if (typeof c !== "number" || !Number.isFinite(c) || Math.abs(c) > CALC_CONST_MAX) {
      return bad(
        "Angka di rumus harus angka biasa dengan nilai mutlak maksimal 1.000.000.000.000.000.",
      );
    }
    return { ok: true, expr: { const: c } };
  }
  if ("agg" in v) {
    if (!keysOk(v, ["agg", "column", "where"])) return bad("Bagian rumus tidak dikenal.");
    const agg = z.enum(CALC_AGGS).safeParse(v.agg);
    if (!agg.success) return bad("Agregasi di rumus tidak dikenal.");
    const where = parseWhere(v.where, column);
    if (!where.ok) return where;
    const extra = where.where ? { where: where.where } : {};
    if (v.column === undefined) {
      if (agg.data !== "count") return bad("Agregasi di rumus ini membutuhkan kolom.");
      return { ok: true, expr: { agg: "count", ...extra } };
    }
    const col = column.safeParse(v.column);
    if (!col.success) return bad("Kolom di rumus tidak valid.");
    return { ok: true, expr: { agg: agg.data, column: col.data, ...extra } };
  }
  return bad("Bagian rumus tidak dikenal.");
}

/** Syarat ukuran (T-ddvg): tidak ada = tanpa syarat; larik 1..3 syarat berbentuk tertutup. */
function parseWhere<C>(
  v: unknown,
  column: z.ZodType<C>,
): { ok: true; where?: CalcCond<C>[] } | { ok: false; message: string } {
  if (v === undefined) return { ok: true };
  if (!Array.isArray(v) || v.length === 0) return bad("Syarat ukuran tidak valid.");
  if (v.length > CALC_COND_MAX) {
    return bad(`Satu ukuran maksimal ${CALC_COND_MAX} syarat.`);
  }
  const out: CalcCond<C>[] = [];
  for (const w of v) {
    if (!isObject(w) || !keysOk(w, ["column", "op", "value"])) {
      return bad("Syarat ukuran tidak valid.");
    }
    const col = column.safeParse(w.column);
    if (!col.success) return bad("Kolom syarat tidak valid.");
    const op = z.enum(CALC_COND_OPS).safeParse(w.op);
    if (!op.success) return bad("Operator syarat tidak dikenal.");
    if (condNoValue(op.data)) {
      if (w.value !== undefined) return bad("Syarat kosong/tidak kosong tidak memakai nilai.");
      out.push({ column: col.data, op: op.data });
      continue;
    }
    const val = w.value;
    const okValue =
      (typeof val === "string" && val.length <= CALC_COND_TEXT_MAX) ||
      typeof val === "boolean" ||
      (typeof val === "number" && Number.isFinite(val) && Math.abs(val) <= CALC_CONST_MAX);
    if (!okValue)
      return bad("Nilai syarat wajib diisi (teks maks. 200 karakter atau angka biasa).");
    if (typeof val === "string" && !val.trim()) return bad("Nilai syarat wajib diisi.");
    out.push({ column: col.data, op: op.data, value: val as string | number | boolean });
  }
  return { ok: true, where: out };
}

/** Kunci agregat unik (agregasi + kolom + syarat). */
const aggKey = <C>(l: CalcLeaf<C>) =>
  `${l.agg}\n${JSON.stringify(l.column ?? null)}\n${JSON.stringify(l.where ?? null)}`;

/** Validasi penuh satu pohon (bentuk → isi → jumlah agregat unik). */
export function parseCalcExpr<C>(v: unknown, column: z.ZodType<C>): Parsed<C> {
  const shape = shapeProblem(v);
  if (shape) return bad(shape);
  const p = parseNode(v, column);
  if (!p.ok) return p;
  const leaves = calcLeaves(p.expr);
  if (!leaves.length) return bad("Rumus harus memuat minimal satu ukuran (mis. Total Pendapatan).");
  if (new Set(leaves.map(aggKey)).size > CALC_AGGS_MAX) {
    return bad(`Rumus memakai terlalu banyak ukuran berbeda (maksimal ${CALC_AGGS_MAX}).`);
  }
  return p;
}

/** Skema zod pohon ekspresi dengan rujukan kolom `column` (pesan Indonesia, tanpa rekursi zod). */
export function calcExprSchema<C>(column: z.ZodType<C>) {
  return z.unknown().transform((v, ctx): CalcExpr<C> => {
    const p = parseCalcExpr(v, column);
    if (!p.ok) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: p.message });
      return z.NEVER;
    }
    return p.expr;
  });
}

export const calcLabelSchema = z
  .string()
  .trim()
  .min(1, "Nama field terhitung wajib diisi.")
  .max(CALC_LABEL_MAX, `Nama field terhitung maksimal ${CALC_LABEL_MAX} karakter.`);

/**
 * Hanya penjumlahan/pengurangan ukuran Total/Jumlah tanpa konstanta: nilai keseluruhan = jumlah nilai
 * kategori, jadi boleh untuk pai (irisan "Lainnya" = sisa) dan total grafik "N teratas dari M".
 */
export function isAdditiveCalc<C>(e: CalcExpr<C>): boolean {
  if (isCalcLeaf(e)) return e.agg === "sum" || e.agg === "count" || e.agg === "count_blank";
  if (isCalcConst(e)) return false;
  if (e.op === "mul" || e.op === "div") return false;
  return e.args.every((a) => isAdditiveCalc(a));
}

const OP_TEXT: Record<CalcOp, string> = { add: "+", sub: "−", mul: "×", div: "÷", neg: "−" };
const PREC: Record<CalcOp, number> = { add: 1, sub: 1, mul: 2, div: 2, neg: 3 };

/**
 * Teks rumus untuk dibaca manusia ("(Total Pendapatan − Total Biaya) ÷ Total Pendapatan"); kurung
 * hanya bila perlu. `leaf` memberi nama ukuran; angka format id-ID.
 */
export function calcText<C>(e: CalcExpr<C>, leaf: (l: CalcLeaf<C>) => string): string {
  const go = (n: CalcExpr<C>, parent: number, right: boolean): string => {
    if (isCalcLeaf(n)) return leaf(n);
    if (isCalcConst(n)) return n.const.toLocaleString("id-ID", { maximumFractionDigits: 6 });
    const p = PREC[n.op];
    const text =
      n.op === "neg"
        ? `−${go(n.args[0], p, false)}`
        : `${go(n.args[0], p, false)} ${OP_TEXT[n.op]} ${go(n.args[1], p, true)}`;
    // Kanan operator sama tingkat (a − (b − c)) tetap dikurung.
    return p < parent || (right && p === parent) ? `(${text})` : text;
  };
  return go(e, 0, false);
}
