import { copyFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DuckDBInstance } from "@duckdb/node-api";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { ColumnSchema } from "@/features/ingest/infer";
import { ResultCache } from "@/features/query/cache";
import {
  runWidgetQuery,
  type CachedQuery,
  type QueryDeps,
  type QueryRepo,
} from "@/features/query/service";
import { calcDrillWhere } from "@/features/widgets/calc";
import { QueryEngine } from "@/lib/duckdb/engine";
import { ParquetCache } from "@/lib/duckdb/parquet-cache";

/*
 * "Lihat baris data" ukuran bersyarat (T-9ahg) in-process — DuckDB + cache parquet sungguhan, repo palsu.
 * Data sama dengan count-blank.test.ts: Kurir kosong pada i % 6 = 0, selain itu "K" + (i % 7).
 */
const DS = "cmv4klj5r0007oczvgiofocpg";
const VER = "cmv4kljx40009oczvdmpurrxf";
const SHEET = "cmv4kljx40009oczvdmpurrxa";
const USER = "user-pemilik";
const ROWS = 1000;

const col = (pos: number, name: string, type: ColumnSchema["type"]) =>
  ({
    pos,
    name,
    original: name,
    type,
    hidden: false,
    nullPct: 0,
    distinctCount: 0,
    castFailCount: 0,
  }) as ColumnSchema;
const SCHEMA: ColumnSchema[] = [
  col(1, "Cabang", "text"),
  col(2, "Kurir", "text"),
  col(3, "Tanggal", "date"),
  col(4, "Omzet", "decimal"),
];
const cabangOf = (i: number) => `Cabang ${i % 4}`;
const kurirOf = (i: number) => (i % 6 === 0 ? null : `K${i % 7}`);
const dayOf = (i: number) => new Date(Date.UTC(2026, 0, 1 + (i % 90))).toISOString().slice(0, 10);
const all = Array.from({ length: ROWS }, (_, i) => i);
const rowsOf = (cabang: string, ok: (i: number) => boolean) =>
  all.filter((i) => cabangOf(i) === cabang && ok(i)).length;

let root: string;
let source: string;
let engine: QueryEngine;

beforeAll(async () => {
  root = mkdtempSync(join(tmpdir(), "dd-calc-cond-drill-"));
  source = join(root, "typed.parquet");
  const db = await DuckDBInstance.create(":memory:");
  const c = await db.connect();
  await c.run(
    `COPY (SELECT (i + 2)::INTEGER AS _row,
                  'Cabang ' || (i % 4) AS c1,
                  CASE WHEN i % 6 = 0 THEN NULL ELSE 'K' || (i % 7) END AS c2,
                  DATE '2026-01-01' + CAST(i % 90 AS INTEGER) AS c3,
                  CAST((i * 37) % 1000 + 0.5 AS DECIMAL(38,6)) AS c4
           FROM range(${ROWS}) t(i)) TO '${source}' (FORMAT parquet)`,
  );
  c.closeSync();
  db.closeSync();
  engine = await QueryEngine.create({
    dataDir: join(root, "cache"),
    tmpDir: join(root, "duck-tmp"),
    memoryLimit: "256MB",
    threads: 2,
    maxTempSize: "1GB",
    maxConcurrency: 4,
    perUser: 4,
    queueWaitMs: 2_000,
  });
});
afterAll(() => {
  engine?.close();
  rmSync(root, { recursive: true, force: true });
});

const fmt = { style: "number", decimals: 0 } as const;
const K3 = { column: 2, op: "eq", value: "k3" } as const;
const bar = (label: string, expr: unknown) => ({
  type: "bar",
  spec: {
    sheetId: SHEET,
    sort: "label_asc",
    topN: 12,
    format: fmt,
    dimension: { column: 1 },
    measure: { kind: "calc", label, expr },
    drill: { columns: [1, 2, 3] },
  },
});
const WIDGETS: Record<string, { type: string; spec: Record<string, unknown> }> = {
  // COUNTIF(Kurir = "k3") — teks tidak peka huruf besar/kecil.
  cif: bar("Kurir K3", { agg: "count", column: 2, where: [K3] }),
  // SUMIF(Kurir ≠ K3) — "bukan" menyertakan sel kosong.
  cneq: bar("Omzet bukan K3", { agg: "sum", column: 4, where: [{ ...K3, op: "neq" }] }),
  // Dua syarat (AND) sama di kedua daun: tetap disaring.
  same: bar("Dua syarat", {
    op: "add",
    args: [
      {
        agg: "count",
        where: [
          { column: 3, op: "gte", value: "2026-02-01" },
          { column: 2, op: "contains", value: "k1" },
        ],
      },
      {
        agg: "count",
        where: [
          { column: 3, op: "gte", value: "2026-02-01" },
          { column: 2, op: "contains", value: "k1" },
        ],
      },
    ],
  }),
  // Pangsa: Kurir K3 ÷ semua — syarat campuran, baris tidak disaring syarat.
  mixed: bar("Pangsa K3", {
    op: "div",
    args: [{ agg: "count", where: [K3] }, { agg: "count" }],
  }),
};
const WID = (name: string) => `cmv4kljx40009oczvdmpu${name.padEnd(6, "x").slice(0, 6)}`;

