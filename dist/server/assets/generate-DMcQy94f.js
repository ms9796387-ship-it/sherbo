import { g as createLucideIcon } from "./router-BEbbI_eA.js";
const __iconNode = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode);
const CABLE_MFR = {
  copper: "Elsewedy Electric / Saudi Cable Co.",
  aluminum: "Riyadh Cables / Elsewedy Electric"
};
const BREAKER_MFR = "Schneider Electric / ABB / Siemens";
function ceil2(n) {
  return Math.round(n * 100) / 100;
}
function buildBOQ(project) {
  const items = /* @__PURE__ */ new Map();
  const push = (key, item) => {
    const existing = items.get(key);
    if (existing) existing.quantity = ceil2(existing.quantity + item.quantity);
    else items.set(key, { ...item, quantity: ceil2(item.quantity) });
  };
  project.circuits.forEach((c) => {
    const cores = c.input.phase === "three" ? 4 : 3;
    const cableLen = c.input.cableLength * Math.max(c.input.parallel, 1) * 1.1;
    push(`cable-${c.input.material}-${c.input.insulation}-${c.result.cableSizeMm2}-${cores}`, {
      category: "Cables",
      description: `${cores}×${c.result.cableSizeMm2} mm² ${c.input.material} ${c.input.insulation} cable`,
      unit: "m",
      quantity: cableLen,
      manufacturer: CABLE_MFR[c.input.material],
      spec: `IEC 60502 · ${c.input.insulation} · 0.6/1 kV · ${c.input.phase}-phase`
    });
    push(`brk-${c.result.breakerRating}-${c.input.phase}`, {
      category: "Protection",
      description: `${c.input.phase === "three" ? "3P" : "1P+N"} ${c.result.breakerRating} A breaker (${c.result.recommendations.breakerCurve}-curve)`,
      unit: "no.",
      quantity: 1,
      manufacturer: BREAKER_MFR,
      spec: c.result.breakerType
    });
    if (c.input.loadType === "motor" || c.input.loadType === "pumps") {
      push(`mpcb-${c.result.breakerRating}`, {
        category: "Protection",
        description: `Motor protection / thermal overload ≈ ${(c.result.fla * 1.15).toFixed(0)} A`,
        unit: "no.",
        quantity: 1,
        manufacturer: BREAKER_MFR,
        spec: "Class 10 thermal · adjustable overload"
      });
    }
  });
  return [...items.values()].sort((a, b) => a.category.localeCompare(b.category) || a.description.localeCompare(b.description));
}
function boqToCSV(items) {
  const header = ["Category", "Description", "Unit", "Quantity", "Manufacturer", "Specification"];
  const rows = items.map((i) => [i.category, i.description, i.unit, i.quantity, i.manufacturer || "", i.spec || ""].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
  return [header.join(","), ...rows].join("\n");
}
export {
  FileText as F,
  buildBOQ as a,
  boqToCSV as b
};
