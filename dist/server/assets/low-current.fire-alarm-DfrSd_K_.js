import { T as reactExports, K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { L as LCField, e as cls, d as LCStat, b as LCPanel, c as LCRec, a as LCNotes } from "./LCKit-BDAGdbdQ.js";
import { F as FIRE_DEFAULT, f as fireCalc } from "./calc-B-Ba7krY.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function FireAlarmPage() {
  const [i, setI] = reactExports.useState(FIRE_DEFAULT);
  const r = reactExports.useMemo(() => fireCalc(i), [i]);
  const set = (k, v) => setI((s) => ({
    ...s,
    [k]: v
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Low Current · Fire Alarm", title: "Fire Alarm System Design", description: "Conventional and addressable system sizing per NFPA 72 and SBC 801. Computes detector quantity, loop capacity, NAC voltage drop and standby battery." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto w-full max-w-7xl px-4 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-[1fr_1.1fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-4 font-display text-sm font-semibold uppercase tracking-wider", children: "Project Inputs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "System type", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: i.system, onChange: (e) => set("system", e.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "addressable", children: "Addressable" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "conventional", children: "Conventional" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Building type", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: cls, value: i.buildingType, onChange: (e) => set("buildingType", e.target.value), children: ["office", "residential", "industrial", "hospital", "retail", "school"].map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: b, children: b }, b)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Floors", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.floors, onChange: (e) => set("floors", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Floor area (m²)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.floorAreaM2, onChange: (e) => set("floorAreaM2", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Smoke spacing (m)", hint: "9.1 m NFPA · 10.6 m SBC", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", step: "0.1", value: i.smokeSpacingM, onChange: (e) => set("smokeSpacingM", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Cable run (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.cableLengthM, onChange: (e) => set("cableLengthM", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "NAC devices", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.nacDevices, onChange: (e) => set("nacDevices", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "A / NAC device", hint: "0.075–0.18 A typical", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", step: "0.01", value: i.nacCurrentPerDeviceA, onChange: (e) => set("nacCurrentPerDeviceA", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Standby (h)", hint: "24 / 60 / 90 h", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: i.standbyHours, onChange: (e) => set("standbyHours", Number(e.target.value)), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 24, children: "24" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 60, children: "60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 90, children: "90" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Alarm (min)", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: i.alarmMinutes, onChange: (e) => set("alarmMinutes", Number(e.target.value)), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 5, children: "5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 15, children: "15" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Panel standby (A)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", step: "0.01", value: i.panelStandbyA, onChange: (e) => set("panelStandbyA", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Panel alarm (A)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", step: "0.01", value: i.panelAlarmA, onChange: (e) => set("panelAlarmA", Number(e.target.value)) }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Smoke detectors", value: r.totalDetectors, unit: "ea", accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Heat detectors", value: r.heatDetectors, unit: "ea" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Manual stations", value: r.manualStations, unit: "ea" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: i.system === "addressable" ? "SLC loops" : "Conventional zones", value: r.loops, unit: i.system === "addressable" ? "loop" : "zone", accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Battery (calc)", value: r.batteryAh, unit: "Ah" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Battery (standard)", value: r.standardBatterySize, unit: "Ah", accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Total alarm load", value: r.totalAlarmA.toFixed(2), unit: "A" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "NAC voltage drop", value: r.vdropPct.toFixed(1), unit: "%", ok: r.vdropPct <= 10 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Smart recommendations", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Panel", value: r.panelType }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Detector", value: r.detectorType }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Cable", value: r.recCable }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Devices / loop", value: `${r.devicesPerLoop} max` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Coverage / detector", value: `${r.coveragePerDetector.toFixed(0)} m²` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Standards", value: r.standards.join(" · ") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Engineering notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LCNotes, { items: [`Each smoke detector covers ${r.coveragePerDetector.toFixed(0)} m² assuming ${i.smokeSpacingM} m grid spacing.`, `Battery sized with 25% safety factor per NFPA 72 — selected ${r.standardBatterySize} Ah (next standard up).`, r.vdropPct > 10 ? "NAC voltage drop exceeds 10% — upsize cable or split circuits." : "NAC voltage drop within UL 864 limits (≤10%).", "Provide separate dedicated 24V FACP-side circuit, supervised by EOL resistor.", "Coordinate detector positions with HVAC throws ≥ 1 m."] }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  FireAlarmPage as component
};
