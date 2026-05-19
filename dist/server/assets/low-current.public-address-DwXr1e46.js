import { T as reactExports, K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { L as LCField, e as cls, d as LCStat, b as LCPanel, c as LCRec, a as LCNotes } from "./LCKit-BDAGdbdQ.js";
import { P as PA_DEFAULT, p as paCalc } from "./calc-B-Ba7krY.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function PAPage() {
  const [i, setI] = reactExports.useState(PA_DEFAULT);
  const r = reactExports.useMemo(() => paCalc(i), [i]);
  const set = (k, v) => setI((s) => ({
    ...s,
    [k]: v
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Low Current · Public Address", title: "Public Address System Design", description: "Constant-voltage line calculation for 70 V or 100 V systems. Sizes the amplifier, validates voltage drop and recommends zoning." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto w-full max-w-7xl px-4 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-[1fr_1.1fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-4 font-display text-sm font-semibold uppercase tracking-wider", children: "Project Inputs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Area type", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: cls, value: i.areaType, onChange: (e) => set("areaType", e.target.value), children: ["office", "retail", "industrial", "outdoor", "school"].map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: a }, a)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Speakers", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.speakers, onChange: (e) => set("speakers", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "W / speaker", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: cls, value: i.speakerWattage, onChange: (e) => set("speakerWattage", Number(e.target.value)), children: [3, 6, 10, 15, 20, 30].map((w) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: w, children: [
            w,
            " W"
          ] }, w)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Line voltage", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: i.lineVoltage, onChange: (e) => set("lineVoltage", Number(e.target.value)), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 70, children: "70 V" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 100, children: "100 V" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Cable length (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.cableLengthM, onChange: (e) => set("cableLengthM", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Zones", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.zones, onChange: (e) => set("zones", Number(e.target.value)) }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Total speaker load", value: r.totalLoadW, unit: "W", accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Amplifier (calc)", value: r.ampPower, unit: "W" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Amplifier (std)", value: r.ampStd, unit: "W", accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Line current", value: r.lineCurrent, unit: "A" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Voltage drop", value: `${r.vdropPct}`, unit: "%", ok: r.vdropPct <= 10 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Speakers / zone", value: r.speakersPerZone, unit: "ea" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Smart recommendations", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Amplifier", value: r.recAmp }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Speakers", value: r.recSpeaker }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Cable", value: r.recCable }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Zoning", value: `${i.zones} zones · selectable matrix` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Standards", value: "EN 60849 · EN 54-16 (EVAC)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Volt drop", value: `${r.vdrop} V` })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Engineering notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LCNotes, { items: r.notes }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  PAPage as component
};
