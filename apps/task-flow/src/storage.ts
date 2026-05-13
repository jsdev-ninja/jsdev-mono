import type { Card, Project } from "./types";

const PROJECTS_KEY = "taskflow-projects";
const ACTIVE_KEY = "taskflow-active-project";
const LEGACY_KEY = "taskflow-board";

function createDefaultProject(cards: Card[]): Project {
  return { id: crypto.randomUUID(), name: "Default", cards };
}

function parseLegacyCards(): Card[] {
  try {
    const raw = localStorage.getItem(LEGACY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is Card =>
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        typeof item.title === "string" &&
        typeof item.columnId === "string" &&
        typeof item.createdAt === "number",
    );
  } catch {
    return [];
  }
}

export function migrateIfNeeded(): void {
  if (localStorage.getItem(PROJECTS_KEY)) return;
  const cards = parseLegacyCards();
  const project = createDefaultProject(cards);
  localStorage.setItem(PROJECTS_KEY, JSON.stringify([project]));
  localStorage.setItem(ACTIVE_KEY, project.id);
  localStorage.removeItem(LEGACY_KEY);
}

export function loadProjects(): Project[] {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is Project =>
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        Array.isArray(item.cards),
    );
  } catch {
    return [];
  }
}

export function saveProjects(projects: Project[]): void {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function loadActiveProjectId(): string | null {
  return localStorage.getItem(ACTIVE_KEY);
}

export function saveActiveProjectId(id: string): void {
  localStorage.setItem(ACTIVE_KEY, id);
}
