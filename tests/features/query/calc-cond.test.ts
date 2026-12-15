import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DuckDBInstance, type DuckDBConnection } from "@duckdb/node-api";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { ColumnSchema } from "@/features/ingest/infer";
import { buildPivotSql } from "@/features/query/pivot";
import { resolveSpec, specSchema } from "@/features/query/spec";
import { buildSql, measureCols } from "@/features/query/sql";
import { widgetPlan } from "@/features/query/widget";
import { parseCalcExpr, mapCalcColumns, type CalcExpr } from "@/features/widgets/calc";
import { remapConfig } from "@/features/widgets/remap";
import { parseWidgetConfig, valueColumns, type WidgetConfig } from "@/features/widgets/spec";
import { z } from "zod";

/*
 * T-ddvg ukuran bersyarat (COUNTIFS/SUMIFS) di field terhitung — DuckDB sungguhan atas parquet kecil.
 *   Cabang  Status     Berat Tanggal     Nilai
 *   JKT     Delivered     2  2026-01-05   100
 *   JKT     delivered    12  2026-01-20    50
 *   JKT     Retur         5  2026-02-03    30
 *   BDG     Delivered    20  2026-02-10    80
 *   BDG     (kosong)      1  2026-02-11    10
 */
const SHEET = "cmv4kljx40009oczvdmpurrxa";
const col = (pos: number, name: string, type: ColumnSchema["type"], extra = {}) =>
  ({
    pos,
    name,
    original: name,
    type,
    hidden: false,
    nullPct: 0,
    distinctCount: 0,
    castFailCount: 0,
    ...extra,
  }) as ColumnSchema;
const SCHEMA: ColumnSchema[] = [
  col(1, "Cabang", "text"),
  col(2, "Status", "text"),
  col(3, "Berat", "integer"),
  col(4, "Tanggal", "date"),
  col(5, "Nilai", "decimal"),
  col(6, "Rahasia", "text", { hidden: true }),
];

let root: string;
let source: string;
let db: DuckDBInstance;
let conn: DuckDBConnection;
beforeAll(async () => {
  root = mkdtempSync(join(tmpdir(), "dd-calc-cond-"));
  source = join(root, "typed.parquet");
  db = await DuckDBInstance.create(":memory:");
  conn = await db.connect();
  const D = "DECIMAL(38,6)";
  await conn.run(
    `COPY (SELECT * FROM (VALUES
       (2, 'JKT', 'Delivered', 2::BIGINT, DATE '2026-01-05', CAST(100 AS ${D}), 'x'),
       (3, 'JKT', 'delivered', 12::BIGINT, DATE '2026-01-20', CAST(50 AS ${D}), 'x'),
       (4, 'JKT', 'Retur', 5::BIGINT, DATE '2026-02-03', CAST(30 AS ${D}), 'x'),
       (5, 'BDG', 'Delivered', 20::BIGINT, DATE '2026-02-10', CAST(80 AS ${D}), 'x'),
       (6, 'BDG', NULL, 1::BIGINT, DATE '2026-02-11', CAST(10 AS ${D}), 'x')
     ) t(_row, c1, c2, c3, c4, c5, c6)) TO '${source}' (FORMAT parquet)`,
  );
});
afterAll(() => {
  conn?.closeSync();
  db?.closeSync();
  rmSync(root, { recursive: true, force: true });
});

const fmt = { style: "auto", decimals: 0 } as const;
const op = (o: string, ...args: unknown[]) => ({ op: o, args });
const rows = (where?: unknown[]) => ({ agg: "count", ...(where ? { where } : {}) });
const DELIVERED = { column: 2, op: "eq", value: "DELIVERED" };
const calc = (label: string, expr: unknown) => ({ kind: "calc", label, expr });
const kpi = (expr: unknown) => ({
  type: "kpi",
  spec: { sheetId: SHEET, measure: calc("Uji", expr), format: fmt },
});
const plan = (type: string, spec: unknown) => {
  const c = parseWidgetConfig(type, spec);
  if (!c.ok) throw new Error(c.message);
  return widgetPlan(c.config as Exclude<WidgetConfig, { type: "empty" }>, SCHEMA, { page: 0 });
};
async function kpiValue(expr: unknown): Promise<unknown> {
  const k = kpi(expr);
  const w = plan(k.type, k.spec);
  if (!w.ok) throw new Error(w.message);
  const built = buildSql(w.plan, source);
  const r = await conn.runAndReadAll(built.sql, built.params);
  const v = r.getRowObjectsJS()[0]!.m0;
  return typeof v === "bigint" ? Number(v) : v;
}

