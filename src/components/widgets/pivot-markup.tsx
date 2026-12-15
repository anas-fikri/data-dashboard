"use client";

import { CROSS_HINT_ID } from "@/components/dashboards/filters/cross-hint";
import { formatCell } from "@/features/widgets/format";
import { valueFormat } from "@/features/widgets/show-as";
import type { PivotBodyRow, PivotPick, PivotTableModel } from "@/features/widgets/pivot-table";
import { PIVOT_OTHER_EXPORT_LABEL, type NumberFormat } from "@/features/widgets/spec";
import {
  STATUS_LABEL,
  pivotStatus,
  statusCssVars,
  targetScale,
  type Status,
} from "@/features/widgets/status-color";
import type { StatusTarget, Tone, WidgetColors } from "@/features/widgets/tone";
import { cn } from "@/lib/utils";

/*
 * Tabel pivot (T-tcjp), seperti PivotTable Excel: kolom baris (kiri, level 1–4 diindentasi, T-070) dan
 * kepala kolom menempel saat digulir, baris Total menempel di bawah; kelompok/subtotal berlatar abu dan tebal, kolom/baris Total
 * tebal dengan garis pemisah. Angka rata kanan tabular; sel tanpa data "–" (dibacakan "tidak ada data").
 * `variant="print"`: tanpa gulir/menempel, untuk PDF (baris dibatasi pemanggil).
 * Layar (T-f4a7): sel pojok bisa berisi menu saring field (`corner`), dan label baris/kolom menjadi
 * tombol filter silang bila `picker` mengizinkannya (pola tombol kategori tabel data grafik).
 */
const NUM = "whitespace-nowrap px-3 py-1.5 text-right tabular-nums";
// Garis kepala/kaki/kolom baris yang menempel: border (border-collapse) ikut tergulir, bayangan inset
// menempel. Sel pojok dan label Total menimpa bayangan kepala/kaki (!) agar garis kanannya tetap ada.
const SIDE_LINE = "shadow-[inset_-1px_0_0_var(--color-border)]";
const CORNER_LINE =
  "shadow-[inset_0_-1px_0_var(--color-border),inset_-1px_0_0_var(--color-border)]!";
const TOTAL_LINE = "shadow-[inset_0_2px_0_var(--color-border),inset_-1px_0_0_var(--color-border)]!";
const HEAD_LINE = "[&_th]:shadow-[inset_0_-1px_0_var(--color-border)]";
const FOOT_LINE =
  "[&_td]:shadow-[inset_0_2px_0_var(--color-border)] [&_th]:shadow-[inset_0_2px_0_var(--color-border)]";

/** Label yang bisa menyaring widget lain: aksi + status tekan; null = label biasa. */
export type PivotPicker = (pick: PivotPick) => { pressed: boolean; onPick: () => void } | null;

function PickLabel({
  text,
  pick,
  picker,
  compact = false,
}: {
  text: string;
  pick?: PivotPick;
  picker?: PivotPicker;
  /** Label ringkas di layar sempit (level 3–4, T-070): maks. 2 baris, teks utuh tetap dibacakan. */
  compact?: boolean;
}) {
  const p = pick && picker?.(pick);
  const shown = compact ? (
    <span className="max-sm:line-clamp-2" title={text}>
      {text}
    </span>
  ) : (
    text
  );
  if (!p) return shown;
  return (
    <button
      type="button"
      aria-pressed={p.pressed}
      aria-describedby={CROSS_HINT_ID}
      data-testid="crossfilter-item"
      data-field={pick.field}
      onClick={p.onPick}
      className={cn(
        "cursor-pointer rounded-sm text-left underline-offset-4 hover:underline [overflow-wrap:anywhere]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        // Ditekan: tebal + latar; mode warna paksa: garis Highlight (latar hilang).
        "aria-pressed:bg-primary/10 aria-pressed:font-semibold forced-colors:aria-pressed:outline forced-colors:aria-pressed:outline-[Highlight]",
      )}
    >
      {shown}
    </button>
  );
}

/**
 * Indentasi label per level baris (T-070: 4 level). Layar sempit: langkah lebih kecil agar kolom label
 * yang beku tidak menelan kartu.
 */
const INDENT: Record<PivotBodyRow["depth"], string> = {
  0: "",
  1: "pl-7",
  2: "pl-11 max-sm:pl-9",
  3: "pl-[3.75rem] max-sm:pl-11",
};

type CellStatus = (row: PivotBodyRow, value: unknown, j: number) => Status | null;

export function PivotCells({
  row,
  model,
  format,
  status,
}: {
  row: PivotBodyRow;
  model: PivotTableModel;
  format: NumberFormat;
  /** Warna status per sel (v1.7.0); tanpa ini sel netral. */
  status?: CellStatus | null;
}) {
  if (row.kind === "group" && row.values.length === 0) {
    return <td colSpan={model.valueHeads.length} />;
  }
  return row.values.map((v, i) => {
    const head = model.valueHeads[i]!;
    const empty = v === null || v === undefined;
    const st = empty ? null : (status?.(row, v, i) ?? null);
    return (
      <td
        key={i}
        className={cn(NUM, head.total && "border-l font-semibold")}
        data-status={st ?? undefined}
        title={st ? STATUS_LABEL[st] : undefined}
      >
        {empty ? (
          <>
            <span aria-hidden className="text-muted-foreground">
              –
            </span>
            <span className="sr-only">tidak ada data</span>
          </>
        ) : (
          <>
            {formatCell(v, head.type, valueFormat(head.showAs, head.format ?? format))}
            {st ? <span className="sr-only">, {STATUS_LABEL[st]}</span> : null}
          </>
        )}
      </td>
    );
  });
}

