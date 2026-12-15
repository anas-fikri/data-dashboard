import type { Agg } from "@/features/query/spec";
import {
  CALC_COND_MAX,
  CALC_COND_TEXT_MAX,
  calcLeaves,
  condNoValue,
  isAdditiveCalc,
  isCalendarDay,
  mapCalcColumns,
  type CalcCond,
  type CalcCondOp,
  type CalcLeaf,
} from "@/features/widgets/calc";
import { parseCalcTokens, parseConstText, type CalcToken } from "@/features/widgets/calc-tokens";
import type { CalcValue, ChartType, NumberFormat, ShowAs } from "@/features/widgets/spec";
import {
  AGG_LABEL,
  AGG_ORDER,
  COUNT_FILLED_LABEL,
  measureText,
  type AggChoice,
  type SourceColumn,
} from "./widget-config-model";

/*
 * Model editor field terhitung (T-069): ukuran yang boleh jadi bagian rumus (aturan sama dengan
 * resolveCalc server: Total/Rata-rata/Terkecil/Terbesar hanya kolom angka bulat/desimal — bukan
 * durasi/tanggal; jumlah dari kolom apa pun), galat per token, dan pemeriksaan sebelum simpan.
 * Server tetap penentu (spec widget + resolveCalc saat query). Murni.
 */
export type CalcWidgetType = "pivot" | "kpi" | ChartType;

const VALUE_AGG_TYPES = ["integer", "decimal"];

/** Kolom yang boleh dipakai agregasi ini di rumus. */
export function calcColumnsForAgg(agg: Agg, columns: SourceColumn[]): SourceColumn[] {
  if (agg === "count" || agg === "count_distinct" || agg === "count_blank") return columns;
  return columns.filter((c) => VALUE_AGG_TYPES.includes(c.type));
}

/** Pilihan "Ukuran" di editor: Jumlah terisi di bawah Jumlah baris (seperti panel ukuran biasa). */
export function calcAggOptions(columns: SourceColumn[]): { value: AggChoice; label: string }[] {
  return AGG_ORDER.flatMap((a): { value: AggChoice; label: string }[] => {
    if (a === "count") {
      return columns.length
        ? [
            { value: "count", label: AGG_LABEL.count },
            { value: "count_filled", label: COUNT_FILLED_LABEL },
          ]
        : [{ value: "count", label: AGG_LABEL.count }];
    }
    return calcColumnsForAgg(a, columns).length ? [{ value: a, label: AGG_LABEL[a] }] : [];
  });
}

/** Ukuran bawaan penyusun: Total kolom angka pertama, selain itu Jumlah baris. */
export function defaultCalcLeaf(columns: SourceColumn[]): CalcLeaf {
  const num = calcColumnsForAgg("sum", columns)[0];
  return num ? { agg: "sum", column: num.pos } : { agg: "count" };
}

/** Ukuran setelah pilihan agregasi berganti; kolom lama dipertahankan bila masih boleh. */
export function calcLeafForChoice(
  choice: AggChoice,
  prev: CalcLeaf,
  columns: SourceColumn[],
): CalcLeaf {
  if (choice === "count") return { agg: "count" };
  const agg: Agg = choice === "count_filled" ? "count" : choice;
  const allowed = calcColumnsForAgg(agg, columns);
  const keep = allowed.some((c) => c.pos === prev.column);
  return { agg, column: keep ? prev.column! : allowed[0]!.pos };
}

/** Pesan untuk ukuran rumus yang tidak (lagi) bisa dipakai; undefined bila sah. */
export function calcLeafProblem(leaf: CalcLeaf, columns: SourceColumn[]): string | undefined {
  for (const w of leaf.where ?? []) {
    const c = columns.find((x) => x.pos === w.column);
    if (!c)
      return "Kolom syarat ukuran ini tidak tersedia lagi — hapus bagian ini lalu buat ulang.";
    // Operator dan nilai harus cocok dengan jenis kolom sekarang (kolom bisa berganti tipe di versi baru).
    if (!condOpsFor(c.type).includes(w.op) || !storedValueOk(w, c.type)) {
      return `Syarat “${condText(w, columns)}” tidak cocok dengan jenis kolom — hapus bagian ini lalu buat ulang.`;
    }
  }
  if (leaf.column === undefined) return undefined;
  const col = columns.find((c) => c.pos === leaf.column);
  if (!col)
    return "Kolom ukuran ini tidak tersedia lagi — hapus bagian ini lalu pilih ukuran lain.";
  if (calcColumnsForAgg(leaf.agg, columns).includes(col)) return undefined;
  return col.type === "duration"
    ? `Field terhitung belum bisa memakai kolom durasi (${AGG_LABEL[leaf.agg]} ${col.name}) — pakai Jumlah baris atau ukuran biasa.`
    : `${AGG_LABEL[leaf.agg]} hanya bisa dari kolom angka — “${col.name}” tidak cocok. Hapus bagian ini lalu pilih ukuran lain.`;
}

