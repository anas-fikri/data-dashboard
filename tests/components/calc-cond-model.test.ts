import { describe, expect, it } from "vitest";
import {
  calcLeafProblem,
  calcLeafText,
  checkCalc,
  condDraftForColumn,
  condDraftOf,
  condFromDraft,
  condOpsFor,
  condText,
  newCondDraft,
} from "@/components/dashboards/calc-editor-model";
import type { SourceColumn } from "@/components/dashboards/widget-config-model";
import { calcTokens, parseCalcTokens } from "@/features/widgets/calc-tokens";

/* T-ddvg: model editor ukuran bersyarat (draf → syarat bertipe, teks chip, token ↔ pohon). */
const c = (pos: number, name: string, type: SourceColumn["type"]) =>
  ({ pos, name, type }) as SourceColumn;
const COLS = [
  c(1, "Durasi", "duration"),
  c(2, "Status", "text"),
  c(3, "Berat", "decimal"),
  c(4, "Tanggal", "date"),
  c(5, "COD", "boolean"),
];

describe("draf syarat", () => {
  it("draf baru memilih kolom teks pertama; durasi tidak ditawarkan", () => {
    expect(newCondDraft(COLS)).toEqual({ column: 2, op: "eq", text: "" });
    expect(newCondDraft([c(1, "Durasi", "duration")])).toBeNull();
    expect(condOpsFor("text")).toContain("contains");
    expect(condOpsFor("decimal")).toContain("gte");
    expect(condOpsFor("boolean")).toEqual(["eq", "is_null", "not_null"]);
  });

  it("ganti kolom: operator dipertahankan bila cocok, isian dikosongkan", () => {
    expect(condDraftForColumn({ column: 2, op: "contains", text: "x" }, 3, COLS)).toEqual({
      column: 3,
      op: "eq",
      text: "",
    });
    expect(condDraftForColumn({ column: 3, op: "gt", text: "5" }, 4, COLS).op).toBe("gt");
    expect(condDraftForColumn({ column: 2, op: "eq", text: "x" }, 5, COLS).text).toBe("true");
  });

  it("isian → nilai bertipe; isian salah memberi pesan", () => {
    expect(condFromDraft({ column: 2, op: "eq", text: " Delivered " }, COLS)).toEqual({
      ok: true,
      cond: { column: 2, op: "eq", value: "Delivered" },
    });
    expect(condFromDraft({ column: 3, op: "gte", text: "2,5" }, COLS)).toMatchObject({
      ok: true,
      cond: { value: 2.5 },
    });
    expect(condFromDraft({ column: 5, op: "eq", text: "false" }, COLS)).toMatchObject({
      cond: { value: false },
    });
    expect(condFromDraft({ column: 2, op: "is_null", text: "abaikan" }, COLS)).toEqual({
      ok: true,
      cond: { column: 2, op: "is_null" },
    });
    expect(condFromDraft({ column: 2, op: "eq", text: "  " }, COLS).ok).toBe(false);
    expect(condFromDraft({ column: 3, op: "eq", text: "sepuluh" }, COLS).ok).toBe(false);
    expect(condFromDraft({ column: 4, op: "eq", text: "2026-02-30" }, COLS).ok).toBe(false);
    expect(condFromDraft({ column: 2, op: "gt", text: "a" }, COLS).ok).toBe(false);
  });
});

describe("teks dan token", () => {
  it("chip ukuran menampilkan syarat", () => {
    const leaf = {
      agg: "count" as const,
      where: [
        { column: 2, op: "eq" as const, value: "Delivered" },
        { column: 3, op: "gt" as const, value: 10 },
      ],
    };
    expect(calcLeafText(leaf, COLS)).toBe("Jumlah baris [Status = “Delivered” dan Berat > 10]");
    expect(condText({ column: 2, op: "not_null" }, COLS)).toBe("Status terisi");
    expect(condText({ column: 5, op: "eq", value: true }, COLS)).toBe("COD = Ya");
  });

  it("token ↔ pohon mempertahankan syarat; checkCalc menolak syarat kolom hilang", () => {
    const expr = {
      op: "div" as const,
      args: [
        { agg: "count" as const, where: [{ column: 2, op: "eq" as const, value: "Delivered" }] },
        { agg: "count" as const },
      ] as [never, never],
    };
    const tokens = calcTokens(expr);
    const back = parseCalcTokens(tokens);
    expect(back).toEqual({ ok: true, expr });
    const ok = checkCalc({
      label: "% terkirim",
      tokens,
      format: undefined,
      showAs: undefined,
      type: "kpi",
      columns: COLS,
    });
    expect(ok.ok).toBe(true);
    expect(calcLeafProblem({ agg: "count", where: [{ column: 99, op: "is_null" }] }, COLS)).toMatch(
      /tidak tersedia/,
    );
    expect(
      calcLeafProblem({ agg: "count", where: [{ column: 2, op: "gt", value: 1 }] }, COLS),
    ).toMatch(/tidak cocok/);
    // Kolom berganti tipe teks → angka di versi baru: nilai "abc" tidak lagi cocok (review T-ddvg L6).
    expect(
      calcLeafProblem({ agg: "count", where: [{ column: 3, op: "eq", value: "abc" }] }, COLS),
    ).toMatch(/tidak cocok/);
    expect(
      calcLeafProblem({ agg: "count", where: [{ column: 3, op: "eq", value: 2.5 }] }, COLS),
    ).toBeUndefined();
    // Angka sangat kecil tetap sah; teks "5" di kolom angka tidak (typeof, review R2).
    expect(
      calcLeafProblem({ agg: "count", where: [{ column: 3, op: "eq", value: 1e-7 }] }, COLS),
    ).toBeUndefined();
    expect(
      calcLeafProblem({ agg: "count", where: [{ column: 3, op: "eq", value: "5" }] }, COLS),
    ).toMatch(/tidak cocok/);
    expect(
      calcLeafProblem({ agg: "count", where: [{ column: 2, op: "eq", value: 5 }] }, COLS),
    ).toMatch(/tidak cocok/);
  });

  it("teks syarat tanggal-waktu diformat, bukan teks mentah", () => {
    const cols = [...COLS, c(6, "Waktu", "timestamp")];
    expect(condText({ column: 6, op: "gte", value: "2026-01-05T10:30" }, cols)).not.toContain(
      "T10",
    );
    expect(condText({ column: 6, op: "gte", value: "2026-01-05" }, cols)).not.toContain("Invalid");
  });
});

