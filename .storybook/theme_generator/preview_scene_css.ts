/** Layout of the preview scenes, written with the theme's own tokens so it follows the theme being edited. */
export const PREVIEW_SCENE_CSS = `
html{background:var(--ms-color-surface);color:var(--ms-color-ink)}
body{margin:0;padding:18px;font-family:var(--ms-font-family);font-size:14px;container-type:inline-size}
a{pointer-events:none}
.s-masonry{columns:3 250px;column-gap:14px}
.s-masonry>*{break-inside:avoid;margin-bottom:14px;display:block}
.s-stack{display:flex;flex-direction:column;gap:12px}
.s-line{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.s-split{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
.s-person{display:flex;gap:10px;align-items:center;min-width:0}
.s-person strong,.s-person small{display:block}
.s-person small,.s-hint,.s-label{color:var(--ms-color-ink-muted)}
.s-bars{margin:0;display:flex;align-items:flex-end;gap:6px;height:96px}
.s-bars i{flex:1;background:var(--ms-color-primary);border-radius:var(--ms-radius-sm) var(--ms-radius-sm) 0 0}
.s-backdrop{background:var(--ms-color-backdrop);padding:20px;border-radius:var(--ms-radius-panel)}
.s-dialog{display:grid;gap:10px;justify-items:start;padding:18px;background:var(--ms-color-surface-overlay);color:var(--ms-color-ink);border-radius:var(--ms-radius-dialog);box-shadow:var(--ms-shadow-dialog)}
.s-dialog p{margin:0;color:var(--ms-color-ink-muted)}
.s-tooltip{background:var(--ms-color-surface-inverse);color:var(--ms-color-on-surface-inverse);padding:5px 9px;border-radius:var(--ms-radius-floating);box-shadow:var(--ms-shadow-floating);font-size:12px}
.s-app{display:grid;grid-template-columns:150px minmax(0,1fr);gap:18px}
.s-nav{display:flex;flex-direction:column;gap:3px}
.s-nav>*{padding:7px 10px;border-radius:var(--ms-radius-item)}
.s-nav span{color:var(--ms-color-ink-muted)}
.s-nav .s-current{background:var(--ms-color-selected-soft);color:var(--ms-color-selected-ink);font-weight:600}
.s-main{display:flex;flex-direction:column;gap:14px;min-width:0}
.s-main h3{margin:0;font-size:20px}
.s-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.s-figure{font-size:24px;font-weight:650;font-variant-numeric:tabular-nums}
.s-table{width:100%;border-collapse:collapse}
.s-table th,.s-table td{text-align:left;padding:8px 6px;border-bottom:var(--ms-border-width) solid var(--ms-color-border)}
.s-table th{color:var(--ms-color-ink-muted);font-weight:500}
.s-block{margin-bottom:22px}
.s-block h3{margin:0 0 10px;font-size:13px;color:var(--ms-color-ink-muted)}
.s-block .s-line{align-items:flex-start;gap:12px}
@container (max-width:560px){.s-app{grid-template-columns:minmax(0,1fr)}.s-nav{flex-direction:row;flex-wrap:wrap}}
`;
