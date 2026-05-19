import { T as reactExports, K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { g as createLucideIcon, d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { D as DEFAULT_INPUT, c as calculate } from "./calculate-B_MGziHB.js";
import { C as CABLE_CATALOG } from "./constants-DtVkHWe8.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  ["path", { d: "M12 16h.01", key: "1drbdi" }],
  ["path", { d: "M16 16h.01", key: "1f9h7w" }],
  [
    "path",
    {
      d: "M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",
      key: "1iv0i2"
    }
  ],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const Factory = createLucideIcon("factory", __iconNode);
const cls = "h-9 w-full rounded-md border border-input bg-input/40 px-3 text-sm";
function ComparePage() {
  const [base, setBase] = reactExports.useState(DEFAULT_INPUT);
  const variants = reactExports.useMemo(() => {
    const list = [{
      label: "Copper · XLPE",
      input: {
        ...base,
        material: "copper",
        insulation: "XLPE"
      }
    }, {
      label: "Copper · PVC",
      input: {
        ...base,
        material: "copper",
        insulation: "PVC"
      }
    }, {
      label: "Aluminum · XLPE",
      input: {
        ...base,
        material: "aluminum",
        insulation: "XLPE"
      }
    }, {
      label: "Aluminum · PVC",
      input: {
        ...base,
        material: "aluminum",
        insulation: "PVC"
      }
    }];
    return list.map((v) => ({
      ...v,
      result: calculate(v.input)
    }));
  }, [base]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Tool · 04", title: "Cable Comparison", description: "Same load, four conductor / insulation combinations. See how material and insulation change the recommended size and protection." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto w-full max-w-7xl flex-1 px-4 py-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel grid gap-3 p-4 sm:grid-cols-3 lg:grid-cols-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono uppercase text-muted-foreground", children: "Power (kW)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: base.powerValue, onChange: (e) => setBase({
            ...base,
            powerValue: Number(e.target.value),
            powerUnit: "kW"
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono uppercase text-muted-foreground", children: "Voltage (V)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: base.voltage, onChange: (e) => setBase({
            ...base,
            voltage: Number(e.target.value)
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono uppercase text-muted-foreground", children: "Phase" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: base.phase, onChange: (e) => setBase({
            ...base,
            phase: e.target.value
          }), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "three", children: "3-phase" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "single", children: "1-phase" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono uppercase text-muted-foreground", children: "Length (m)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: base.cableLength, onChange: (e) => setBase({
            ...base,
            cableLength: Number(e.target.value)
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono uppercase text-muted-foreground", children: "PF" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", step: "0.01", value: base.powerFactor, onChange: (e) => setBase({
            ...base,
            powerFactor: Number(e.target.value)
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono uppercase text-muted-foreground", children: "Code" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: base.code, onChange: (e) => setBase({
            ...base,
            code: e.target.value
          }), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "EG", children: "Egyptian" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "SBC", children: "Saudi (SBC)" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 md:grid-cols-2 xl:grid-cols-4", children: variants.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-semibold", children: v.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `rounded-md px-1.5 py-0.5 text-[10px] font-mono ${v.result.vDropOk ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`, children: v.result.vDropOk ? "PASS" : "VD FAIL" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-wider text-muted-foreground font-mono", children: "Cable" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-3xl font-semibold text-primary text-glow", children: [
              v.result.cableSizeMm2,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-xs text-muted-foreground font-mono", children: "mm²" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 text-[12px] font-mono", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { label: "Breaker", value: `${v.result.breakerRating} A` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { label: "VD", value: `${v.result.vDropPercent.toFixed(2)} %` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { label: "FLA", value: `${v.result.fla.toFixed(0)} A` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { label: "Isc", value: `${v.result.shortCircuitKA.toFixed(1)} kA` })
          ] })
        ] })
      ] }, v.label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: "Manufacturer catalog" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Reference series compatible with the recommended specs above." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Factory, { className: "h-5 w-5 text-primary" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "table-scroll rounded-md border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-[13px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40 text-left text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2", children: "Manufacturer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2", children: "Series" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2", children: "Voltage" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2", children: "Conductor" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2", children: "Insulation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2", children: "Notes" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: CABLE_CATALOG.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-medium", children: c.manufacturer }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono text-xs", children: c.series }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: c.voltage }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 capitalize", children: c.conductor }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: c.insulation }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: c.notes })
          ] }, i)) })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
function Cell({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/30 px-2 py-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground", children: value })
  ] });
}
export {
  ComparePage as component
};
