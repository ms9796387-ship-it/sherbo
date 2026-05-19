const INSTALLATION_METHODS = [
  { value: "A1", label: "A1 — In insulated wall", description: "Conduit inside a thermally insulated wall" },
  { value: "B1", label: "B1 — On wall in conduit", description: "Conduit clipped to a masonry wall" },
  { value: "C", label: "C — Clipped direct", description: "Cable clipped directly to wall surface" },
  { value: "D", label: "D — Buried in ground", description: "Direct burial or in buried ducts" },
  { value: "E", label: "E — Free air", description: "Free air, single multicore cable" },
  { value: "F", label: "F — Cable tray", description: "On perforated tray or ladder" }
];
const STANDARD_SIZES_MM2 = [
  1.5,
  2.5,
  4,
  6,
  10,
  16,
  25,
  35,
  50,
  70,
  95,
  120,
  150,
  185,
  240,
  300,
  400,
  500,
  630
];
const STANDARD_BREAKER_RATINGS = [
  6,
  10,
  13,
  16,
  20,
  25,
  32,
  40,
  50,
  63,
  80,
  100,
  125,
  160,
  200,
  250,
  315,
  400,
  500,
  630,
  800,
  1e3,
  1250,
  1600,
  2e3,
  2500
];
const CU_PVC_C = {
  1.5: 19.5,
  2.5: 27,
  4: 36,
  6: 46,
  10: 63,
  16: 85,
  25: 112,
  35: 138,
  50: 168,
  70: 213,
  95: 258,
  120: 299,
  150: 344,
  185: 392,
  240: 461,
  300: 530,
  400: 634,
  500: 723,
  630: 826
};
const CU_XLPE_C = {
  1.5: 26,
  2.5: 36,
  4: 49,
  6: 63,
  10: 86,
  16: 115,
  25: 149,
  35: 185,
  50: 225,
  70: 289,
  95: 352,
  120: 410,
  150: 473,
  185: 542,
  240: 641,
  300: 741,
  400: 892,
  500: 1030,
  630: 1188
};
const AL_PVC_C = {
  16: 66,
  25: 84,
  35: 104,
  50: 125,
  70: 160,
  95: 194,
  120: 225,
  150: 260,
  185: 297,
  240: 350,
  300: 404,
  400: 484,
  500: 552,
  630: 631
};
const AL_XLPE_C = {
  16: 91,
  25: 118,
  35: 146,
  50: 178,
  70: 229,
  95: 278,
  120: 322,
  150: 371,
  185: 424,
  240: 500,
  300: 576,
  400: 692,
  500: 797,
  630: 914
};
function getBaseCapacityTable(material, insulation) {
  const isXLPE = insulation === "XLPE" || insulation === "LSZH";
  if (material === "copper") return isXLPE ? CU_XLPE_C : CU_PVC_C;
  return isXLPE ? AL_XLPE_C : AL_PVC_C;
}
const METHOD_FACTORS = {
  A1: 0.8,
  B1: 0.89,
  C: 1,
  D: 0.92,
  E: 1.1,
  F: 1.13
};
const AMBIENT_PVC = {
  10: 1.22,
  15: 1.17,
  20: 1.12,
  25: 1.06,
  30: 1,
  35: 0.94,
  40: 0.87,
  45: 0.79,
  50: 0.71,
  55: 0.61,
  60: 0.5
};
const AMBIENT_XLPE = {
  10: 1.15,
  15: 1.12,
  20: 1.08,
  25: 1.04,
  30: 1,
  35: 0.96,
  40: 0.91,
  45: 0.87,
  50: 0.82,
  55: 0.76,
  60: 0.71,
  65: 0.65,
  70: 0.58,
  75: 0.5
};
function ambientFactor(insulation, ambientC) {
  const table = insulation === "PVC" ? AMBIENT_PVC : AMBIENT_XLPE;
  const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
  if (ambientC <= keys[0]) return table[keys[0]];
  if (ambientC >= keys[keys.length - 1]) return table[keys[keys.length - 1]];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (ambientC >= a && ambientC <= b) {
      const t = (ambientC - a) / (b - a);
      return table[a] + (table[b] - table[a]) * t;
    }
  }
  return 1;
}
function groupingFactor(grouped) {
  if (grouped <= 1) return 1;
  const map = {
    2: 0.8,
    3: 0.7,
    4: 0.65,
    5: 0.6,
    6: 0.57,
    7: 0.54,
    8: 0.52,
    9: 0.5,
    10: 0.48,
    12: 0.45,
    16: 0.41,
    20: 0.38
  };
  const keys = Object.keys(map).map(Number).sort((a, b) => a - b);
  if (grouped >= keys[keys.length - 1]) return map[keys[keys.length - 1]];
  for (let i = 0; i < keys.length - 1; i++) {
    if (grouped >= keys[i] && grouped < keys[i + 1]) return map[keys[i]];
  }
  return 1;
}
const CU_IMPEDANCE = {
  1.5: { r: 14.48, x: 0.168 },
  2.5: { r: 8.87, x: 0.155 },
  4: { r: 5.52, x: 0.143 },
  6: { r: 3.69, x: 0.135 },
  10: { r: 2.19, x: 0.119 },
  16: { r: 1.38, x: 0.112 },
  25: { r: 0.87, x: 0.106 },
  35: { r: 0.627, x: 0.101 },
  50: { r: 0.463, x: 0.101 },
  70: { r: 0.321, x: 0.097 },
  95: { r: 0.232, x: 0.094 },
  120: { r: 0.184, x: 0.093 },
  150: { r: 0.15, x: 0.093 },
  185: { r: 0.121, x: 0.092 },
  240: { r: 0.093, x: 0.091 },
  300: { r: 0.0745, x: 0.091 },
  400: { r: 0.0606, x: 0.09 },
  500: { r: 0.0493, x: 0.089 },
  630: { r: 0.0407, x: 0.088 }
};
const AL_IMPEDANCE = {
  16: { r: 2.27, x: 0.115 },
  25: { r: 1.43, x: 0.109 },
  35: { r: 1.03, x: 0.103 },
  50: { r: 0.762, x: 0.103 },
  70: { r: 0.527, x: 0.099 },
  95: { r: 0.381, x: 0.096 },
  120: { r: 0.302, x: 0.094 },
  150: { r: 0.246, x: 0.094 },
  185: { r: 0.198, x: 0.094 },
  240: { r: 0.153, x: 0.093 },
  300: { r: 0.122, x: 0.093 },
  400: { r: 0.0991, x: 0.092 },
  500: { r: 0.0805, x: 0.091 },
  630: { r: 0.0648, x: 0.09 }
};
function getImpedance(material) {
  return material === "copper" ? CU_IMPEDANCE : AL_IMPEDANCE;
}
const VD_LIMITS = {
  EG: { lighting: 2, power: 5, label: "Egyptian Electrical Code (ET 108)" },
  SBC: { lighting: 3, power: 5, label: "Saudi Building Code (SBC 401)" },
  IEC: { lighting: 3, power: 5, label: "IEC 60364-5-52" }
};
const CODE_DEFAULTS = {
  EG: {
    ambientC: 35,
    voltage: { single: 220, three: 380 },
    installation: "B1",
    continuousFactor: 1.25,
    notes: "Egyptian Code: 220/380 V system, 35 °C design ambient, IEC installation methods."
  },
  SBC: {
    ambientC: 45,
    voltage: { single: 230, three: 400 },
    installation: "F",
    continuousFactor: 1.25,
    notes: "SBC 401: 230/400 V system, 45 °C design ambient (Gulf climate), tray-based installation common."
  },
  IEC: {
    ambientC: 30,
    voltage: { single: 230, three: 400 },
    installation: "C",
    continuousFactor: 1.25,
    notes: "IEC 60364: 230/400 V system, 30 °C reference ambient, installation per IEC 60364-5-52."
  }
};
const LOAD_PROFILES = {
  motor: {
    key: "motor",
    label: "Motor (induction)",
    defaultPF: 0.85,
    defaultEfficiency: 0.92,
    designFactor: 1.25,
    startingMultiplier: 6.5,
    recommendedInsulation: "XLPE",
    recommendedConductor: "copper",
    breakerCurve: "D",
    protectionDevice: "MCCB + thermal overload (or MPCB)",
    notes: "High inrush 6–7× FLA. Use curve D and motor protection circuit breaker."
  },
  pumps: {
    key: "pumps",
    label: "Pumps",
    defaultPF: 0.82,
    defaultEfficiency: 0.88,
    designFactor: 1.25,
    startingMultiplier: 6,
    recommendedInsulation: "XLPE",
    recommendedConductor: "copper",
    breakerCurve: "D",
    protectionDevice: "MPCB or MCCB with thermal overload",
    notes: "Treat as motor load. Consider VFD for soft-start and reduced inrush."
  },
  hvac: {
    key: "hvac",
    label: "HVAC / Chillers",
    defaultPF: 0.85,
    defaultEfficiency: 0.9,
    designFactor: 1.25,
    startingMultiplier: 5,
    recommendedInsulation: "XLPE",
    recommendedConductor: "copper",
    breakerCurve: "D",
    protectionDevice: "MCCB curve D (compressor inrush)",
    notes: "Compressor inrush ≈ 5×. Continuous load — apply 125% sizing factor."
  },
  elevator: {
    key: "elevator",
    label: "Elevators",
    defaultPF: 0.8,
    defaultEfficiency: 0.85,
    designFactor: 1.25,
    startingMultiplier: 4,
    recommendedInsulation: "LSZH",
    recommendedConductor: "copper",
    breakerCurve: "D",
    protectionDevice: "MCCB curve D + earth-leakage",
    notes: "Use LSZH (life-safety shaft). Coordinate with VVVF drive specs."
  },
  firefighting: {
    key: "firefighting",
    label: "Fire-fighting",
    defaultPF: 0.85,
    defaultEfficiency: 0.9,
    designFactor: 1.25,
    startingMultiplier: 6,
    recommendedInsulation: "LSZH",
    recommendedConductor: "copper",
    breakerCurve: "D",
    protectionDevice: "Fire-rated MCCB, no shunt trip on overload",
    notes: "Use FR / mineral-insulated cable on fire-survival circuits. Selectivity over speed."
  },
  ups: {
    key: "ups",
    label: "UPS / Critical loads",
    defaultPF: 0.95,
    defaultEfficiency: 0.95,
    designFactor: 1.25,
    startingMultiplier: 1.5,
    recommendedInsulation: "LSZH",
    recommendedConductor: "copper",
    breakerCurve: "C",
    protectionDevice: "MCCB with adjustable instantaneous",
    notes: "Low harmonic distortion preferred. Consider neutral oversizing for 3-phase UPS."
  },
  industrial: {
    key: "industrial",
    label: "Industrial machinery",
    defaultPF: 0.8,
    defaultEfficiency: 0.9,
    designFactor: 1.25,
    startingMultiplier: 5,
    recommendedInsulation: "XLPE",
    recommendedConductor: "copper",
    breakerCurve: "D",
    protectionDevice: "MCCB + motor protection per drive",
    notes: "Apply diversity 0.7–0.85 depending on duty cycle."
  },
  lighting: {
    key: "lighting",
    label: "Lighting",
    defaultPF: 0.95,
    defaultEfficiency: 0.98,
    designFactor: 1.25,
    startingMultiplier: 1.2,
    recommendedInsulation: "PVC",
    recommendedConductor: "copper",
    breakerCurve: "B",
    protectionDevice: "MCB curve B, RCBO 30 mA recommended",
    notes: "LED inrush short but high — keep curve B sized to circuit, not lamp peak."
  },
  sockets: {
    key: "sockets",
    label: "Power sockets",
    defaultPF: 0.9,
    defaultEfficiency: 0.95,
    designFactor: 1,
    startingMultiplier: 1.5,
    recommendedInsulation: "PVC",
    recommendedConductor: "copper",
    breakerCurve: "C",
    protectionDevice: "MCB curve C + RCD 30 mA",
    notes: "Apply diversity 0.4–0.7 for socket circuits per outlet count."
  },
  heating: {
    key: "heating",
    label: "Heating / Resistive",
    defaultPF: 1,
    defaultEfficiency: 1,
    designFactor: 1.25,
    startingMultiplier: 1,
    recommendedInsulation: "PVC",
    recommendedConductor: "copper",
    breakerCurve: "C",
    protectionDevice: "MCB curve C",
    notes: "Pure resistive — no inrush. Continuous load sizing applies."
  },
  general: {
    key: "general",
    label: "General / Mixed",
    defaultPF: 0.9,
    defaultEfficiency: 0.95,
    designFactor: 1,
    startingMultiplier: 1.5,
    recommendedInsulation: "PVC",
    recommendedConductor: "copper",
    breakerCurve: "C",
    protectionDevice: "MCB curve C",
    notes: "Mixed load — verify diversity factor against actual usage."
  }
};
const CABLE_CATALOG = [
  {
    manufacturer: "Elsewedy Electric",
    series: "ELSEWEDY-XLPE/SWA/PVC",
    voltage: "0.6/1 kV",
    conductor: "copper",
    insulation: "XLPE",
    notes: "Armored LV power cable, IEC 60502"
  },
  {
    manufacturer: "Elsewedy Electric",
    series: "ELSEWEDY-NYY",
    voltage: "0.6/1 kV",
    conductor: "copper",
    insulation: "PVC",
    notes: "Standard PVC LV power cable"
  },
  {
    manufacturer: "Saudi Cable Company",
    series: "SCC-LSF-XLPE",
    voltage: "0.6/1 kV",
    conductor: "copper",
    insulation: "LSZH",
    notes: "Low-smoke zero-halogen, fire-safe areas"
  },
  {
    manufacturer: "Saudi Cable Company",
    series: "SCC-AL/XLPE/PVC",
    voltage: "0.6/1 kV",
    conductor: "aluminum",
    insulation: "XLPE",
    notes: "Aluminum trunk feeder, SEC approved"
  },
  {
    manufacturer: "Riyadh Cables",
    series: "RC-XLPE-AWA",
    voltage: "0.6/1 kV",
    conductor: "copper",
    insulation: "XLPE",
    notes: "Aluminum-wire armored, SBC compliant"
  },
  {
    manufacturer: "Riyadh Cables",
    series: "RC-N2XH",
    voltage: "0.6/1 kV",
    conductor: "copper",
    insulation: "LSZH",
    notes: "Halogen-free, public buildings"
  }
];
export {
  CABLE_CATALOG as C,
  INSTALLATION_METHODS as I,
  LOAD_PROFILES as L,
  METHOD_FACTORS as M,
  STANDARD_BREAKER_RATINGS as S,
  VD_LIMITS as V,
  CODE_DEFAULTS as a,
  STANDARD_SIZES_MM2 as b,
  ambientFactor as c,
  getImpedance as d,
  groupingFactor as e,
  getBaseCapacityTable as g
};
