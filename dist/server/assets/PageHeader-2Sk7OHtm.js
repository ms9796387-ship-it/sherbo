import { K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
function PageHeader({ eyebrow, title, description, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border/60 bg-gradient-to-b from-muted/20 to-transparent", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-primary", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-primary/60" }),
      eyebrow
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl", children: title }),
    description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 max-w-2xl text-sm text-muted-foreground", children: description }),
    children && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children })
  ] }) });
}
export {
  PageHeader as P
};
