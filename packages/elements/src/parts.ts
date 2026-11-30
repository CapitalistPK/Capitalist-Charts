import { css } from 'lit';

/** Tabs, tables and chart styles: only the widgets that use them include this sheet. */
export const parts = css`
  .tabs { display: flex; gap: 2px; background: var(--_surface); border-radius: 8px; padding: 2px; width: max-content; max-width: 100%; overflow-x: auto; }
  .tabs button { border: 0; background: transparent; color: var(--_muted); font: inherit; font-size: 0.72rem; padding: 4px 9px; border-radius: 6px; cursor: pointer; white-space: nowrap; min-height: 26px; }
  .tabs button[aria-selected='true'] { background: var(--_bg); color: var(--_text); font-weight: 600; box-shadow: 0 1px 2px rgb(0 0 0 / 0.08); }
  table.t { width: 100%; min-width: 520px; border-collapse: collapse; font-size: 0.8rem; table-layout: fixed; }
  table.t th { height: 28px; text-align: start; font-weight: 500; color: var(--_faint); font-size: 0.68rem; padding: 4px 6px; border-bottom: 1px solid var(--_border); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  table.t td { height: 30px; padding: 6px; border-bottom: 1px solid var(--_border); overflow: hidden; text-overflow: ellipsis; white-space: nowrap !important; }
  table.t tr:last-child td { border-bottom: 0; }
  table.t td.r, table.t th.r { text-align: end; }
  table.t a { color: inherit; text-decoration: none; font-weight: 600; }
  table.t a:hover, table.t a:focus-visible { color: var(--_accent); }
  .rowlink { display: flex; align-items: center; gap: 8px; color: inherit; text-decoration: none; min-width: 0; }
  .grow { flex: 1; min-width: 0; }
  svg.chart { display: block; position: absolute; inset: 0; overflow: visible; direction: ltr; }
  .plot { position: relative; overflow: hidden; }
  svg.chart .grid { stroke: var(--_border); stroke-width: 1; }
  svg.chart .axis { fill: var(--_faint); font-size: 10px; }
`;
