import { useState, useEffect } from "react";
import type { Project } from "./types";
import {
  migrateIfNeeded,
  loadProjects,
  saveProjects,
  loadActiveProjectId,
  saveActiveProjectId,
} from "./storage";

export type ProjectActions = {
  createProject: (name: string) => void;
  renameProject: (id: string, name: string) => void;
  deleteProject: (id: string) => void;
  setActiveProject: (id: string) => void;
};

function initProjects(): Project[] {
  migrateIfNeeded();
  const stored = loadProjects();
  if (stored.length > 0) return stored;
  const fresh: Project = { id: crypto.randomUUID(), name: "Default", cards: [] };
  saveProjects([fresh]);
  return [fresh];
}

function resolveActiveId(projects: Project[]): string {
  const stored = loadActiveProjectId();
  const exists = projects.some((p) => p.id === stored);
  return exists && stored ? stored : projects[0].id;
}

export function useProjects(): {
  projects: Project[];
  activeProjectId: string;
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
} & ProjectActions {
  const [projects, setProjects] = useState<Project[]>(initProjects);
  const [activeProjectId, setActiveProjectIdState] = useState<string>(() =>
    resolveActiveId(projects),
  );

  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  useEffect(() => {
    saveActiveProjectId(activeProjectId);
  }, [activeProjectId]);

  function createProject(name: string) {
    const project: Project = { id: crypto.randomUUID(), name: name.trim(), cards: [] };
    setProjects((prev) => [...prev, project]);
    setActiveProjectIdState(project.id);
  }

  function renameProject(id: string, name: string) {
    const trimmed = name.trim();
    if (!trimmed) return;
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, name: trimmed } : p)));
  }

  function deleteProject(id: string) {
    const project = projects.find((p) => p.id === id);
    if (!project || projects.length <= 1) return;
    const confirmed = window.confirm(
      `Delete "${project.name}"? It contains ${project.cards.length} card(s). This cannot be undone.`,
    );
    if (!confirmed) return;
    const next = projects.filter((p) => p.id !== id);
    setProjects(next);
    if (activeProjectId === id) setActiveProjectIdState(next[0].id);
  }

  function setActiveProject(id: string) {
    setActiveProjectIdState(id);
  }

  return {
    projects,
    activeProjectId,
    setProjects,
    createProject,
    renameProject,
    deleteProject,
    setActiveProject,
  };
}
