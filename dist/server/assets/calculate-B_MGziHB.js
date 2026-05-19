import { c as ambientFactor, e as groupingFactor, M as METHOD_FACTORS, V as VD_LIMITS, b as STANDARD_SIZES_MM2, d as getImpedance, g as getBaseCapacityTable, S as STANDARD_BREAKER_RATINGS, L as LOAD_PROFILES } from "./constants-DtVkHWe8.js";
function powerToWatts(p, unit) {
  if (unit === "W") return p;
  if (unit === "HP") return p * 745.7;
  return p * 1e3;
}
function fullLoadAmps(i) {
  const watts = powerToWatts(i.powerValue, i.powerUnit);
  const denom = i.voltage * Math.max(i.powerFactor, 0.01) * Math.max(i.efficiency, 0.01);
  if (i.phase === "single") return watts / denom;
  return watts / (Math.sqrt(3) * denom);
}
function designFactor(loadType) {
  return LOAD_PROFILES[loadType]?.designFactor ?? 1;
}
function nextStandardBreaker(amps) {
  for (const r of STANDARD_BREAKER_RATINGS) if (r >= amps) return r;
  return STANDARD_BREAKER_RATINGS[STANDARD_BREAKER_RATINGS.length - 1];
}
function selectCableSize(requiredAmpacity, material, insulation) {
  const table = getBaseCapacityTable(material, insulation);
  const sizes = STANDARD_SIZES_MM2.filter((s) => table[s] !== void 0);
  for (const s of sizes) if (table[s] >= requiredAmpacity) return s;
  return sizes[sizes.length - 1];
}
function voltageDrop(size, current, length, pf, material, phase, parallel) {
  const z = getImpedance(material)[size];
  if (!z) return { volts: 0, percent: 0 };
  const k = phase === "single" ? 2 : Math.sqrt(3);
  const sinPhi = Math.sqrt(Math.max(0, 1 - pf * pf));
  const Lkm = length / 1e3;
  const I = current / Math.max(parallel, 1);
  const volts = k * I * Lkm * (z.r * pf + z.x * sinPhi);
  return { volts, percent: 0 };
}
function calculate(i) {
  const fla = fullLoadAmps(i);
  const designCurrent = fla * designFactor(i.loadType);
  const ambient = ambientFactor(i.insulation, i.ambientC);
  const grouping = groupingFactor(i.grouped);
  const method = METHOD_FACTORS[i.installation];
  const combined = ambient * grouping * method * Math.max(i.parallel, 1);
  const requiredAmpacity = designCurrent / Math.max(combined, 0.01);
  let cableSize = selectCableSize(requiredAmpacity, i.material, i.insulation);
  const isLightingClass = i.loadType === "lighting";
  const vdLimitPercent = isLightingClass ? VD_LIMITS[i.code].lighting : VD_LIMITS[i.code].power;
  let vd = voltageDrop(cableSize, designCurrent, i.cableLength, i.powerFactor, i.material, i.phase, i.parallel);
  let vdPercent = vd.volts / i.voltage * 100;
  let upsized = null;
  while (vdPercent > vdLimitPercent) {
    const sizes = STANDARD_SIZES_MM2.filter((s) => getImpedance(i.material)[s] !== void 0);
    const idx = sizes.indexOf(cableSize);
    if (idx === -1 || idx === sizes.length - 1) break;
    cableSize = sizes[idx + 1];
    vd = voltageDrop(cableSize, designCurrent, i.cableLength, i.powerFactor, i.material, i.phase, i.parallel);
    vdPercent = vd.volts / i.voltage * 100;
    upsized = "vd";
  }
  const cableAmpacity = (getBaseCapacityTable(i.material, i.insulation)[cableSize] ?? 0) * combined;
  let breakerRating = nextStandardBreaker(designCurrent);
  if (breakerRating > cableAmpacity) {
    const allowed = [...STANDARD_BREAKER_RATINGS].reverse().find((r) => r <= cableAmpacity) ?? breakerRating;
    breakerRating = Math.max(allowed, nextStandardBreaker(designCurrent));
  }
  const profile = LOAD_PROFILES[i.loadType];
  const breakerType = i.loadType === "motor" || i.loadType === "pumps" ? `Motor protection: MCCB curve ${profile.breakerCurve} + thermal overload @ ${(fla * 1.15).toFixed(0)} A — ${breakerRating} A frame` : breakerRating <= 125 ? `MCB curve ${profile.breakerCurve} — ${breakerRating} A, 10 kA Icn` : `MCCB curve ${profile.breakerCurve} — ${breakerRating} A, ≥ 25 kA Icu`;
  const z = getImpedance(i.material)[cableSize];
  let scKA = 0;
  if (z) {
    const Lkm = i.cableLength / 1e3;
    const Zloop = Math.sqrt(Math.pow(z.r * Lkm, 2) + Math.pow(z.x * Lkm, 2)) / Math.max(i.parallel, 1);
    const sourceZ = 0.04;
    const I_sc = i.voltage / (Math.sqrt(3) * (Zloop + sourceZ));
    scKA = I_sc / 1e3;
  }
  const startingCurrentA = fla * profile.startingMultiplier;
  const notes = [];
  notes.push(`${VD_LIMITS[i.code].label}: VD limit ${vdLimitPercent}% applied (${isLightingClass ? "lighting" : "power"} circuit).`);
  notes.push(`Sizing factor ${designFactor(i.loadType).toFixed(2)}× for ${profile.label}.`);
  notes.push(`Combined derating ${(combined * 100).toFixed(0)}% (ambient ${(ambient * 100).toFixed(0)}% × grouping ${(grouping * 100).toFixed(0)}% × install ${(method * 100).toFixed(0)}%).`);
  if (upsized) notes.push(`Cable upsized to satisfy ${vdLimitPercent}% voltage-drop limit.`);
  if (profile.startingMultiplier >= 4) notes.push(`Starting / inrush current ≈ ${startingCurrentA.toFixed(0)} A (${profile.startingMultiplier}× FLA) — curve ${profile.breakerCurve} required.`);
  notes.push(profile.notes);
  notes.push(`Estimated short-circuit at load end: ${scKA.toFixed(1)} kA.`);
  if (i.material !== profile.recommendedConductor) notes.push(`Recommendation: prefer ${profile.recommendedConductor} for this load class.`);
  if (i.insulation !== profile.recommendedInsulation) notes.push(`Recommendation: prefer ${profile.recommendedInsulation} insulation for this load class.`);
  return {
    fla,
    designCurrent,
    requiredAmpacity,
    appliedFactors: { ambient, grouping, method, combined },
    cableSizeMm2: cableSize,
    vDropVolts: vd.volts,
    vDropPercent: vdPercent,
    vDropLimitPercent: vdLimitPercent,
    vDropOk: vdPercent <= vdLimitPercent,
    upsizedFor: upsized,
    breakerRating,
    breakerType,
    shortCircuitKA: scKA,
    notes,
    recommendations: {
      conductor: profile.recommendedConductor,
      insulation: profile.recommendedInsulation,
      breakerCurve: profile.breakerCurve,
      protectionDevice: profile.protectionDevice,
      installation: i.installation,
      codeLabel: VD_LIMITS[i.code].label,
      loadLabel: profile.label,
      startingCurrentA
    }
  };
}
const DEFAULT_INPUT = {
  loadType: "motor",
  powerValue: 75,
  powerUnit: "kW",
  voltage: 400,
  phase: "three",
  powerFactor: 0.85,
  efficiency: 0.92,
  cableLength: 120,
  ambientC: 40,
  installation: "F",
  material: "copper",
  insulation: "XLPE",
  parallel: 1,
  grouped: 1,
  code: "SBC"
};
export {
  DEFAULT_INPUT as D,
  calculate as c,
  fullLoadAmps as f
};