export const calcLeafText = (l: CalcLeaf, columns: SourceColumn[]) => {
  const base = measureText(
    l,
    (pos) => columns.find((c) => c.pos === pos)?.name ?? "kolom tidak tersedia",
  );
  return l.where?.length
    ? `${base} [${l.where.map((w) => condText(w, columns)).join(" dan ")}]`
    : base;
};

/*
 * Ukuran bersyarat (T-ddvg): syarat seperti COUNTIFS/SUMIFS. Draf menyimpan teks isian apa adanya;
 * condFromDraft mengubahnya menjadi nilai bertipe (aturan sama dengan resolveCond server). Kolom durasi
 * tidak ditawarkan (nilai j:mm:dd belum punya isian).
 */
export type CondDraft = {
  column: number;
  op: CalcCondOp;
  text: string;
  /**
   * Nilai tersimpan saat chip diubah (T-0t2t): selama kolom dan isian tidak disentuh, nilai ini dipakai apa
   * adanya — nilai yang tidak bisa diketik ulang persis (detik, 1e-21, di atas batas isian) tidak berubah.
   */
  keep?: { column: number; text: string; value: string | number | boolean };
};

export const COND_OP_LABEL: Record<CalcCondOp, string> = {
  eq: "sama dengan",
  neq: "bukan",
  gt: "lebih dari",
  gte: "minimal",
  lt: "kurang dari",
  lte: "maksimal",
  contains: "mengandung",
  is_null: "kosong",
  not_null: "terisi",
};
const COND_SYMBOL: Partial<Record<CalcCondOp, string>> = {
  eq: "=",
  neq: "≠",
  gt: ">",
  gte: "≥",
  lt: "<",
  lte: "≤",
};

/** Operator syarat yang cocok untuk jenis kolom. */
export function condOpsFor(type: SourceColumn["type"]): CalcCondOp[] {
  switch (type) {
    case "text":
      return ["eq", "neq", "contains", "is_null", "not_null"];
    case "boolean":
      return ["eq", "is_null", "not_null"];
    case "duration":
      return ["is_null", "not_null"];
    default:
      return ["eq", "neq", "gt", "gte", "lt", "lte", "is_null", "not_null"];
  }
}

/** Kolom yang bisa diberi syarat (durasi tidak). */
export const condColumns = (columns: SourceColumn[]) =>
  columns.filter((c) => c.type !== "duration");

/** Draf syarat baru: kolom teks pertama (biasanya Status/Cabang), selain itu kolom pertama. */
export function newCondDraft(columns: SourceColumn[]): CondDraft | null {
  const cols = condColumns(columns);
  const c = cols.find((x) => x.type === "text") ?? cols[0];
  return c
    ? {
        column: c.pos,
        op: "eq",
        text: c.type === "boolean" ? "true" : "",
      }
    : null;
}

/** Draf setelah kolom berganti: operator dipertahankan bila masih cocok, isian dikosongkan. */
export function condDraftForColumn(d: CondDraft, pos: number, columns: SourceColumn[]): CondDraft {
  const c = columns.find((x) => x.pos === pos);
  const ops = c ? condOpsFor(c.type) : ["eq" as const];
  return {
    column: pos,
    op: ops.includes(d.op) ? d.op : ops[0]!,
    text: c?.type === "boolean" ? "true" : "",
  };
}

