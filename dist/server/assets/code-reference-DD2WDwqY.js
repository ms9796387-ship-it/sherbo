import { K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { V as VD_LIMITS, I as INSTALLATION_METHODS, M as METHOD_FACTORS, c as ambientFactor, e as groupingFactor, b as STANDARD_SIZES_MM2, S as STANDARD_BREAKER_RATINGS, g as getBaseCapacityTable } from "./constants-DtVkHWe8.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function CodeReferencePage() {
  const cuXlpe = getBaseCapacityTable("copper", "XLPE");
  const ambs = [25, 30, 35, 40, 45, 50, 55];
  const groups = [1, 2, 3, 4, 5, 6, 8, 10];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Reference", title: "Engineering Code Reference", description: "Selected tables from IEC 60364-5-52 used by both the Egyptian Electrical Code and the Saudi Building Code (SBC 401)." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Voltage drop limits", subtitle: "EG and SBC adopt identical IEC limits.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2", children: ["EG", "SBC"].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs uppercase text-muted-foreground", children: VD_LIMITS[c].label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 grid grid-cols-2 gap-2 font-mono text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/30 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs", children: "Lighting" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-2xl text-primary", children: [
              VD_LIMITS[c].lighting,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/30 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs", children: "Power" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-2xl text-primary", children: [
              VD_LIMITS[c].power,
              "%"
            ] })
          ] })
        ] })
      ] }, c)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Installation methods", subtitle: "Method correction applied relative to method C (clipped direct).", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "table-scroll rounded-md border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40 text-left text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2", children: "Code" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right", children: "Factor" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: INSTALLATION_METHODS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono", children: m.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: m.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-mono", children: METHOD_FACTORS[m.value].toFixed(2) })
        ] }, m.value)) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Ambient temperature derating (XLPE)", subtitle: "IEC 60364-5-52 Table B.52.14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FactorTable, { headers: ["Ambient °C", ...ambs.map((a) => `${a}°C`)], row: ["XLPE", ...ambs.map((a) => ambientFactor("XLPE", a).toFixed(2))] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FactorTable, { headers: ["Ambient °C", ...ambs.map((a) => `${a}°C`)], row: ["PVC", ...ambs.map((a) => ambientFactor("PVC", a).toFixed(2))] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Grouping factor", subtitle: "Touching, single layer (Table B.52.17)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FactorTable, { headers: ["Circuits", ...groups.map(String)], row: ["Factor", ...groups.map((g) => groupingFactor(g).toFixed(2))] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Copper / XLPE current-carrying capacity (A) — method C base", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-md border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40 text-left text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2", children: "Size mm²" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right", children: "Iz (A) @ 30 °C" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: STANDARD_SIZES_MM2.filter((s) => cuXlpe[s] !== void 0).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono", children: s }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-mono", children: cuXlpe[s] })
        ] }, s)) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Standard breaker ratings (A)", subtitle: "IEC R10 / R20 series", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 font-mono text-xs", children: STANDARD_BREAKER_RATINGS.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md border border-border bg-muted/30 px-2 py-1", children: [
        r,
        " A"
      ] }, r)) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
function Section({
  title,
  subtitle,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold", children: title }),
      subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: subtitle })
    ] }),
    children
  ] });
}
function FactorTable({
  headers,
  row
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-md border border-border mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40 text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: headers.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right first:text-left", children: h }, h)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: row.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right first:text-left font-mono border-t border-border", children: c }, i)) }) })
  ] }) });
}
export {
  CodeReferencePage as component
};
