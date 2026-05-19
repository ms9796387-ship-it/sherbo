import { K as jsxRuntimeExports, T as reactExports } from "./server-C_4LrNPK.js";
import { c as calculate, f as fullLoadAmps, D as DEFAULT_INPUT } from "./calculate-B_MGziHB.js";
import { g as getBaseCapacityTable, V as VD_LIMITS, L as LOAD_PROFILES, b as STANDARD_SIZES_MM2, a as CODE_DEFAULTS, I as INSTALLATION_METHODS } from "./constants-DtVkHWe8.js";
const RULE_REGISTRY = [
  {
    id: "cable.undersized",
    category: "ampacity",
    defaultSeverity: "error",
    description: "Derated cable ampacity must meet or exceed design current.",
    ref: "IEC 60364-5-52",
    evaluate: (i, r) => {
      const cap = getBaseCapacityTable(i.material, i.insulation)[r.cableSizeMm2] ?? 0;
      const derated = cap * r.appliedFactors.combined;
      if (derated < r.designCurrent) {
        return {
          id: "cable.undersized",
          severity: "error",
          title: "Cable undersized for derated ampacity",
          message: `Derated ampacity ${derated.toFixed(0)} A < design current ${r.designCurrent.toFixed(0)} A.`,
          fix: "Increase cable cross-section or reduce grouping / ambient temperature.",
          ref: "IEC 60364-5-52"
        };
      }
      return null;
    }
  },
  {
    id: "vd.exceeded",
    category: "voltage-drop",
    defaultSeverity: "error",
    description: "Voltage drop must remain within the active code's limit.",
    evaluate: (i, r) => {
      if (!r.vDropOk) {
        return {
          id: "vd.exceeded",
          severity: "error",
          title: "Voltage drop exceeds allowable limit",
          message: `ΔU = ${r.vDropPercent.toFixed(2)}% (limit ${r.vDropLimitPercent}%).`,
          fix: "Upsize cable, use parallel runs, or move source closer to load.",
          ref: VD_LIMITS[i.code].label
        };
      }
      if (r.vDropPercent > r.vDropLimitPercent * 0.85) {
        return {
          id: "vd.tight",
          severity: "warning",
          title: "Voltage drop margin is tight",
          message: `ΔU = ${r.vDropPercent.toFixed(2)}% — within 15% of the ${r.vDropLimitPercent}% limit.`,
          fix: "Consider one size larger to keep design margin for future load growth.",
          ref: VD_LIMITS[i.code].label
        };
      }
      return null;
    }
  },
  {
    id: "breaker.coordination",
    category: "protection",
    defaultSeverity: "error",
    description: "Breaker must satisfy Ib ≤ In ≤ Iz (IEC 60364-4-43 §433.1).",
    ref: "IEC 60364-4-43",
    evaluate: (i, r) => {
      const cap = getBaseCapacityTable(i.material, i.insulation)[r.cableSizeMm2] ?? 0;
      const cableAmpacity = cap * r.appliedFactors.combined;
      if (r.breakerRating > cableAmpacity) {
        return {
          id: "breaker.overprotects",
          severity: "error",
          title: "Breaker exceeds cable protection limit",
          message: `Breaker ${r.breakerRating} A > derated cable ampacity ${cableAmpacity.toFixed(0)} A — cable not protected against overload.`,
          fix: "Reduce breaker rating or upsize cable so Ib ≤ In ≤ Iz (IEC 60364-4-43 §433.1).",
          ref: "IEC 60364-4-43"
        };
      }
      if (r.breakerRating < r.designCurrent) {
        return {
          id: "breaker.undersized",
          severity: "error",
          title: "Breaker undersized for design current",
          message: `Breaker ${r.breakerRating} A < design current ${r.designCurrent.toFixed(0)} A — nuisance tripping expected.`,
          fix: "Select next standard rating above design current.",
          ref: "IEC 60364-4-43 §433.1"
        };
      }
      return null;
    }
  },
  {
    id: "breaker.curve",
    category: "selection",
    defaultSeverity: "warning",
    description: "Breaker curve must match the load class inrush profile.",
    ref: "IEC 60898 / IEC 60947-2",
    evaluate: (i, r) => {
      const expected = LOAD_PROFILES[i.loadType].breakerCurve;
      if (r.recommendations.breakerCurve !== expected) {
        return {
          id: "breaker.curve",
          severity: "warning",
          title: "Breaker curve mismatch",
          message: `Load class "${LOAD_PROFILES[i.loadType].label}" expects curve ${expected}.`,
          fix: `Use curve ${expected} to ride through inrush without nuisance trips.`,
          ref: "IEC 60898 / IEC 60947-2"
        };
      }
      return null;
    }
  },
  {
    id: "breaker.icu",
    category: "protection",
    defaultSeverity: "error",
    description: "Breaker breaking capacity (Icu) must be ≥ prospective short-circuit current.",
    ref: "IEC 60947-2 §4.3.5",
    evaluate: (_i, r) => {
      const required = r.shortCircuitKA;
      const installed = r.breakerRating <= 125 ? 10 : 25;
      if (required > installed) {
        return {
          id: "breaker.icu",
          severity: "error",
          title: "Breaker breaking capacity insufficient",
          message: `Prospective SCC ${required.toFixed(1)} kA > assumed Icu ${installed} kA.`,
          fix: `Specify a breaker with Icu ≥ ${Math.ceil(required / 5) * 5} kA, or add upstream current-limiting device.`,
          ref: "IEC 60947-2 §4.3.5"
        };
      }
      return null;
    }
  },
  {
    id: "insulation.preferred",
    category: "selection",
    defaultSeverity: "recommendation",
    description: "Insulation should match the load class recommendation.",
    evaluate: (i) => {
      const p = LOAD_PROFILES[i.loadType];
      if (i.insulation !== p.recommendedInsulation) {
        return {
          id: "insulation.preferred",
          severity: "recommendation",
          title: `Recommended to use ${p.recommendedInsulation} insulation`,
          message: `${p.label} loads work best with ${p.recommendedInsulation} (90 °C / fire-safe).`,
          fix: `Switch insulation to ${p.recommendedInsulation}.`
        };
      }
      return null;
    }
  },
  {
    id: "conductor.preferred",
    category: "selection",
    defaultSeverity: "recommendation",
    description: "Conductor material should match the load class recommendation.",
    evaluate: (i) => {
      const p = LOAD_PROFILES[i.loadType];
      if (i.material !== p.recommendedConductor) {
        return {
          id: "conductor.preferred",
          severity: "recommendation",
          title: `Recommended conductor: ${p.recommendedConductor}`,
          message: `${p.label} loads typically use ${p.recommendedConductor}.`,
          fix: `Switch conductor to ${p.recommendedConductor}.`
        };
      }
      return null;
    }
  },
  {
    id: "ambient.high.pvc",
    category: "environment",
    defaultSeverity: "warning",
    description: "PVC insulation derates aggressively above 40 °C ambient.",
    ref: "IEC 60364-5-52 Table B.52.14",
    evaluate: (i) => {
      if (i.ambientC >= 45 && i.insulation === "PVC") {
        return {
          id: "ambient.high.pvc",
          severity: "warning",
          title: "High ambient temperature with PVC insulation",
          message: `${i.ambientC} °C significantly derates PVC (70 °C). XLPE/LSZH (90 °C) retains more capacity.`,
          fix: "Switch to XLPE / LSZH insulation.",
          ref: "IEC 60364-5-52 Table B.52.14"
        };
      }
      return null;
    }
  },
  {
    id: "cable.oversized",
    category: "optimization",
    defaultSeverity: "optimization",
    description: "Cable significantly larger than required — material cost opportunity.",
    evaluate: (i, r) => {
      const cap = getBaseCapacityTable(i.material, i.insulation)[r.cableSizeMm2] ?? 0;
      const derated = cap * r.appliedFactors.combined;
      if (derated > r.designCurrent * 1.8 && r.vDropPercent < r.vDropLimitPercent * 0.4) {
        return {
          id: "cable.oversized",
          severity: "optimization",
          title: "Cable may be oversized",
          message: `Cable carries ${derated.toFixed(0)} A vs ${r.designCurrent.toFixed(0)} A required — ${((derated / r.designCurrent - 1) * 100).toFixed(0)}% margin.`,
          fix: "Consider one size smaller to reduce material cost."
        };
      }
      return null;
    }
  },
  {
    id: "grouping.high",
    category: "environment",
    defaultSeverity: "warning",
    description: "Heavy grouping derates cables sharply.",
    ref: "IEC 60364-5-52 Table B.52.17",
    evaluate: (i) => {
      if (i.grouped >= 6) {
        return {
          id: "grouping.high",
          severity: "warning",
          title: "Heavy grouping derates cables sharply",
          message: `${i.grouped} circuits grouped — grouping factor ≤ 0.57.`,
          fix: "Split into multiple trays or use spaced installation to recover capacity.",
          ref: "IEC 60364-5-52 Table B.52.17"
        };
      }
      return null;
    }
  }
];
function runRules(input, result) {
  const out = [];
  for (const rule of RULE_REGISTRY) {
    const res = rule.evaluate(input, result);
    if (!res) continue;
    if (Array.isArray(res)) out.push(...res);
    else out.push(res);
  }
  return out;
}
const COST_PER_MM2_PER_M = { copper: 0.045, aluminum: 0.018 };
const INSULATION_COST = { PVC: 1, XLPE: 1.15, LSZH: 1.45 };
function buildOption(tier, base, overrides, label, pros, cons) {
  const cfg = { ...base, ...overrides };
  const r = calculate(cfg);
  const cap = getBaseCapacityTable(cfg.material, cfg.insulation)[r.cableSizeMm2] ?? 0;
  const derated = cap * r.appliedFactors.combined;
  const marginPct = r.designCurrent > 0 ? (derated - r.designCurrent) / r.designCurrent : 0;
  const costPerM = r.cableSizeMm2 * COST_PER_MM2_PER_M[cfg.material] * INSULATION_COST[cfg.insulation] * cfg.parallel;
  return {
    tier,
    label,
    cableSizeMm2: r.cableSizeMm2,
    material: cfg.material,
    insulation: cfg.insulation,
    breakerRating: r.breakerRating,
    breakerCurve: r.recommendations.breakerCurve,
    vDropPercent: r.vDropPercent,
    ampacityMarginPct: marginPct,
    shortCircuitKA: r.shortCircuitKA,
    relativeCost: costPerM * cfg.cableLength,
    pros,
    cons
  };
}
function buildOptions(i) {
  const fla = fullLoadAmps(i);
  const economicMaterial = fla > 100 ? "aluminum" : "copper";
  const eco = buildOption(
    "economic",
    i,
    { material: economicMaterial, insulation: "PVC" },
    "Economic",
    ["Lowest material cost", "PVC standard insulation"],
    ["Smaller safety margin", "Higher voltage drop", "Lower fire performance"]
  );
  const bal = buildOption(
    "balanced",
    i,
    { material: "copper", insulation: "XLPE" },
    "Balanced",
    ["Best cost/performance", "90 °C XLPE rating", "Comfortable margin"],
    ["~15% more cost than economic"]
  );
  const prem = buildOption(
    "premium",
    i,
    { material: "copper", insulation: "LSZH", parallel: Math.max(i.parallel, 1) },
    "Premium",
    ["LSZH low-smoke fire-safe", "Best derating headroom", "Future-proof for load growth"],
    ["Highest material cost (~30–45%)", "Larger cable trays needed"]
  );
  if (prem.cableSizeMm2 <= bal.cableSizeMm2) {
    const sizes = STANDARD_SIZES_MM2;
    const idx = sizes.indexOf(bal.cableSizeMm2);
    if (idx >= 0 && idx < sizes.length - 1) {
      prem.cableSizeMm2 = sizes[idx + 1];
      prem.relativeCost *= prem.cableSizeMm2 / bal.cableSizeMm2;
      prem.ampacityMarginPct += 0.25;
    }
  }
  const baseCost = eco.relativeCost || 1;
  for (const o of [eco, bal, prem]) o.relativeCost = o.relativeCost / baseCost;
  return [eco, bal, prem];
}
function validate(input) {
  const result = calculate(input);
  const findings = runRules(input, result);
  const cap = getBaseCapacityTable(input.material, input.insulation)[result.cableSizeMm2] ?? 0;
  const derated = cap * result.appliedFactors.combined;
  const breakerIcu = result.breakerRating <= 125 ? 10 : 25;
  const checklist = [
    {
      key: "ampacity",
      label: "Cable ampacity ≥ design current",
      status: derated >= result.designCurrent ? "pass" : "fail",
      detail: `${derated.toFixed(0)} A vs ${result.designCurrent.toFixed(0)} A required`
    },
    {
      key: "vd",
      label: `Voltage drop ≤ ${result.vDropLimitPercent}%`,
      status: result.vDropOk ? result.vDropPercent > result.vDropLimitPercent * 0.85 ? "warn" : "pass" : "fail",
      detail: `${result.vDropPercent.toFixed(2)}%`
    },
    {
      key: "coord",
      label: "Breaker protects cable (Ib ≤ In ≤ Iz)",
      status: result.breakerRating <= derated && result.breakerRating >= result.designCurrent ? "pass" : "fail",
      detail: `Ib ${result.designCurrent.toFixed(0)} ≤ In ${result.breakerRating} ≤ Iz ${derated.toFixed(0)} A`
    },
    {
      key: "curve",
      label: "Breaker curve matches load class",
      status: result.recommendations.breakerCurve === LOAD_PROFILES[input.loadType].breakerCurve ? "pass" : "warn",
      detail: `Curve ${result.recommendations.breakerCurve} (expected ${LOAD_PROFILES[input.loadType].breakerCurve})`
    },
    {
      key: "icu",
      label: "Breaking capacity ≥ prospective SCC",
      status: breakerIcu >= result.shortCircuitKA ? "pass" : "fail",
      detail: `Icu ${breakerIcu} kA vs ${result.shortCircuitKA.toFixed(1)} kA`
    },
    {
      key: "insulation",
      label: "Insulation suits load class",
      status: input.insulation === LOAD_PROFILES[input.loadType].recommendedInsulation ? "pass" : "warn",
      detail: `${input.insulation} (recommended ${LOAD_PROFILES[input.loadType].recommendedInsulation})`
    }
  ];
  const profile = LOAD_PROFILES[input.loadType];
  const explanation = [
    `Full-load current I = ${result.fla.toFixed(1)} A computed from ${input.powerValue} ${input.powerUnit} at ${input.voltage} V, pf ${input.powerFactor.toFixed(2)}, η ${(input.efficiency * 100).toFixed(0)}%.`,
    `Design current Ib = ${result.designCurrent.toFixed(1)} A after applying ${profile.designFactor.toFixed(2)}× sizing factor for ${profile.label}.`,
    `Combined derating = ${(result.appliedFactors.combined * 100).toFixed(0)}% (ambient ${input.ambientC} °C × grouping ×${input.grouped} × installation ${input.installation}).`,
    `Required ampacity = ${result.requiredAmpacity.toFixed(0)} A → first standard size that satisfies it: ${result.cableSizeMm2} mm² ${input.material} ${input.insulation}.`,
    `Voltage drop = ${result.vDropPercent.toFixed(2)}% over ${input.cableLength} m, ${result.vDropOk ? "within" : "exceeds"} ${VD_LIMITS[input.code].label} limit ${result.vDropLimitPercent}%.`,
    `Breaker In = ${result.breakerRating} A, curve ${result.recommendations.breakerCurve} — protects cable (Iz ≈ ${derated.toFixed(0)} A) and rides through ${profile.startingMultiplier}× inrush.`,
    `Prospective short-circuit at load end ≈ ${result.shortCircuitKA.toFixed(1)} kA — breaker Icu must be ≥ this value.`
  ];
  const pipeline = [
    { step: "1. Current calculation", value: `I = ${result.fla.toFixed(1)} A`, pass: true },
    { step: "2. Cable sizing", value: `${result.cableSizeMm2} mm²`, pass: true },
    { step: "3. Derating", value: `${(result.appliedFactors.combined * 100).toFixed(0)}%`, pass: derated >= result.designCurrent },
    { step: "4. Voltage drop", value: `${result.vDropPercent.toFixed(2)}%`, pass: result.vDropOk },
    { step: "5. Breaker coordination", value: `${result.breakerRating} A curve ${result.recommendations.breakerCurve}`, pass: result.breakerRating <= derated && result.breakerRating >= result.designCurrent },
    { step: "6. Short-circuit withstand", value: `${result.shortCircuitKA.toFixed(1)} kA / Icu ${breakerIcu} kA`, pass: breakerIcu >= result.shortCircuitKA },
    { step: "7. Final recommendation", value: `${result.cableSizeMm2} mm² ${input.material}/${input.insulation} + ${result.breakerRating} A ${result.recommendations.breakerCurve}`, pass: true }
  ];
  const hasError = findings.some((f) => f.severity === "error") || pipeline.some((p) => !p.pass);
  const hasWarning = findings.some((f) => f.severity === "warning");
  const status = hasError ? "fail" : hasWarning ? "warn" : "pass";
  let score = 100;
  for (const f of findings) {
    if (f.severity === "error") score -= 15;
    else if (f.severity === "warning") score -= 5;
    else if (f.severity === "recommendation") score -= 2;
  }
  score = Math.max(0, Math.min(100, score));
  const options = buildOptions(input);
  return {
    result,
    report: { status, score, findings, checklist, explanation, options, pipeline }
  };
}
const SEV_COLORS = {
  error: "bg-destructive/15 text-destructive border-destructive/40",
  warning: "bg-warning/15 text-warning border-warning/40",
  recommendation: "bg-primary/10 text-primary border-primary/30",
  optimization: "bg-accent/15 text-accent-foreground border-accent/40",
  info: "bg-muted text-muted-foreground border-border"
};
const SEV_LABEL = {
  error: "ERROR",
  warning: "WARNING",
  recommendation: "RECOMMEND",
  optimization: "OPTIMIZE",
  info: "INFO"
};
const STATUS = {
  pass: { label: "VALIDATION PASSED", cls: "text-success", ring: "ring-success/40 bg-success/10" },
  warn: { label: "PASSED WITH WARNINGS", cls: "text-warning", ring: "ring-warning/40 bg-warning/10" },
  fail: { label: "VALIDATION FAILED", cls: "text-destructive", ring: "ring-destructive/40 bg-destructive/10" }
};
function ValidationPanel({ report }) {
  const s = STATUS[report.status];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `panel p-4 ring-1 ${s.ring}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: "Engineering validation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `mt-1 font-display text-lg font-semibold ${s.cls}`, children: s.label })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-wider text-muted-foreground font-mono", children: "Score" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `font-display text-3xl font-semibold tabular-nums ${s.cls}`, children: report.score })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: "Validation pipeline" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "grid gap-2 sm:grid-cols-2", children: report.pipeline.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between rounded-md border border-border/60 bg-card/40 px-3 py-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: p.step }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 font-mono text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: p.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `rounded px-1.5 py-0.5 text-[10px] ${p.pass ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`, children: p.pass ? "OK" : "FAIL" })
        ] })
      ] }, p.step)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: "Compliance checklist" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5 text-sm", children: report.checklist.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full ${c.status === "pass" ? "bg-success" : c.status === "warn" ? "bg-warning" : "bg-destructive"}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-foreground", children: c.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] text-muted-foreground", children: c.detail })
      ] }, c.key)) })
    ] }),
    report.findings.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: [
        "Warnings & recommendations (",
        report.findings.length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: report.findings.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: `rounded-md border p-3 ${SEV_COLORS[f.severity]}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded bg-background/60 px-1.5 py-0.5 text-[10px] font-mono font-semibold", children: SEV_LABEL[f.severity] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: f.title }),
          f.ref && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto font-mono text-[10px] text-muted-foreground", children: f.ref })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[13px] text-foreground/90", children: f.message }),
        f.fix && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-[12px] text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono uppercase tracking-wider", children: "Fix · " }),
          f.fix
        ] })
      ] }, f.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: "Why this selection?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-1.5 text-[13px] text-muted-foreground", children: report.explanation.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-primary", children: [
          i + 1,
          "."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: e })
      ] }, i)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: "Design alternatives" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 md:grid-cols-3", children: report.options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(OptionCard, { option: o }, o.tier)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 table-scroll rounded-md border border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-left text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40 font-mono uppercase tracking-wider text-[10px] text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2", children: "Metric" }),
          report.options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2", children: o.label }, o.tier))
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { className: "font-mono", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Cable", cells: report.options.map((o) => `${o.cableSizeMm2} mm² ${o.material}/${o.insulation}`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Breaker", cells: report.options.map((o) => `${o.breakerRating} A · curve ${o.breakerCurve}`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Voltage drop", cells: report.options.map((o) => `${o.vDropPercent.toFixed(2)}%`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Ampacity margin", cells: report.options.map((o) => `${(o.ampacityMarginPct * 100).toFixed(0)}%`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "SCC at load", cells: report.options.map((o) => `${o.shortCircuitKA.toFixed(1)} kA`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Relative cost", cells: report.options.map((o) => `${o.relativeCost.toFixed(2)}×`) })
        ] })
      ] }) })
    ] })
  ] });
}
function Row({ label, cells }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border/40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: label }),
    cells.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-foreground", children: c }, i))
  ] });
}
const TIER_STYLE = {
  economic: "border-border/60 bg-card/40",
  balanced: "border-primary/40 bg-primary/5 ring-1 ring-primary/30",
  premium: "border-accent/40 bg-accent/5"
};
function OptionCard({ option }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-lg border p-3 ${TIER_STYLE[option.tier]}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-sm font-semibold uppercase tracking-wider", children: option.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground", children: [
        option.relativeCost.toFixed(2),
        "× cost"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 font-display text-xl font-semibold text-foreground", children: [
      option.cableSizeMm2,
      " mm²"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground font-mono", children: [
      option.material,
      " · ",
      option.insulation,
      " · ",
      option.breakerRating,
      " A curve ",
      option.breakerCurve
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 space-y-1 text-[11px]", children: [
      option.pros.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-success", children: "+" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/80", children: p })
      ] }, p)),
      option.cons.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "−" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: c })
      ] }, c))
    ] })
  ] });
}
const cls = "h-9 w-full rounded-md border border-input bg-input/40 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring";
function Field({ label, hint, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: label }),
    children,
    hint && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground/80", children: hint })
  ] });
}
function CalculatorForm({ initial, fields }) {
  const [input, setInput] = reactExports.useState({ ...DEFAULT_INPUT, ...initial });
  const { result, report } = reactExports.useMemo(() => validate(input), [input]);
  const set = (k, v) => setInput((s) => ({ ...s, [k]: v }));
  const show = (k) => !fields || fields.includes(k);
  const lastCode = reactExports.useRef(input.code);
  reactExports.useEffect(() => {
    if (lastCode.current === input.code) return;
    lastCode.current = input.code;
    const cd = CODE_DEFAULTS[input.code];
    setInput((s) => ({
      ...s,
      ambientC: cd.ambientC,
      installation: cd.installation,
      voltage: s.phase === "single" ? cd.voltage.single : cd.voltage.three
    }));
  }, [input.code]);
  const lastPhase = reactExports.useRef(input.phase);
  reactExports.useEffect(() => {
    if (lastPhase.current === input.phase) return;
    lastPhase.current = input.phase;
    const cd = CODE_DEFAULTS[input.code];
    setInput((s) => ({
      ...s,
      voltage: input.phase === "single" ? cd.voltage.single : cd.voltage.three
    }));
  }, [input.phase, input.code]);
  const lastLoad = reactExports.useRef(input.loadType);
  reactExports.useEffect(() => {
    if (lastLoad.current === input.loadType) return;
    lastLoad.current = input.loadType;
    const p = LOAD_PROFILES[input.loadType];
    setInput((s) => ({
      ...s,
      powerFactor: p.defaultPF,
      efficiency: p.defaultEfficiency,
      insulation: p.recommendedInsulation,
      material: p.recommendedConductor
    }));
  }, [input.loadType]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:gap-6 lg:grid-cols-[1fr_1.1fr]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel min-w-0 p-4 sm:p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-semibold uppercase tracking-wider", children: "Inputs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md bg-muted px-2 py-0.5 text-[11px] font-mono text-muted-foreground", children: [
          input.code,
          " · VD ≤ ",
          VD_LIMITS[input.code].power,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2", children: [
        show("code") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Electrical code", hint: CODE_DEFAULTS[input.code].notes, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: input.code, onChange: (e) => set("code", e.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "EG", children: "Egyptian Code (ET 108)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "SBC", children: "Saudi Building Code (SBC 401)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "IEC", children: "IEC 60364" })
        ] }) }),
        show("loadType") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Load type", hint: LOAD_PROFILES[input.loadType].notes, children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: cls, value: input.loadType, onChange: (e) => set("loadType", e.target.value), children: Object.values(LOAD_PROFILES).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: p.key, children: p.label }, p.key)) }) }),
        show("powerCombo") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Power", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: cls + " min-w-0 flex-1",
              type: "number",
              step: "0.1",
              value: input.powerValue,
              onChange: (e) => set("powerValue", Number(e.target.value))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              className: "h-9 w-20 shrink-0 rounded-md border border-input bg-input/40 px-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring",
              value: input.powerUnit,
              onChange: (e) => set("powerUnit", e.target.value),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "kW" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "W" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "HP" })
              ]
            }
          )
        ] }) }),
        show("voltage") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Voltage (V)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: cls,
            type: "number",
            value: input.voltage,
            onChange: (e) => set("voltage", Number(e.target.value))
          }
        ) }),
        show("phase") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Phase", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: input.phase, onChange: (e) => set("phase", e.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "single", children: "Single phase (1Ø)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "three", children: "Three phase (3Ø)" })
        ] }) }),
        show("powerFactor") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: `Power factor · ${input.powerFactor.toFixed(2)}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: "0.5",
            max: "1",
            step: "0.01",
            value: input.powerFactor,
            onChange: (e) => set("powerFactor", Number(e.target.value)),
            className: "accent-primary"
          }
        ) }),
        show("efficiency") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: `Efficiency · ${(input.efficiency * 100).toFixed(0)}%`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: "0.5",
            max: "1",
            step: "0.01",
            value: input.efficiency,
            onChange: (e) => set("efficiency", Number(e.target.value)),
            className: "accent-primary"
          }
        ) }),
        show("cableLength") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Cable length (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: cls,
            type: "number",
            value: input.cableLength,
            onChange: (e) => set("cableLength", Number(e.target.value))
          }
        ) }),
        show("ambientC") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Ambient (°C)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: cls,
            type: "number",
            value: input.ambientC,
            onChange: (e) => set("ambientC", Number(e.target.value))
          }
        ) }),
        show("installation") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Installation method", hint: INSTALLATION_METHODS.find((i) => i.value === input.installation)?.description, children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: cls, value: input.installation, onChange: (e) => set("installation", e.target.value), children: INSTALLATION_METHODS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: m.value, children: m.label }, m.value)) }) }),
        show("material") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Conductor", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: input.material, onChange: (e) => set("material", e.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "copper", children: "Copper" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "aluminum", children: "Aluminum" })
        ] }) }),
        show("insulation") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Insulation", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: input.insulation, onChange: (e) => set("insulation", e.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "PVC", children: "PVC (70°C)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "XLPE", children: "XLPE (90°C)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "LSZH", children: "LSZH (90°C)" })
        ] }) }),
        show("parallel") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Parallel runs", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: cls,
            type: "number",
            min: "1",
            value: input.parallel,
            onChange: (e) => set("parallel", Math.max(1, Number(e.target.value)))
          }
        ) }),
        show("grouped") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Grouped circuits", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: cls,
            type: "number",
            min: "1",
            value: input.grouped,
            onChange: (e) => set("grouped", Math.max(1, Number(e.target.value)))
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResultsPanel, { result, input }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ValidationPanel, { report })
    ] })
  ] });
}
function Stat({ label, value, unit, accent = false, ok }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-lg border p-3 sm:p-4 ${accent ? "border-primary/40 bg-primary/5 ring-glow" : "border-border bg-card/40"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-wider text-muted-foreground font-mono", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-baseline gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-display text-2xl sm:text-3xl font-semibold tabular-nums ${accent ? "text-primary text-glow" : ""}`, children: value }),
      unit && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: unit }),
      ok !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `ml-auto rounded-md px-1.5 py-0.5 text-[10px] font-mono ${ok ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`, children: ok ? "PASS" : "FAIL" })
    ] })
  ] });
}
function ResultsPanel({ result, input }) {
  const r = result.recommendations;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Recommended cable", value: `${result.cableSizeMm2}`, unit: "mm²", accent: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Breaker rating", value: `${result.breakerRating}`, unit: "A", accent: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Full-load current", value: result.fla.toFixed(1), unit: "A" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Design current", value: result.designCurrent.toFixed(1), unit: "A" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Required ampacity (after derate)", value: result.requiredAmpacity.toFixed(1), unit: "A" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: `Voltage drop (≤ ${result.vDropLimitPercent}%)`, value: result.vDropPercent.toFixed(2), unit: "%", ok: result.vDropOk }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Short-circuit (load end)", value: result.shortCircuitKA.toFixed(1), unit: "kA" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Combined derating", value: (result.appliedFactors.combined * 100).toFixed(0), unit: "%" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: [
        "Smart recommendations · ",
        r.loadLabel,
        " · ",
        r.codeLabel
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RecRow, { label: "Conductor", value: r.conductor }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RecRow, { label: "Insulation", value: r.insulation }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RecRow, { label: "Breaker curve", value: r.breakerCurve }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RecRow, { label: "Install method", value: r.installation }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RecRow, { label: "Inrush / start", value: `${r.startingCurrentA.toFixed(0)} A` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RecRow, { label: "Protection", value: r.protectionDevice, small: true })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: "Recommended protection" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-foreground", children: result.breakerType })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: "Engineering notes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5 text-[13px] text-muted-foreground", children: result.notes.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: n })
      ] }, i)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: "Derating breakdown" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 text-center text-xs font-mono", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/40 p-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
            "Ambient ",
            input.ambientC,
            "°C"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-base text-foreground", children: [
            (result.appliedFactors.ambient * 100).toFixed(0),
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/40 p-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
            "Grouping ×",
            input.grouped
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-base text-foreground", children: [
            (result.appliedFactors.grouping * 100).toFixed(0),
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/40 p-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
            "Method ",
            input.installation
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-base text-foreground", children: [
            (result.appliedFactors.method * 100).toFixed(0),
            "%"
          ] })
        ] })
      ] })
    ] })
  ] });
}
function RecRow({ label, value, small }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-border/60 bg-card/40 p-2.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-wider text-muted-foreground font-mono", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `mt-0.5 font-display ${small ? "text-xs leading-snug" : "text-sm font-semibold"} text-foreground`, children: value })
  ] });
}
export {
  CalculatorForm as C
};