describe("AC 1: COUNTIFS/SUMIFS dihitung atas baris yang memenuhi syarat", () => {
  it("Jumlah baris [Status = DELIVERED] tidak peka huruf besar/kecil = 3", async () => {
    expect(await kpiValue(rows([DELIVERED]))).toBe(3);
  });

  it("% terkirim = baris Delivered ÷ semua baris = 0,6", async () => {
    expect(await kpiValue(op("div", rows([DELIVERED]), rows()))).toBeCloseTo(0.6, 12);
  });

  it("dua syarat di-AND (Delivered dan Berat > 10) → SUMIFS Nilai = 130", async () => {
    const leaf = {
      agg: "sum",
      column: 5,
      where: [DELIVERED, { column: 3, op: "gt", value: 10 }],
    };
    expect(await kpiValue(op("add", leaf, { const: 0 }))).toBe(130);
  });

  it("bukan Delivered menyertakan sel kosong (Retur + kosong = 2); kosong = 1; mengandung 'ret' = 1", async () => {
    expect(await kpiValue(rows([{ ...DELIVERED, op: "neq" }]))).toBe(2);
    expect(await kpiValue(rows([{ column: 2, op: "is_null" }]))).toBe(1);
    expect(await kpiValue(rows([{ column: 2, op: "contains", value: "ret" }]))).toBe(1);
  });

  it("syarat tanggal ≥ 2026-02-01: Jumlah baris = 3, Total Nilai bersyarat tanpa baris = 0", async () => {
    expect(await kpiValue(rows([{ column: 4, op: "gte", value: "2026-02-01" }]))).toBe(3);
    const none = { agg: "sum", column: 5, where: [{ column: 3, op: "gt", value: 999 }] };
    expect(await kpiValue(op("add", none, { const: 0 }))).toBe(0);
  });

  it("pivot per Cabang: tiap sel dan total memakai syarat kelompoknya", async () => {
    const w = plan("pivot", {
      sheetId: SHEET,
      rows: [{ column: 1 }],
      values: [calc("% terkirim", op("div", rows([DELIVERED]), rows()))],
      format: fmt,
      totals: true,
      subtotals: false,
      sort: "label_asc",
    });
    if (!w.ok || w.kind !== "pivot") throw new Error("pivot");
    const built = buildPivotSql(w.plan, w.pivot, source);
    const r = (await conn.runAndReadAll(built.sql, built.params)).getRowObjectsJS();
    const vals = r.map((x) => Object.values(x).filter((v) => typeof v === "number")).flat();
    // BDG 1/2, JKT 2/3, total 3/5.
    expect(vals).toEqual(expect.arrayContaining([0.5, 2 / 3, 0.6]));
  });
});

describe("tanggal-waktu per menit (review M1)", () => {
  it("syarat = 10:00 dibandingkan per menit", () => {
    const schema = [...SCHEMA, col(7, "Waktu", "timestamp")];
    const c = parseWidgetConfig("kpi", {
      sheetId: SHEET,
      measure: calc("W", rows([{ column: 7, op: "eq", value: "2026-01-05T10:00" }])),
      format: fmt,
    });
    if (!c.ok) throw new Error(c.message);
    const w = widgetPlan(c.config as Exclude<WidgetConfig, { type: "empty" }>, schema, { page: 0 });
    if (!w.ok) throw new Error(w.message);
    expect(buildSql(w.plan, source).sql).toContain(
      `date_trunc('minute', "c7") = date_trunc('minute', CAST($m0w1 AS TIMESTAMP))`,
    );
  });
});

