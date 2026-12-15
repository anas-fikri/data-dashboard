import { beforeEach, describe, expect, it, vi } from "vitest";

/*
 * T-vxp0: route status job pemetaan harus mengirim status akhir (done/review/failed) apa adanya.
 * Regresi T-r5tm membalas 404 untuk semua status akhir → halaman pemetaan tidak pindah ke dataset,
 * tinjauan nilai tidak tampil, galat job tidak tampil.
 */
const mappingStatus = vi.fn();
const queueWorkerDown = vi.fn();
vi.mock("@/features/versions/mapping", () => ({ mappingStatus }));
vi.mock("@/lib/queue/connection", () => ({ mappingQueue: {} }));
vi.mock("@/lib/queue/versions", () => ({ queueWorkerDown }));
vi.mock("@/lib/api-route", () => ({
  json: (body: unknown, status = 200) => Response.json(body, { status }),
  withUser: (_label: string, fn: (userId: string) => Promise<Response>) => fn("u1"),
}));

const { GET } = await import("@/app/api/datasets/[id]/mapping/[jobId]/route");
const call = () =>
  GET(new Request("http://x"), { params: Promise.resolve({ id: "d1", jobId: "mp_1" }) });

beforeEach(() => {
  mappingStatus.mockReset();
  queueWorkerDown.mockReset().mockResolvedValue(false);
});

describe("GET status pemetaan (T-vxp0)", () => {
  it.each([
    { state: "done" },
    { state: "review", issues: [{ column: "Cabang" }] },
    { state: "failed", message: "Gagal" },
    { state: "stale" },
  ])("status akhir $state → 200 dengan status", async (status) => {
    mappingStatus.mockResolvedValue(status);
    const res = await call();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, ...status });
    expect(queueWorkerDown).not.toHaveBeenCalled();
  });

  it("job berjalan membawa workerDown", async () => {
    mappingStatus.mockResolvedValue({ state: "running" });
    queueWorkerDown.mockResolvedValue(true);
    const res = await call();
    expect(await res.json()).toEqual({ ok: true, state: "running", workerDown: true });
  });

  it("job tidak ditemukan → 404", async () => {
    mappingStatus.mockResolvedValue(null);
    expect((await call()).status).toBe(404);
  });
});
