import { T as reactExports } from "./server-C_4LrNPK.js";
const KEY = "voltic.projects.v1";
const ACTIVE_KEY = "voltic.projects.active";
function read() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}
function write(list) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event("voltic:projects"));
}
const projectStore = {
  list: read,
  get: (id) => read().find((p) => p.id === id),
  create(partial) {
    const now = Date.now();
    const project = {
      id: crypto.randomUUID(),
      name: partial.name || "Untitled project",
      client: partial.client,
      location: partial.location,
      consultant: partial.consultant,
      category: partial.category || "power",
      code: partial.code || "SBC",
      circuits: [],
      notes: partial.notes,
      createdAt: now,
      updatedAt: now
    };
    write([project, ...read()]);
    return project;
  },
  update(id, patch) {
    write(read().map((p) => p.id === id ? { ...p, ...patch, updatedAt: Date.now() } : p));
  },
  remove(id) {
    write(read().filter((p) => p.id !== id));
  },
  addCircuit(id, c) {
    const rec = { ...c, id: crypto.randomUUID(), createdAt: Date.now() };
    write(read().map((p) => p.id === id ? { ...p, circuits: [...p.circuits, rec], updatedAt: Date.now() } : p));
    return rec;
  },
  removeCircuit(projectId, circuitId) {
    write(read().map((p) => p.id === projectId ? { ...p, circuits: p.circuits.filter((c) => c.id !== circuitId), updatedAt: Date.now() } : p));
  },
  getActiveId() {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(ACTIVE_KEY);
  },
  setActiveId(id) {
    if (typeof window === "undefined") return;
    if (id) localStorage.setItem(ACTIVE_KEY, id);
    else localStorage.removeItem(ACTIVE_KEY);
    window.dispatchEvent(new Event("voltic:projects"));
  }
};
function useProjects() {
  const [projects, setProjects] = reactExports.useState(() => read());
  reactExports.useEffect(() => {
    const sync = () => setProjects(read());
    window.addEventListener("voltic:projects", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("voltic:projects", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return projects;
}
export {
  projectStore as p,
  useProjects as u
};
