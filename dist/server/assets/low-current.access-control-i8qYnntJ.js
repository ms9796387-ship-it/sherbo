import { T as reactExports, K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { L as LCField, e as cls, d as LCStat, b as LCPanel, c as LCRec, a as LCNotes } from "./LCKit-BDAGdbdQ.js";
import { A as ACCESS_DEFAULT, a as accessCalc } from "./calc-B-Ba7krY.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function AccessPage() {
  const [i, setI] = reactExports.useState(ACCESS_DEFAULT);
  const r = reactExports.useMemo(() => accessCalc(i), [i]);
  const set = (k, v) => setI((s) => ({
    ...s,
    [k]: v
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Low Current · Access Control", title: "Access Control Engineering", description: "Sizes the door controller, regulated PSU and standby battery from your door count, lock type and reader technology." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto w-full max-w-7xl px-4 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-[1fr_1.1fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-4 font-display text-sm font-semibold uppercase tracking-wider", children: "Project Inputs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Doors", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.doors, onChange: (e) => set("doors", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Lock type", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: i.lockType, onChange: (e) => set("lockType", e.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "magnetic", children: "Magnetic (EM)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "electric-strike", children: "Electric Strike" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "electric-bolt", children: "Electric Bolt" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Reader technology", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: i.readerType, onChange: (e) => set("readerType", e.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "RFID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Fingerprint" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Face" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Keypad" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Standby (h)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.standbyHours, onChange: (e) => set("standbyHours", Number(e.target.value)) }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Total locks load", value: r.totalLockA.toFixed(2), unit: "A" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Readers load", value: r.totalReaderA.toFixed(2), unit: "A" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Controller load", value: r.controllerA.toFixed(2), unit: "A" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Total system", value: r.totalA.toFixed(2), unit: "A", accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "PSU rating", value: r.psuA, unit: "A", accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Battery", value: r.standardBatterySize, unit: "Ah", accent: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Smart recommendations", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Controller", value: r.recController }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "PSU", value: r.recPSU }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Lock", value: r.lockSpec }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Cable", value: r.recCable }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Battery (calc)", value: `${r.batteryAh} Ah` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Reader load", value: `${(r.totalReaderA / Math.max(i.doors, 1)).toFixed(2)} A / door` })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Engineering notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LCNotes, { items: r.notes }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  AccessPage as component
};
