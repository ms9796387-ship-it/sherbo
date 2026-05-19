import { T as reactExports, K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { L as LCField, e as cls, d as LCStat, b as LCPanel, c as LCRec, a as LCNotes } from "./LCKit-BDAGdbdQ.js";
import { D as DATA_DEFAULT, d as dataCalc } from "./calc-B-Ba7krY.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function DataPage() {
  const [i, setI] = reactExports.useState(DATA_DEFAULT);
  const r = reactExports.useMemo(() => dataCalc(i), [i]);
  const set = (k, v) => setI((s) => ({
    ...s,
    [k]: v
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Low Current · Data & Network", title: "Structured Cabling & Network Design", description: "Compute data points, switch ports, patch panels and rack height. Cable distance is validated against TIA-568.2-D limits." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto w-full max-w-7xl px-4 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-[1fr_1.1fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-4 font-display text-sm font-semibold uppercase tracking-wider", children: "Project Inputs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Users / workstations", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.users, onChange: (e) => set("users", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Points / user", hint: "2 (data + voice) typical", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.pointsPerUser, onChange: (e) => set("pointsPerUser", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Cable type", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: i.cableType, onChange: (e) => set("cableType", e.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Cat6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Cat6A" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Fiber-OM4" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Longest run (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.longestRunM, onChange: (e) => set("longestRunM", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "PoE devices (APs/cams/phones)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.poeDevices, onChange: (e) => set("poeDevices", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "W / PoE device", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.poePerDeviceW, onChange: (e) => set("poePerDeviceW", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Redundancy", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: i.redundancy ? "y" : "n", onChange: (e) => set("redundancy", e.target.value === "y"), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "y", children: "Yes (dual-home uplink)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "n", children: "No" })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Data points", value: r.totalPoints, unit: "pts", accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Ports needed", value: r.portsNeeded, unit: "ports" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Switches", value: `${r.switchCount}× ${r.switchSize}p`, accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Patch panels", value: `${r.patchPanels}× 24p` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Rack", value: `${r.rackSize}U`, accent: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "PoE total", value: r.poeTotal, unit: "W" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Run distance", value: `${i.longestRunM} m`, unit: `/ ${r.distanceLimit} m`, ok: r.distanceOk })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Smart recommendations", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Switch", value: r.recSwitch }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Patch panel", value: r.recPanel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Cable", value: r.recCable }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Rack", value: r.recRack }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Standards", value: r.standards.join(" · ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Backbone", value: i.cableType === "Fiber-OM4" ? "OM4 12-core LC/UPC" : "OM3/OM4 to MDF" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Engineering notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LCNotes, { items: [`Permanent link ≤ ${r.distanceLimit} m for ${i.cableType}; channel ≤ ${r.distanceLimit + 10} m including patch cords.`, "Provide 1U cable manager between every 2 panels; use vertical managers in 800 mm wide racks.", "Allocate 4–6 U for active equipment, UPS and PDU; leave 20% spare U.", i.poeDevices > 24 ? "Use redundant PoE+ PSU (≥ 2 × budget)." : "Single PoE+ PSU sufficient.", "Label every termination per TIA-606-C (E.g. 1A-01-01)."] }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  DataPage as component
};
