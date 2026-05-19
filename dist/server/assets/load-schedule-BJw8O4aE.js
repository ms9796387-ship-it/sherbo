import { T as reactExports, K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { d as LCStat, e as cls, b as LCPanel, a as LCNotes } from "./LCKit-BDAGdbdQ.js";
import { P as Plus, T as Trash2 } from "./trash-2-BMlirAt7.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const STANDARD = [63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1e3, 1250, 1600];
function loadSchedule(circuits, systemDiversity = 0.85) {
  let connected = 0, demand = 0;
  const ph = { L1: 0, L2: 0, L3: 0 };
  circuits.forEach((c) => {
    connected += c.kw;
    const dk = c.kw * c.demandFactor;
    demand += dk;
    if (c.phase === "1P") {
      const min = Object.entries(ph).sort((a, b) => a[1] - b[1])[0][0];
      ph[min] += dk;
    } else {
      if (c.phase === "L1") ph.L1 += dk;
      if (c.phase === "L2") ph.L2 += dk;
      if (c.phase === "L3") ph.L3 += dk / 3 * 3;
    }
  });
  const totalDemand = demand * systemDiversity;
  const avg = (ph.L1 + ph.L2 + ph.L3) / 3 || 1;
  const max = Math.max(ph.L1, ph.L2, ph.L3);
  const imbalance = (max - avg) / avg * 100;
  const mainAmps = totalDemand * 1e3 / (Math.sqrt(3) * 400 * 0.9);
  const main = STANDARD.find((r) => r >= mainAmps * 1.25) ?? STANDARD[STANDARD.length - 1];
  return {
    connectedKW: Math.round(connected * 100) / 100,
    demandKW: Math.round(totalDemand * 100) / 100,
    perPhaseKW: {
      L1: Math.round(ph.L1 * 100) / 100,
      L2: Math.round(ph.L2 * 100) / 100,
      L3: Math.round(ph.L3 * 100) / 100
    },
    imbalancePct: Math.round(imbalance * 10) / 10,
    diversityFactor: systemDiversity,
    recommendedMainA: main,
    notes: [
      `Diversity factor ${(systemDiversity * 100).toFixed(0)}% applied to demand.`,
      imbalance > 10 ? `Phase imbalance ${imbalance.toFixed(1)}% — redistribute single-phase loads.` : `Phase imbalance ${imbalance.toFixed(1)}% — within ≤10% target.`,
      `Main breaker sized at 125% of demand current (≈ ${mainAmps.toFixed(0)} A).`
    ]
  };
}
const SAMPLE = [{
  id: "1",
  description: "AC unit 5HP",
  kw: 3.7,
  phase: "L1",
  demandFactor: 0.8
}, {
  id: "2",
  description: "Office lighting",
  kw: 4,
  phase: "L2",
  demandFactor: 0.9
}, {
  id: "3",
  description: "Sockets — workstations",
  kw: 6,
  phase: "L3",
  demandFactor: 0.5
}, {
  id: "4",
  description: "Pump motor",
  kw: 11,
  phase: "L1",
  demandFactor: 1
}, {
  id: "5",
  description: "Server rack",
  kw: 4,
  phase: "L2",
  demandFactor: 1
}];
function LSPage() {
  const [rows, setRows] = reactExports.useState(SAMPLE);
  const [div, setDiv] = reactExports.useState(0.85);
  const r = reactExports.useMemo(() => loadSchedule(rows, div), [rows, div]);
  const update = (id, patch) => setRows((rs) => rs.map((x) => x.id === id ? {
    ...x,
    ...patch
  } : x));
  const add = () => setRows([...rows, {
    id: crypto.randomUUID(),
    description: "New circuit",
    kw: 1,
    phase: "L1",
    demandFactor: 1
  }]);
  const remove = (id) => setRows((rs) => rs.filter((x) => x.id !== id));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "DB · Load schedule", title: "Electrical Load Schedule", description: "Phase balancing, demand & diversity factors, main breaker sizing." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto w-full max-w-7xl flex-1 px-4 py-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Connected", value: r.connectedKW, unit: "kW" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Demand", value: r.demandKW, unit: "kW", accent: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Imbalance", value: r.imbalancePct, unit: "%", ok: r.imbalancePct <= 10 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Main breaker", value: r.recommendedMainA, unit: "A", accent: true })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "L1", value: r.perPhaseKW.L1, unit: "kW" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "L2", value: r.perPhaseKW.L2, unit: "kW" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "L3", value: r.perPhaseKW.L3, unit: "kW" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: "Circuits" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Diversity" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", step: "0.05", min: "0.3", max: "1", value: div, onChange: (e) => setDiv(+e.target.value), className: "h-8 w-20 rounded-md border border-input bg-input/40 px-2 text-sm" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: add, className: "inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
              "Add"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-2 text-left", children: "Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "kW" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Phase" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "DF" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", {})
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, value: c.description, onChange: (e) => update(c.id, {
              description: e.target.value
            }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", step: "0.1", className: cls, value: c.kw, onChange: (e) => update(c.id, {
              kw: +e.target.value
            }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: c.phase, onChange: (e) => update(c.id, {
              phase: e.target.value
            }), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "L1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "L2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "L3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "1P" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", step: "0.05", min: "0", max: "1", className: cls, value: c.demandFactor, onChange: (e) => update(c.id, {
              demandFactor: +e.target.value
            }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(c.id), className: "text-muted-foreground hover:text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) }) })
          ] }, c.id)) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LCNotes, { items: r.notes }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  LSPage as component
};