/** Draf → syarat bertipe, atau pesan galat untuk isian. */
export function condFromDraft(
  d: CondDraft,
  columns: SourceColumn[],
): { ok: true; cond: CalcCond } | { ok: false; message: string } {
  const c = columns.find((x) => x.pos === d.column);
  if (!c) return { ok: false, message: "Pilih kolom syarat." };
  if (!condOpsFor(c.type).includes(d.op)) return { ok: false, message: "Pilih operator syarat." };
  if (condNoValue(d.op)) return { ok: true, cond: { column: d.column, op: d.op } };
  // Nilai tersimpan dipakai hanya bila masih cocok tipe kolom (tipe bisa berubah di versi data baru;
  // isian yang sama lalu dibaca ulang sesuai tipe barunya → chip "perlu diperbaiki" terperbaiki).
  const kept = d.keep ? { column: d.column, op: d.op, value: d.keep.value } : null;
  if (
    kept &&
    d.keep!.column === d.column &&
    d.keep!.text === d.text &&
    storedValueOk(kept, c.type)
  ) {
    return { ok: true, cond: kept };
  }
  const text = d.text.trim();
  if (!text) return { ok: false, message: `Isi nilai syarat untuk “${c.name}”.` };
  let value: string | number | boolean | null;
  switch (c.type) {
    case "text":
      value = text.length <= CALC_COND_TEXT_MAX ? text : null;
      break;
    case "boolean":
      value = text === "true" ? true : text === "false" ? false : null;
      break;
    case "date":
      value = isCalendarDay(text) ? text : null;
      break;
    case "timestamp":
      value =
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(text) && isCalendarDay(text.slice(0, 10))
          ? text
          : null;
      break;
    default:
      value = parseConstText(text);
  }
  if (value === null) {
    return {
      ok: false,
      message:
        c.type === "text"
          ? `Nilai syarat maksimal ${CALC_COND_TEXT_MAX} karakter.`
          : c.type === "date" || c.type === "timestamp"
            ? `Isi tanggal yang benar untuk “${c.name}”.`
            : `Isi angka biasa untuk “${c.name}”, mis. 10 atau 2,5.`,
    };
  }
  return { ok: true, cond: { column: d.column, op: d.op, value } };
}

/**
 * Nilai syarat tersimpan cocok dengan tipe kolom sekarang (aturan checkValue server): dicek per typeof,
 * bukan lewat teks isian — 1e-7 atau stempel waktu berdetik tetap sah (review T-ddvg R2).
 */
function storedValueOk(w: CalcCond, type: SourceColumn["type"]): boolean {
  if (condNoValue(w.op)) return true;
  const v = w.value;
  switch (type) {
    case "text":
      return typeof v === "string";
    case "boolean":
      return typeof v === "boolean";
    case "date":
      return typeof v === "string" && isCalendarDay(v);
    case "timestamp":
      return (
        typeof v === "string" &&
        isCalendarDay(v.slice(0, 10)) &&
        /^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2})?)?$/.test(v)
      );
    default:
      return typeof v === "number" && Number.isFinite(v);
  }
}

/** Syarat tersimpan → draf (untuk diubah). */
/**
 * Syarat tersimpan → draf isian (ubah chip, T-9ahg) yang dibaca ulang condFromDraft ke nilai yang sama:
 * angka bergaya Indonesia tanpa titik ribuan (1.125 → "1,125", bukan "1.125" = seribu seratus dua puluh
 * lima), waktu dipotong ke YYYY-MM-DDTHH:MM seperti isian datetime-local.
 */
export function condDraftOf(w: CalcCond, columns: SourceColumn[]): CondDraft {
  const v = w.value;
  const timestamp = columns.find((c) => c.pos === w.column)?.type === "timestamp";
  const text =
    v === undefined
      ? ""
      : typeof v === "number"
        ? v.toLocaleString("id-ID", { useGrouping: false, maximumFractionDigits: 20 })
        : timestamp && typeof v === "string" && /^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2})?/.test(v)
          ? `${v}T00:00`.slice(0, 16).replace(" ", "T")
          : String(v);
  return {
    column: w.column,
    op: w.op,
    text,
    ...(v === undefined ? {} : { keep: { column: w.column, text, value: v } }),
  };
}