export function PivotTableMarkup({
  model,
  format,
  rows = model.rows,
  variant,
  corner,
  picker,
  tones,
  targets,
  colors,
  statusModel,
}: {
  model: PivotTableModel;
  format: NumberFormat;
  /** Baris yang dicetak (PDF memotong yang tidak muat); bawaan semua. */
  rows?: PivotBodyRow[];
  variant: "screen" | "print";
  /** Isi sel pojok (menu saring field); bawaan judul kolom baris. */
  corner?: React.ReactNode;
  picker?: PivotPicker;
  /** Arah penilaian per nilai (urut spec) dan template warna status (v1.7.0). */
  tones?: readonly (Tone | undefined)[];
  /** Batas tetap per nilai (v1.8.0), satuan tampil. */
  targets?: readonly (StatusTarget | undefined)[];
  colors?: WidgetColors;
  /** Model penuh untuk rentang warna relatif (PDF memotong kolom; warna tetap sama dengan layar). */
  statusModel?: PivotTableModel;
}) {
  const screen = variant === "screen";
  const status = tones
    ? pivotStatus(statusModel ?? model, tones, targets, (j) => {
        const h = (statusModel ?? model).valueHeads[j];
        return h ? targetScale(valueFormat(h.showAs, h.format ?? format).style) : 1;
      })
    : null;
  // Sel menempel harus berlatar padat agar isi yang tergulir tidak tembus.
  const stickLeft = screen ? "sticky left-0 z-[5]" : "";
  const twoHead = !!model.columnHeads;
  // Lebar kolom label dibatasi lewat isinya (max-width sel tabel diabaikan pada tabel w-max): judul
  // "A › B › C › D" dan label panjang membungkus, kolom beku tidak menelan kartu di ponsel (T-070).
  const labelBox = cn("max-w-[18rem]", screen && "max-sm:max-w-[8rem]");
  const head = (
    <thead className={cn(screen ? `sticky top-0 z-10 ${HEAD_LINE}` : "[&_th]:border-b", "bg-card")}>
      <tr>
        <th
          scope="col"
          rowSpan={twoHead ? 2 : 1}
          // Berisi menu saring: nama kepala kolom tetap "Cabang › Layanan", bukan nama tombolnya.
          aria-label={corner !== undefined ? model.rowHeader : undefined}
          className={cn(
            stickLeft,
            screen && `z-20 ${CORNER_LINE}`,
            "bg-card px-3 py-1.5 text-left align-bottom font-medium",
            corner !== undefined && "px-2 py-1",
          )}
        >
          <div className={labelBox}>{corner ?? model.rowHeader}</div>
        </th>
        {(model.columnHeads ?? model.valueHeads).map((h, i) => (
          <th
            key={i}
            scope={twoHead ? "colgroup" : "col"}
            colSpan={"span" in h ? h.span : 1}
            className={cn(
              "whitespace-nowrap px-3 py-1.5 font-medium",
              twoHead ? "text-center" : "text-right",
              h.total && "border-l font-semibold",
            )}
          >
            <PickLabel text={h.label} pick={h.pick} picker={picker} />
          </th>
        ))}
      </tr>
      {twoHead ? (
        <tr>
          {model.valueHeads.map((h, i) => (
            <th
              key={i}
              scope="col"
              className={cn(
                "whitespace-nowrap px-3 py-1 text-right text-xs font-medium text-muted-foreground",
                h.total && "border-l",
              )}
            >
              {h.label}
            </th>
          ))}
        </tr>
      ) : null}
    </thead>
  );
  const rowHead = (r: PivotBodyRow, bg: string) => (
    <th
      scope="row"
      className={cn(
        stickLeft,
        screen && (r.kind === "total" ? TOTAL_LINE : SIDE_LINE),
        bg,
        "min-w-[8rem] max-w-[18rem] px-3 py-1.5 text-left font-normal [overflow-wrap:anywhere]",
        screen && "max-sm:min-w-[7rem]",
        INDENT[r.depth],
        r.kind !== "leaf" && "font-semibold",
        // Kelompok sisa Top N (T-071): label sistem, miring agar beda dari kategori data.
        r.other && "italic",
      )}
      data-other={r.other ? "" : undefined}
    >
      <div className={labelBox}>
        <PickLabel
          // Cetak/PDF (T-tpw2): label tertulis lengkap, karena miring saja mudah terlewat di kertas.
          text={r.other && !screen ? PIVOT_OTHER_EXPORT_LABEL : r.label}
          pick={r.pick}
          picker={picker}
          compact={screen && r.depth >= 2}
        />
      </div>
    </th>
  );
  return (
    <table
      className={cn("w-max min-w-full border-collapse", screen ? "text-sm" : "text-xs")}
      data-testid="widget-pivot"
      style={status ? (statusCssVars(colors) as React.CSSProperties) : undefined}
    >
      {head}
      <tbody>
        {rows.map((r, i) => {
          const bg = r.kind === "group" ? "bg-muted" : "bg-card";
          return (
            <tr
              key={i}
              data-kind={r.kind}
              data-depth={r.depth}
              className={cn(
                "border-b last:border-b-0",
                r.kind === "group" && "bg-muted font-semibold",
              )}
            >
              {rowHead(r, bg)}
              <PivotCells row={r} model={model} format={format} status={status} />
            </tr>
          );
        })}
      </tbody>
      {model.total ? (
        <tfoot className={cn(screen && `sticky bottom-0 z-10 ${FOOT_LINE}`, "bg-card")}>
          <tr data-kind="total" className={cn("font-semibold", !screen && "border-t-2")}>
            {rowHead(model.total, "bg-card")}
            <PivotCells row={model.total} model={model} format={format} />
          </tr>
        </tfoot>
      ) : null}
    </table>
  );
}
