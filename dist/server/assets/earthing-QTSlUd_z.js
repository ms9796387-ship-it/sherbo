import { T as reactExports, K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { b as LCPanel, L as LCField, e as cls, d as LCStat, a as LCNotes } from "./LCKit-BDAGdbdQ.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function earthRod(i) {
  const L = i.rodLength, d = i.rodDiameter, p = i.soilResistivity;
  const R1 = p / (2 * Math.PI * L) * (Math.log(4 * L / d) - 1);
  const ratio = i.spacing / L;
  const eff = ratio >= 3 ? 0.92 : ratio >= 2 ? 0.85 : ratio >= 1 ? 0.72 : 0.6;
  const Rn = R1 / (i.rodCount * eff);
  return {
    singleRodR: Math.round(R1 * 100) / 100,
    arrayR: Math.round(Rn * 100) / 100,
    notes: [
      `Spacing/length ratio = ${ratio.toFixed(2)} → coupling efficiency ${(eff * 100).toFixed(0)}%.`,
      i.soilResistivity > 100 ? "High-resistivity soil — consider chemical earthing or deeper rods." : "Soil resistivity within typical range.",
      Rn <= 1 ? "Meets ≤1 Ω target for sensitive electronics." : Rn <= 5 ? "Meets ≤5 Ω target for substations / generators." : "Above 10 Ω — increase rod count or add horizontal electrode."
    ]
  };
}
function lightningRisk(i) {
  const L = i.structureLength, W = i.structureWidth, H = i.structureHeight;
  const Ad = L * W + 6 * H * (L + W) + Math.PI * 9 * H * H;
  const Ng = i.groundFlashDensity;
  const Nd = Ng * Ad * 1e-6;
  let cls2 = "IV";
  if (Nd > 0.5) cls2 = "I";
  else if (Nd > 0.1) cls2 = "II";
  else if (Nd > 0.01) cls2 = "III";
  return {
    collectionArea: Math.round(Ad),
    expectedStrikes: Math.round(Nd * 1e3) / 1e3,
    riskClass: cls2,
    notes: [
      `IEC 62305 LPL Class ${cls2} recommended.`,
      cls2 === "I" || cls2 === "II" ? "Use mesh / Faraday cage with down-conductors every 10–15 m." : "Standard air-termination rods with ≥2 down-conductors acceptable.",
      "Bond all metallic services at MEB; install Type 1 SPD at service entrance."
    ]
  };
}
function EarthingPage() {
  const [rod, setRod] = reactExports.useState({
    soilResistivity: 100,
    rodLength: 3,
    rodDiameter: 0.016,
    rodCount: 4,
    spacing: 3
  });
  const [ltn, setLtn] = reactExports.useState({
    structureLength: 40,
    structureWidth: 30,
    structureHeight: 15,
    groundFlashDensity: 4
  });
  const rRes = reactExports.useMemo(() => earthRod(rod), [rod]);
  const lRes = reactExports.useMemo(() => lightningRisk(ltn), [ltn]);
  const upR = (k, v) => setRod({
    ...rod,
    [k]: v
  });
  const upL = (k, v) => setLtn({
    ...ltn,
    [k]: v
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Earthing · LPS", title: "Earthing & Lightning Protection", description: "Earth rod resistance per BS 7430 + lightning risk per IEC 62305." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-8 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Earth rod array", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Soil resistivity (Ω·m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: rod.soilResistivity, onChange: (e) => upR("soilResistivity", +e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Rod length (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", step: "0.5", value: rod.rodLength, onChange: (e) => upR("rodLength", +e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Rod diameter (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", step: "0.001", value: rod.rodDiameter, onChange: (e) => upR("rodDiameter", +e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Rod count", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: rod.rodCount, onChange: (e) => upR("rodCount", +e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Spacing (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", step: "0.5", value: rod.spacing, onChange: (e) => upR("spacing", +e.target.value) }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Single rod", value: rRes.singleRodR, unit: "Ω" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Array R", value: rRes.arrayR, unit: "Ω", accent: true, ok: rRes.arrayR <= 5 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LCNotes, { items: rRes.notes }) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Lightning risk (IEC 62305)", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Length (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: ltn.structureLength, onChange: (e) => upL("structureLength", +e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Width (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: ltn.structureWidth, onChange: (e) => upL("structureWidth", +e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Height (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: ltn.structureHeight, onChange: (e) => upL("structureHeight", +e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Ground flash density (Ng)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", step: "0.1", value: ltn.groundFlashDensity, onChange: (e) => upL("groundFlashDensity", +e.target.value) }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Collection area", value: lRes.collectionArea, unit: "m²" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Strikes/yr", value: lRes.expectedStrikes }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "LPL class", value: lRes.riskClass, accent: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LCNotes, { items: lRes.notes }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  EarthingPage as component
};