describe("ubah syarat chip (T-9ahg)", () => {
  const cols = [...COLS, c(6, "Waktu", "timestamp")];
  const roundTrip = (w: Parameters<typeof condDraftOf>[0]) =>
    condFromDraft(condDraftOf(w, cols), cols);
  it("syarat tersimpan → draf → syarat yang sama (angka desimal tidak jadi ribuan)", () => {
    for (const w of [
      { column: 3, op: "gte", value: 1.125 },
      { column: 3, op: "lt", value: -2.375 },
      { column: 3, op: "eq", value: 1e-7 },
      { column: 3, op: "eq", value: 1250000 },
      { column: 2, op: "eq", value: "Delivered" },
      { column: 4, op: "eq", value: "2026-01-05" },
      { column: 5, op: "eq", value: false },
      { column: 6, op: "gte", value: "2026-01-05T10:30" },
      { column: 2, op: "is_null" },
    ] as const) {
      expect(roundTrip(w), JSON.stringify(w)).toEqual({ ok: true, cond: w });
    }
  });
  it("waktu tersimpan berdetik/berspasi dimuat sebagai YYYY-MM-DDTHH:MM", () => {
    expect(condDraftOf({ column: 6, op: "eq", value: "2026-01-05 10:30:15" }, cols).text).toBe(
      "2026-01-05T10:30",
    );
    // Kolom teks berawalan tanggal-waktu tidak dipotong.
    const teks = { column: 2, op: "eq", value: "2024-05-01 08:00 shift pagi" } as const;
    expect(roundTrip(teks)).toEqual({ ok: true, cond: teks });
  });
});

describe("nilai tersimpan saat chip diubah (T-0t2t)", () => {
  const cols = [...COLS, c(6, "Waktu", "timestamp")];
  it("isian tidak disentuh → nilai tersimpan dipakai apa adanya (detik, angka sangat kecil/besar, tanggal saja)", () => {
    for (const w of [
      { column: 6, op: "eq", value: "2026-01-05 10:30:15" },
      { column: 6, op: "gte", value: "2026-01-05" },
      { column: 3, op: "eq", value: 1e-21 },
      { column: 3, op: "lt", value: 5e15 },
    ] as const) {
      expect(condFromDraft(condDraftOf(w, cols), cols), JSON.stringify(w)).toEqual({
        ok: true,
        cond: w,
      });
    }
    // Tanggal saja di kolom tanggal-waktu tampil sebagai tengah malam di isian datetime-local.
    expect(condDraftOf({ column: 6, op: "gte", value: "2026-01-05" }, cols).text).toBe(
      "2026-01-05T00:00",
    );
  });
  it("tipe kolom berubah (angka → teks) → isian dibaca ulang sesuai tipe baru", () => {
    const d = condDraftOf({ column: 3, op: "eq", value: 10 }, cols);
    const asText = cols.map((x) => (x.pos === 3 ? { ...x, type: "text" as const } : x));
    expect(condFromDraft(d, asText)).toEqual({
      ok: true,
      cond: { column: 3, op: "eq", value: "10" },
    });
  });
  it("isian diubah, atau kolom diganti → nilai dibaca dari isian", () => {
    const d = condDraftOf({ column: 3, op: "eq", value: 1e-21 }, cols);
    expect(condFromDraft({ ...d, text: "2,5" }, cols)).toEqual({
      ok: true,
      cond: { column: 3, op: "eq", value: 2.5 },
    });
    const moved = condDraftForColumn(d, 2, cols);
    expect(moved.keep).toBeUndefined();
    expect(condFromDraft({ ...d, op: "gt" }, cols)).toEqual({
      ok: true,
      cond: { column: 3, op: "gt", value: 1e-21 },
    });
  });
});