describe("AC 2: validasi server + nilai tidak pernah masuk teks SQL", () => {
  it("nilai syarat di parameter, bukan di SQL; kolom syarat ikut dibaca", () => {
    const evil = `x'); DROP TABLE t;--`;
    const k = kpi(rows([{ column: 2, op: "eq", value: evil }]));
    const w = plan(k.type, k.spec);
    if (!w.ok) throw new Error(w.message);
    const built = buildSql(w.plan, source);
    expect(built.sql).not.toContain("DROP");
    expect(built.sql).toContain('FILTER (WHERE lower("c2") = lower(CAST($m0w1 AS VARCHAR)))');
    expect(built.params.m0w1).toBe(evil);
    expect(measureCols(w.plan.measures[0]!)).toContain("c2");
  });

  it("menolak: operator > pada teks, mengandung pada angka, nilai salah tipe, kolom tersembunyi", () => {
    const bad = (w: unknown) => {
      const k = kpi(rows([w]));
      const p = plan(k.type, k.spec);
      return p.ok ? "ok" : p.message;
    };
    expect(bad({ column: 2, op: "gt", value: "A" })).toMatch(/angka atau tanggal/);
    expect(bad({ column: 3, op: "contains", value: "1" })).toMatch(/kolom teks/);
    expect(bad({ column: 3, op: "eq", value: "dua" })).toMatch(/tidak sesuai tipe/);
    expect(bad({ column: 4, op: "eq", value: "2026-02-30" })).toMatch(/tidak sesuai tipe/);
    expect(bad({ column: 6, op: "eq", value: "x" })).toMatch(/disembunyikan/);
  });

  it("bentuk syarat tertutup: >3 syarat, operator asing, kunci asing, nilai kosong ditolak", () => {
    const parse = (where: unknown) =>
      parseCalcExpr({ agg: "count", where }, z.number().int().min(1));
    expect(parse([DELIVERED, DELIVERED, DELIVERED, DELIVERED]).ok).toBe(false);
    expect(parse([{ column: 2, op: "between", value: 1 }]).ok).toBe(false);
    expect(parse([{ column: 2, op: "eq", value: "a", sql: "1=1" }]).ok).toBe(false);
    expect(parse([{ column: 2, op: "eq", value: "  " }]).ok).toBe(false);
    expect(parse([{ column: 2, op: "eq" }]).ok).toBe(false);
    expect(parse([{ column: 2, op: "is_null", value: "a" }]).ok).toBe(false);
    expect(parse([]).ok).toBe(false);
    expect(parse([{ column: 2, op: "is_null" }]).ok).toBe(true);
  });

  it("spec query bebas (mode editor) menerima syarat lewat nama kolom", () => {
    const spec = specSchema.parse({
      sheetId: SHEET,
      measures: [
        {
          kind: "calc",
          label: "P",
          expr: { agg: "count", where: [{ column: "Status", op: "eq", value: "x" }] },
        },
      ],
    });
    const r = resolveSpec(spec, SCHEMA);
    expect(r.ok).toBe(true);
  });

  it("ukuran sama dengan syarat berbeda dihitung sebagai agregat berbeda", () => {
    const parsed = parseCalcExpr(op("div", rows([DELIVERED]), rows()), z.number().int());
    expect(parsed.ok).toBe(true);
  });
});

describe("AC 3: kolom syarat ikut dipetakan", () => {
  it("mapCalcColumns dan valueColumns mencakup kolom syarat", () => {
    const e = rows([DELIVERED]) as CalcExpr;
    expect(mapCalcColumns(e, (p) => p + 10)).toEqual({
      agg: "count",
      where: [{ column: 12, op: "eq", value: "DELIVERED" }],
    });
    expect(valueColumns({ kind: "calc", expr: e })).toEqual([2]);
  });

  it("remap ke versi dengan urutan kolom berbeda memindah kolom syarat", () => {
    const k = kpi(rows([DELIVERED]));
    const c = parseWidgetConfig(k.type, k.spec);
    if (!c.ok) throw new Error(c.message);
    const target = [col(1, "Status", "text"), col(2, "Cabang", "text"), ...SCHEMA.slice(2)];
    const r = remapConfig(
      c.config as Parameters<typeof remapConfig>[0],
      { id: SHEET, name: "S", index: 0, schema: SCHEMA },
      { id: SHEET, name: "S", index: 0, schema: target },
    );
    expect(JSON.stringify(r)).toContain('"where":[{"column":1');
  });
});
