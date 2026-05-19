import { T as reactExports, K as jsxRuntimeExports } from "./server-C_4LrNPK.js";
import { u as useNavigate, d as SiteHeader, F as FolderKanban, C as Cable, f as Sun, b as Cpu, Z as Zap, L as Link, c as SiteFooter } from "./router-BEbbI_eA.js";
import { P as PageHeader } from "./PageHeader-2Sk7OHtm.js";
import { u as useProjects, p as projectStore } from "./store-CIJOjd3T.js";
import { P as Plus, T as Trash2 } from "./trash-2-BMlirAt7.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const CAT_ICON = {
  power: Zap,
  "low-current": Cpu,
  solar: Sun,
  earthing: Cable
};
function ProjectsPage() {
  const projects = useProjects();
  const nav = useNavigate();
  const [open, setOpen] = reactExports.useState(false);
  const [draft, setDraft] = reactExports.useState({
    name: "",
    client: "",
    location: "",
    category: "power",
    code: "SBC"
  });
  const create = () => {
    const p = projectStore.create(draft);
    projectStore.setActiveId(p.id);
    nav({
      to: "/projects/$id",
      params: {
        id: p.id
      }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Workspace", title: "Projects", description: "Organize calculations, BOQs, and reports per project. Stored locally on this device.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpen(true), className: "inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground hover:brightness-110", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
      " New project"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "mx-auto w-full max-w-7xl flex-1 px-4 py-8", children: projects.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel grid place-items-center p-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FolderKanban, { className: "h-12 w-12 text-muted-foreground/40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground", children: "No projects yet. Create one to start saving circuits, BOQs and reports." })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: projects.map((p) => {
      const Icon = CAT_ICON[p.category];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/projects/$id", params: {
        id: p.id
      }, className: "panel group p-5 hover:border-primary/40 transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-10 w-10 place-items-center rounded-md bg-primary/10 ring-1 ring-primary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-base font-semibold truncate", children: p.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground truncate", children: [
              p.client || "—",
              " · ",
              p.location || "—"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
            e.preventDefault();
            if (confirm("Delete project?")) projectStore.remove(p.id);
          }, className: "opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-3 gap-2 font-mono text-[11px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Circuits", value: p.circuits.length }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Code", value: p.code }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Cat.", value: p.category })
        ] })
      ] }, p.id);
    }) }) }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 grid place-items-center bg-background/80 backdrop-blur p-4", onClick: () => setOpen(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel w-full max-w-lg p-6", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold", children: "New project" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Project name", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputCls, value: draft.name, onChange: (e) => setDraft({
          ...draft,
          name: e.target.value
        }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Client", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputCls, value: draft.client, onChange: (e) => setDraft({
            ...draft,
            client: e.target.value
          }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Location", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputCls, value: draft.location, onChange: (e) => setDraft({
            ...draft,
            location: e.target.value
          }) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Category", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: inputCls, value: draft.category, onChange: (e) => setDraft({
            ...draft,
            category: e.target.value
          }), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "power", children: "Electrical power" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "low-current", children: "Low current" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "solar", children: "Solar" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "earthing", children: "Earthing" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Code", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: inputCls, value: draft.code, onChange: (e) => setDraft({
            ...draft,
            code: e.target.value
          }), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "SBC", children: "Saudi SBC" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "EG", children: "Egyptian" })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex justify-end gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(false), className: "h-9 rounded-md border border-border px-3 text-sm", children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: create, disabled: !draft.name, className: "h-9 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground disabled:opacity-50", children: "Create" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
const inputCls = "h-9 w-full rounded-md border border-input bg-input/40 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring";
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-wider text-muted-foreground font-mono", children: label }),
    children
  ] });
}
function Stat({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/40 px-2 py-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase opacity-70", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-sm", children: value })
  ] });
}
export {
  ProjectsPage as component
};