/** Teks syarat: "Status = Delivered", "Berat ≥ 10", "Status kosong". */
export function condText(w: CalcCond, columns: SourceColumn[]): string {
  const c = columns.find((x) => x.pos === w.column);
  const name = c?.name ?? "kolom tidak tersedia";
  if (condNoValue(w.op)) return `${name} ${COND_OP_LABEL[w.op]}`;
  const v =
    typeof w.value === "boolean"
      ? w.value
        ? "Ya"
        : "Tidak"
      : typeof w.value === "number"
        ? w.value.toLocaleString("id-ID", { maximumFractionDigits: 6 })
        : c?.type === "timestamp" && typeof w.value === "string"
          ? new Date(`${`${w.value}T00:00`.slice(0, 16).replace(" ", "T")}:00Z`).toLocaleString(
              "id-ID",
              {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "UTC",
              },
            )
          : c?.type === "date" && typeof w.value === "string"
            ? new Date(`${w.value}T00:00:00Z`).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC",
              })
            : `“${w.value}”`;
  return w.op === "contains" ? `${name} mengandung ${v}` : `${name} ${COND_SYMBOL[w.op]} ${v}`;
}

export { CALC_COND_MAX };

export type CalcCheck =
  | { ok: true; value: CalcValue }
  | { ok: false; message: string; at: number | null; field: "label" | "formula" };

/**
 * Seluruh pemeriksaan sebelum simpan, urut seperti dibaca: rumus (token salah lebih dulu, lalu
 * susunan, lalu aturan jenis widget), kemudian nama. Galat rumus didahulukan karena paling sering.
 */
export function checkCalc(input: {
  label: string;
  tokens: CalcToken[];
  format: NumberFormat | undefined;
  showAs: ShowAs | undefined;
  type: CalcWidgetType;
  columns: SourceColumn[];
}): CalcCheck {
  const { tokens, columns, type } = input;
  for (const [i, tok] of tokens.entries()) {
    if (tok.t !== "measure") continue;
    const problem = calcLeafProblem(tok, columns);
    if (problem) return { ok: false, message: problem, at: i, field: "formula" };
  }
  const parsed = parseCalcTokens(tokens);
  if (!parsed.ok) return { ok: false, message: parsed.message, at: parsed.at, field: "formula" };
  if (type === "pie" && !isAdditiveCalc(parsed.expr)) {
    return {
      ok: false,
      message:
        "Grafik pai hanya untuk rumus yang menjumlah atau mengurangkan Total, Jumlah baris, Jumlah terisi, atau Jumlah kosong (tanpa ×, ÷, atau angka). Untuk rasio pakai grafik batang.",
      at: null,
      field: "formula",
    };
  }
  const label = input.label.trim();
  if (!label)
    return { ok: false, message: "Isi nama field, mis. Margin.", at: null, field: "label" };
  if (label.length > 60) {
    return { ok: false, message: "Nama field maksimal 60 karakter.", at: null, field: "label" };
  }
  const value: CalcValue = {
    kind: "calc",
    label,
    expr: parsed.expr,
    ...(input.format ? { format: input.format } : {}),
    ...(input.showAs && input.showAs !== "none" && type !== "kpi" ? { showAs: input.showAs } : {}),
  };
  return { ok: true, value };
}

/**
 * Spec query pratinjau (mode editor { dashboardId, spec }, D6): satu ukuran = rumus atas seluruh data
 * sheet, kolom lewat nama. null bila ada kolom rumus yang tidak dikenal panel.
 */
export function calcPreviewSpec(
  sheetId: string,
  value: Pick<CalcValue, "label" | "expr">,
  columns: SourceColumn[],
): { sheetId: string; measures: unknown[]; limit: number } | null {
  const names = new Map(columns.map((c) => [c.pos, c.name]));
  const unknown = (l: CalcLeaf) =>
    (l.column !== undefined && !names.has(l.column)) ||
    (l.where ?? []).some((w) => !names.has(w.column));
  if (calcLeaves(value.expr).some(unknown)) {
    return null;
  }
  const expr = mapCalcColumns(value.expr, (pos) => names.get(pos)!);
  return {
    sheetId,
    measures: [{ kind: "calc", label: value.label || "Pratinjau", expr }],
    limit: 1,
  };
}
