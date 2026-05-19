import { T as reactExports, K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { L as LCField, e as cls, d as LCStat, b as LCPanel, c as LCRec, a as LCNotes } from "./LCKit-BDAGdbdQ.js";
import { S as SMATV_DEFAULT, s as smatvCalc } from "./calc-B-Ba7krY.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function SmatvPage() {
  const [i, setI] = reactExports.useState(SMATV_DEFAULT);
  const r = reactExports.useMemo(() => smatvCalc(i), [i]);
  const set = (k, v) => setI((s) => ({
    ...s,
    [k]: v
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Low Current · SMATV", title: "SMATV & TV Distribution Design", description: "Computes the dB loss budget through trunk, splitter and branch coax — recommends amplifier gain and outlet level per IEC 60728-1." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto w-full max-w-7xl px-4 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-[1fr_1.1fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-4 font-display text-sm font-semibold uppercase tracking-wider", children: "Project Inputs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "TV outlets", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.outlets, onChange: (e) => set("outlets", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Input level (dBµV)", hint: "Headend / multiswitch output", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.inputLevelDbuV, onChange: (e) => set("inputLevelDbuV", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Trunk length (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.trunkLengthM, onChange: (e) => set("trunkLengthM", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Branch length (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.branchLengthM, onChange: (e) => set("branchLengthM", Number(e.target.value)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Coax type", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: i.cableType, onChange: (e) => set("cableType", e.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "RG6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "RG11" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Splitter way", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: cls, value: i.splitterWay, onChange: (e) => set("splitterWay", Number(e.target.value)), children: [2, 4, 8, 16].map((w) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: w, children: [
            w,
            "-way"
          ] }, w)) }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Trunk loss", value: r.trunkLoss, unit: "dB" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Splitter loss", value: r.splitLoss, unit: "dB" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Branch loss", value: r.branchLoss, unit: "dB" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Outlet level", value: r.outletLevel, unit: "dBµV", accent: true, ok: r.ok }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Splitters", value: r.splittersCount, unit: "ea" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Amp gain needed", value: r.ampGainNeeded, unit: "dB", accent: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Smart recommendations", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Amplifier", value: r.recAmp }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Splitters", value: r.recSplitter }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Coax", value: r.recCable }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Outlet target", value: "60–80 dBµV" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Standard", value: "IEC 60728-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Connector", value: "F-type compression 75Ω" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Engineering notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LCNotes, { items: r.notes }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  SmatvPage as component
};