function deps(): QueryDeps {
  const repo: QueryRepo = {
    ownedDataset: async () => null,
    sheet: async (versionId, sheetId) =>
      versionId === VER && sheetId === SHEET
        ? { typedKey: "parquet/ds/v/s/typed-1.parquet", schemaRevision: 1, schema: SCHEMA }
        : null,
    widget: async (userId, widgetId) => {
      const name = Object.keys(WIDGETS).find((n) => WID(n) === widgetId);
      if (userId !== USER || !name) return null;
      return {
        ...WIDGETS[name]!,
        updatedAt: new Date(0),
        datasetId: DS,
        activeVersionId: VER,
        filterColumns: [],
        dashboardId: "cmv4kljx40009oczvdmpudash0",
        role: "OWNER" as const,
      };
    },
    filterSources: async () => [],
  };
  const parquet = new ParquetCache({
    dir: join(root, "cache"),
    maxBytes: 1 << 30,
    download: async (_key, dest) => copyFileSync(source, dest),
  });
  return {
    repo,
    parquet,
    engine,
    cache: new ResultCache<CachedQuery>(64 * 1024 * 1024),
    timeoutMs: 30_000,
  };
}

async function query(name: string, extra: Record<string, unknown> = {}) {
  const r = await runWidgetQuery(USER, { widgetId: WID(name), ...extra }, deps());
  if (!r.ok) throw new Error(`${r.code}: ${r.message}`);
  return r;
}

async function drill(name: string, value: string) {
  const r = await query(name, { drill: { value } });
  if (!("total" in r)) throw new Error("bukan tabel");
  return r;
}
const valueOf = async (name: string, cabang: string) =>
  Number((await query(name)).rows.find((x) => x[0] === cabang)![1]);

describe("Lihat baris data ukuran bersyarat (T-9ahg)", { timeout: 60_000 }, () => {
  it("calcDrillWhere: tanpa syarat → null; syarat sama di semua daun → syarat itu; berbeda → mixed", () => {
    expect(calcDrillWhere({ agg: "count" })).toBeNull();
    expect(calcDrillWhere({ agg: "count", where: [K3] })).toEqual({ where: [K3] });
    expect(
      calcDrillWhere({ op: "sub", args: [{ agg: "count", where: [K3] }, { const: 1 }] }),
    ).toEqual({ where: [K3] });
    expect(
      calcDrillWhere({ op: "div", args: [{ agg: "count", where: [K3] }, { agg: "count" }] }),
    ).toBe("mixed");
    // Urutan syarat tidak penting; Jumlah kosong bersyarat tidak terwakili syarat saja.
    const A = { column: 3, op: "gte", value: "2026-02-01" } as const;
    expect(
      calcDrillWhere({
        op: "add",
        args: [
          { agg: "count", where: [K3, A] },
          { agg: "count", where: [A, K3] },
        ],
      }),
    ).toEqual({ where: [K3, A] });
    expect(calcDrillWhere({ agg: "count_blank", column: 4, where: [K3] })).toBe("mixed");
  });

  it("COUNTIF: baris yang dibuka = baris yang dihitung (teks tidak peka huruf besar/kecil)", async () => {
    const n = rowsOf("Cabang 0", (i) => kurirOf(i) === "K3");
    expect(await valueOf("cif", "Cabang 0")).toBe(n);
    const r = await drill("cif", "Cabang 0");
    expect(r.total).toBe(n);
    expect(r.rows.every((x) => x[0] === "Cabang 0" && x[1] === "K3")).toBe(true);
  });

  it("syarat 'bukan' menyertakan sel kosong, sama dengan ukurannya", async () => {
    const r = await drill("cneq", "Cabang 0");
    expect(r.total).toBe(rowsOf("Cabang 0", (i) => kurirOf(i) !== "K3"));
    expect(r.rows.some((x) => x[1] === null)).toBe(true);
  });

  it("dua syarat (tanggal ≥, mengandung) sama di semua daun → keduanya menyaring", async () => {
    const n = rowsOf(
      "Cabang 1",
      (i) => dayOf(i) >= "2026-02-01" && (kurirOf(i) ?? "").toLowerCase().includes("k1"),
    );
    expect(n).toBeGreaterThan(0);
    expect(await valueOf("same", "Cabang 1")).toBe(2 * n);
    expect((await drill("same", "Cabang 1")).total).toBe(n);
  });

  it("syarat campuran → semua baris kategori (dialog memberi catatan)", async () => {
    expect((await drill("mixed", "Cabang 0")).total).toBe(rowsOf("Cabang 0", () => true));
  });
});
