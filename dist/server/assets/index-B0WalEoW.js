import { K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { g as createLucideIcon, d as SiteHeader, L as Link, e as Sparkles, Z as Zap, a as Calculator, A as Activity, S as Shield, G as GitCompareArrows, B as BookOpen, C as Cable, c as SiteFooter } from "./router-BEbbI_eA.js";
import { A as ArrowRight } from "./arrow-right-B8NMQFV3.js";
import { G as Gauge } from "./gauge-BQXdmKp1.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M11 9h4a2 2 0 0 0 2-2V3", key: "1ve2rv" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "M7 21v-4a2 2 0 0 1 2-2h4", key: "1fwkro" }],
  ["circle", { cx: "15", cy: "15", r: "2", key: "3i40o0" }]
];
const CircuitBoard = createLucideIcon("circuit-board", __iconNode);
const TOOLS = [{
  to: "/cable-sizing",
  icon: Calculator,
  title: "Cable Sizing",
  desc: "Full IEC 60364 sizing with derating and voltage-drop check"
}, {
  to: "/voltage-drop",
  icon: Activity,
  title: "Voltage Drop",
  desc: "Per-conductor R + jX impedance calculation"
}, {
  to: "/breaker",
  icon: Shield,
  title: "Breaker Selection",
  desc: "MCB / MCCB rating with curve recommendation"
}, {
  to: "/compare",
  icon: GitCompareArrows,
  title: "Cable Compare",
  desc: "Cu vs Al, PVC vs XLPE side-by-side"
}, {
  to: "/code-reference",
  icon: BookOpen,
  title: "Code Reference",
  desc: "EG Code & SBC tables, derating factors"
}, {
  to: "/assistant",
  icon: Sparkles,
  title: "AI Assistant",
  desc: "Describe your load — get a sized cable + breaker"
}];
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden border-b border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-grid bg-grid-fade opacity-60" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary/15 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 top-32 h-72 w-72 rounded-full bg-accent/15 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary" }),
            "IEC 60364 · Egyptian Code · SBC 401"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl", children: [
            "The electrical design",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-glow", children: "workbench" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/60", children: " for engineers." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-xl text-base text-muted-foreground", children: "Size cables, select breakers, check voltage drop and short-circuit values against the Egyptian Electrical Code and Saudi Building Code — backed by manufacturer catalog data from Elsewedy, Saudi Cable Co. and Riyadh Cables." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-7 flex flex-wrap items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/cable-sizing", className: "group inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 font-medium text-primary-foreground shadow-glow transition hover:brightness-110", children: [
              "Start sizing a cable",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 transition group-hover:translate-x-0.5" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/assistant", className: "inline-flex h-11 items-center gap-2 rounded-md border border-border bg-card/40 px-5 text-sm font-medium hover:bg-muted", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4 text-primary" }),
              "Try the AI assistant"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-3 gap-3 text-left sm:gap-4", children: [{
            v: "619",
            l: "standard sizes"
          }, {
            v: "<1ms",
            l: "calc latency"
          }, {
            v: "2",
            l: "code standards"
          }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l border-border pl-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold tabular-nums", children: s.v }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: s.l })
          ] }, s.l)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel relative overflow-hidden p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircuitBoard, { className: "h-4 w-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs uppercase tracking-wider text-muted-foreground", children: "Live calculation" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-md bg-success/15 px-2 py-0.5 text-[10px] font-mono text-success", children: "PASS" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid grid-cols-3 items-center gap-3 font-mono text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-border bg-muted/30 p-3 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "mx-auto h-5 w-5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-muted-foreground", children: "Source" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground", children: "400 V · 3φ" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto h-px w-full bg-gradient-to-r from-primary/0 via-primary/60 to-primary/0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-[10px]", children: "120 m · 75 kW · 0.85 pf" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-border bg-muted/30 p-3 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Gauge, { className: "mx-auto h-5 w-5 text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-muted-foreground", children: "Motor" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground", children: "M3~" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-primary/40 bg-primary/5 p-3 ring-glow", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase text-muted-foreground font-mono", children: "Cable" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-2xl font-semibold text-primary", children: "70 mm²" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground font-mono", children: "Cu / XLPE" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-primary/40 bg-primary/5 p-3 ring-glow", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase text-muted-foreground font-mono", children: "Breaker" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-2xl font-semibold text-primary", children: "160 A" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground font-mono", children: "MCCB curve D" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-3 gap-2 text-center font-mono text-[11px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/30 p-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: "FLA" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground", children: "141.4 A" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/30 p-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: "VD" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground", children: "2.81 %" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/30 p-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: "Isc" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground", children: "12.4 kA" })
            ] })
          ] })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto w-full max-w-7xl px-4 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-mono uppercase tracking-[0.2em] text-primary", children: "Toolkit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 font-display text-2xl font-semibold sm:text-3xl", children: "Every calc you need on one rail" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/code-reference", className: "hidden text-sm text-muted-foreground hover:text-primary sm:inline-flex", children: "View code reference →" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: TOOLS.map((t) => {
        const Icon = t.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: t.to, className: "group panel relative overflow-hidden p-5 transition hover:-translate-y-0.5 hover:border-primary/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-10 w-10 place-items-center rounded-md bg-primary/10 ring-1 ring-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-lg font-semibold", children: t.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: t.desc })
        ] }, t.to);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto w-full max-w-7xl px-4 pb-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "panel p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-mono uppercase tracking-[0.2em] text-primary", children: "Catalog" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 font-display text-xl font-semibold", children: "Manufacturer cable data" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Cross-referenced against IEC 60502 / SEC approved series." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-mono text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Cable, { className: "h-4 w-4 text-primary" }),
          " Elsewedy Electric"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Cable, { className: "h-4 w-4 text-primary" }),
          " Saudi Cable Co."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Cable, { className: "h-4 w-4 text-primary" }),
          " Riyadh Cables"
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  HomePage as component
};
