import { K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { C as CalculatorForm } from "./CalculatorForm-CQuwlpxW.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./calculate-B_MGziHB.js";
import "./constants-DtVkHWe8.js";
const SplitComponent = () => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
  /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Calculator · 02", title: "Voltage Drop", description: "ΔU = k · I · L · (R cos φ + X sin φ). Limits: 3% lighting, 5% power (EG/SBC). Cable is upsized automatically if the limit is breached." }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "mx-auto w-full max-w-7xl flex-1 px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalculatorForm, {}) }),
  /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
] });
export {
  SplitComponent as component
};
