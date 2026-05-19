import { K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
const cls = "h-9 w-full rounded-md border border-input bg-input/40 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring";
function LCField({ label, hint, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: label }),
    children,
    hint && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground/80", children: hint })
  ] });
}
function LCStat({ label, value, unit, accent, ok }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-lg border p-4 ${accent ? "border-primary/40 bg-primary/5 ring-glow" : "border-border bg-card/40"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-wider text-muted-foreground font-mono", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-baseline gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-display text-2xl font-semibold tabular-nums ${accent ? "text-primary text-glow" : ""}`, children: value }),
      unit && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: unit }),
      ok !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `ml-auto rounded-md px-1.5 py-0.5 text-[10px] font-mono ${ok ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`, children: ok ? "PASS" : "CHECK" })
    ] })
  ] });
}
function LCRec({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-border/60 bg-card/40 p-2.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-wider text-muted-foreground font-mono", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 font-display text-sm font-semibold text-foreground", children: value })
  ] });
}
function LCNotes({ items }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5 text-[13px] text-muted-foreground", children: items.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-primary" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: n })
  ] }, i)) });
}
function LCPanel({ title, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: title }),
    children
  ] });
}
export {
  LCField as L,
  LCNotes as a,
  LCPanel as b,
  LCRec as c,
  LCStat as d,
  cls as e
};
