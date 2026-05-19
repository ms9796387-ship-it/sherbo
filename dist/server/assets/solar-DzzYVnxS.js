import { T as reactExports, K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { b as LCPanel, L as LCField, e as cls, d as LCStat, c as LCRec, a as LCNotes } from "./LCKit-BDAGdbdQ.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function solar(i) {
  const losses = 0.78;
  const arrayKWp = i.dailyLoadKWh / (i.sunHours * losses);
  const panelCount = Math.ceil(arrayKWp * 1e3 / i.panelWp);
  const arrayActual = panelCount * i.panelWp / 1e3;
  const dailyGenKWh = arrayActual * i.sunHours * losses;
  const peakLoadKW = i.dailyLoadKWh / 24 * 3;
  const inverterKW = Math.ceil(peakLoadKW / Math.max(i.inverterEff, 0.5) * 10) / 10;
  const energyWh = i.dailyLoadKWh * 1e3 * (i.backupHours / 24);
  const bankAh = energyWh / i.systemVoltage / Math.max(i.batteryDoD, 0.1);
  const batteryCount = Math.ceil(bankAh / i.batteryAh) * (i.systemVoltage / 12);
  return {
    panelCount,
    arrayKWp: Math.round(arrayActual * 100) / 100,
    inverterKW,
    batteryBankAh: Math.round(bankAh),
    batteryCount,
    dailyGenKWh: Math.round(dailyGenKWh * 10) / 10,
    notes: [
      `Series strings sized for ${i.systemVoltage} V system — verify MPPT window (${(i.panelVoc * 2).toFixed(0)}–${(i.panelVoc * 12).toFixed(0)} V).`,
      `Includes 22% system losses (soiling, temperature, wiring, MPPT).`,
      `Battery bank sized at ${(i.batteryDoD * 100).toFixed(0)}% DoD for ${i.backupHours} h autonomy.`,
      `Inverter sized for 3× average load with ${(i.inverterEff * 100).toFixed(0)}% efficiency.`
    ]
  };
}
function SolarPage() {
  const [i, setI] = reactExports.useState({
    dailyLoadKWh: 40,
    sunHours: 5.5,
    backupHours: 8,
    systemVoltage: 48,
    panelWp: 550,
    panelVoc: 49,
    inverterEff: 0.94,
    batteryDoD: 0.5,
    batteryAh: 200
  });
  const r = reactExports.useMemo(() => solar(i), [i]);
  const up = (k, v) => setI({
    ...i,
    [k]: v
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Solar · PV sizing", title: "Solar System Sizing", description: "Off-grid / hybrid PV plant sizing — panels, inverter, battery bank." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-8 lg:grid-cols-[1fr_1.3fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Inputs", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Daily load (kWh)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.dailyLoadKWh, onChange: (e) => up("dailyLoadKWh", +e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Sun hours/day", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", step: "0.1", value: i.sunHours, onChange: (e) => up("sunHours", +e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Backup autonomy (h)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.backupHours, onChange: (e) => up("backupHours", +e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "System voltage", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: i.systemVoltage, onChange: (e) => up("systemVoltage", +e.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 24, children: "24 V" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 48, children: "48 V" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Panel Wp", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.panelWp, onChange: (e) => up("panelWp", +e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Panel Voc", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.panelVoc, onChange: (e) => up("panelVoc", +e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Battery Ah", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.batteryAh, onChange: (e) => up("batteryAh", +e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "DoD (0–1)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", step: "0.05", value: i.batteryDoD, onChange: (e) => up("batteryDoD", +e.target.value) }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Panels", value: r.panelCount, accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Array", value: r.arrayKWp, unit: "kWp", accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Inverter", value: r.inverterKW, unit: "kW" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Daily gen", value: r.dailyGenKWh, unit: "kWh" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Battery bank", value: r.batteryBankAh, unit: "Ah" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Batteries", value: r.batteryCount })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Recommendations", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Panel preset", value: `${i.panelWp} Wp Mono PERC` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Inverter", value: `${r.inverterKW} kW hybrid · ${i.systemVoltage} V` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Charge controller", value: "MPPT · matched to array Voc" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "DC protection", value: "String fuses + DC isolator + Type 2 SPD" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LCNotes, { items: r.notes }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  SolarPage as component
};
