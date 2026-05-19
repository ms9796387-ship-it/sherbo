import { K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { g as createLucideIcon, d as SiteHeader, L as Link, e as Sparkles, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { C as Camera } from "./camera-B2vn1Qo0.js";
import { A as ArrowRight } from "./arrow-right-B8NMQFV3.js";
import { F as FileDown } from "./file-down-nu3r97Hq.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$4 = [
  [
    "path",
    {
      d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
      key: "1slcih"
    }
  ]
];
const Flame = createLucideIcon("flame", __iconNode$4);
const __iconNode$3 = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode$3);
const __iconNode$2 = [
  ["rect", { x: "16", y: "16", width: "6", height: "6", rx: "1", key: "4q2zg0" }],
  ["rect", { x: "2", y: "16", width: "6", height: "6", rx: "1", key: "8cvhb9" }],
  ["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1", key: "1egb70" }],
  ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3", key: "1jsf9p" }],
  ["path", { d: "M12 12V8", key: "2874zd" }]
];
const Network = createLucideIcon("network", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5",
      key: "dzhfyz"
    }
  ],
  ["path", { d: "M16.5 7.5 19 5", key: "1ltcjm" }],
  [
    "path",
    {
      d: "m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5",
      key: "nfoymv"
    }
  ],
  ["path", { d: "M9 21a6 6 0 0 0-6-6", key: "1iajcf" }],
  [
    "path",
    {
      d: "M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z",
      key: "nv9zqy"
    }
  ]
];
const Satellite = createLucideIcon("satellite", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
];
const Volume2 = createLucideIcon("volume-2", __iconNode);
const MODULES = [{
  to: "/low-current/fire-alarm",
  icon: Flame,
  title: "Fire Alarm",
  desc: "Detector spacing, loop & battery sizing, NAC voltage drop",
  tag: "NFPA 72 · SBC 801 · EN 54"
}, {
  to: "/low-current/cctv",
  icon: Camera,
  title: "CCTV",
  desc: "Camera coverage, NVR storage, PoE & bandwidth",
  tag: "IEC 62676"
}, {
  to: "/low-current/data",
  icon: Network,
  title: "Data & Network",
  desc: "Structured cabling, rack & switch sizing, fiber selection",
  tag: "TIA-568 · BICSI 002"
}, {
  to: "/low-current/access-control",
  icon: KeyRound,
  title: "Access Control",
  desc: "Lock current, PSU, battery backup, controller selection",
  tag: "ISO 27001"
}, {
  to: "/low-current/public-address",
  icon: Volume2,
  title: "Public Address",
  desc: "70/100V line load, amplifier sizing, zoning",
  tag: "EN 54-16"
}, {
  to: "/low-current/smatv",
  icon: Satellite,
  title: "SMATV",
  desc: "Signal loss, splitter selection, line amplifier",
  tag: "IEC 60728-1"
}];
function LowCurrentHub() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Low Current · ELV", title: "Low Current Systems Suite", description: "Independent, professionally engineered modules for every ELV discipline — fire, security, network, audio and broadcast. Each system has its own calculators, recommendation engine and report export.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 text-[11px] font-mono text-muted-foreground", children: ["NFPA 72", "SBC 801", "EN 54", "TIA-568.2-D", "BICSI 002", "IEC 62676", "EN 60849"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-md border border-border bg-muted/30 px-2 py-1", children: s }, s)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto w-full max-w-7xl px-4 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: MODULES.map((m) => {
        const Icon = m.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: m.to, className: "group panel relative overflow-hidden p-5 transition hover:-translate-y-0.5 hover:border-primary/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-11 w-11 place-items-center rounded-md bg-primary/10 ring-1 ring-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-lg font-semibold", children: m.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: m.desc }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 inline-flex rounded-md bg-muted/40 px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground", children: m.tag })
        ] }, m.to);
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid gap-4 lg:grid-cols-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-5 w-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display font-semibold", children: "AI Engineering Assistant" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Describe a project in natural language — get devices, quantities, cable schedules and standards-aligned calculations." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/assistant", className: "mt-4 inline-flex text-sm text-primary hover:underline", children: "Open assistant →" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileDown, { className: "h-5 w-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display font-semibold", children: "Engineering Reports" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Each module exports a structured PDF with calculations, device schedules and cable schedules ready for the project file." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Network, { className: "h-5 w-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display font-semibold", children: "Smart Recommendation Engine" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Devices, cable types, power supplies and rack sizes are picked automatically from engineering rules and standards." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  LowCurrentHub as component
};
