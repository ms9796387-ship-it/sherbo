import { T as reactExports, K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { d as SiteHeader, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { L as LCField, e as cls, d as LCStat, b as LCPanel, c as LCRec, a as LCNotes } from "./LCKit-BDAGdbdQ.js";
import { C as CCTV_DEFAULT, c as cctvCalc } from "./calc-B-Ba7krY.js";
import { C as Camera } from "./camera-B2vn1Qo0.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function CCTVPage() {
  const [i, setI] = reactExports.useState(CCTV_DEFAULT);
  const r = reactExports.useMemo(() => cctvCalc(i), [i]);
  const set = (k, v) => setI((s) => ({
    ...s,
    [k]: v
  }));
  const grid = reactExports.useMemo(() => {
    const cols = Math.max(2, Math.ceil(i.areaWidthM / i.cameraSpacingM));
    const rows = Math.max(2, Math.ceil(i.areaLengthM / i.cameraSpacingM));
    return {
      cols,
      rows
    };
  }, [i.areaWidthM, i.areaLengthM, i.cameraSpacingM]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Low Current · CCTV", title: "CCTV System Design", description: "IP camera quantity, lens type, NVR channels and storage, PoE switch budget and network bandwidth — all auto-computed from site geometry." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto w-full max-w-7xl px-4 py-10 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-[1fr_1.1fr]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-4 font-display text-sm font-semibold uppercase tracking-wider", children: "Site & Camera Inputs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Width (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.areaWidthM, onChange: (e) => set("areaWidthM", Number(e.target.value)) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Length (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.areaLengthM, onChange: (e) => set("areaLengthM", Number(e.target.value)) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Environment", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: cls, value: i.outdoor ? "out" : "in", onChange: (e) => set("outdoor", e.target.value === "out"), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "in", children: "Indoor" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "out", children: "Outdoor / perimeter" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Resolution", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: cls, value: i.resolution, onChange: (e) => set("resolution", e.target.value), children: ["2MP", "4MP", "5MP", "8MP"].map((r2) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: r2 }, r2)) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "FPS", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.fps, onChange: (e) => set("fps", Number(e.target.value)) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Retention (days)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.retentionDays, onChange: (e) => set("retentionDays", Number(e.target.value)) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "Camera spacing (m)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.cameraSpacingM, onChange: (e) => set("cameraSpacingM", Number(e.target.value)) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCField, { label: "PoE / camera (W)", hint: "7=PoE · 15=PoE+ · 30=PoE++", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: cls, type: "number", value: i.poeWattsPerCam, onChange: (e) => set("poeWattsPerCam", Number(e.target.value)) }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Total cameras", value: r.totalCameras, unit: "ea", accent: true }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "NVR channels", value: r.nvrChannels, unit: "CH", accent: true }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Storage", value: r.storageTB, unit: "TB" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "Bandwidth", value: r.totalBandwidthMbps, unit: "Mbps" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "PoE total", value: r.poeTotalW, unit: "W" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCStat, { label: "PoE budget", value: r.poeBudget, unit: "W", accent: true })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Smart recommendations", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Camera type", value: r.camType }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Lens", value: r.lens }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "NVR", value: r.recNVR }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Switch", value: r.recSwitch }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Bitrate / cam", value: `${r.bitrate} Mbps` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LCRec, { label: "Standard", value: "IEC 62676 · ONVIF S/T" })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(LCPanel, { title: "Coverage simulation", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-[1.2fr_1fr]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-md border border-border bg-grid p-4", style: {
          aspectRatio: `${i.areaWidthM} / ${i.areaLengthM}`
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-full w-full gap-2", style: {
          gridTemplateColumns: `repeat(${grid.cols}, 1fr)`,
          gridTemplateRows: `repeat(${grid.rows}, 1fr)`
        }, children: Array.from({
          length: grid.cols * grid.rows
        }).map((_, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative grid place-items-center rounded-sm bg-primary/5 ring-1 ring-primary/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-3 w-3 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 rounded-full bg-primary/10 blur-md" })
        ] }, idx)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-2 font-mono text-xs uppercase tracking-wider text-primary", children: [
            "Coverage grid · ",
            grid.cols,
            "×",
            grid.rows
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LCNotes, { items: [`Site ${i.areaWidthM}×${i.areaLengthM} m · ${i.cameraSpacingM} m spacing.`, `${r.perimeterCams} perimeter + ${r.interiorCams} interior cameras.`, `Each ${i.resolution} stream ≈ ${r.bitrate} Mbps @ ${i.fps} fps (H.265+).`, `Storage with 30% compression and motion mask: ${r.storageTB} TB across ${i.retentionDays} days.`, "Add 25% PoE headroom; use uplink ≥ 1 Gbps to NVR."] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  CCTVPage as component
};
