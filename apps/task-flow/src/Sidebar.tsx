import type { Project } from "./types";
import { useSidebar } from "./useSidebar";
import "./Sidebar.css";

type Props = {
  projects: Project[];
  activeProjectId: string;
  onSelect: (id: string) => void;
  onCreate: (name: string) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
};

export function Sidebar({
  projects,
  activeProjectId,
  onSelect,
  onCreate,
  onRename,
  onDelete,
}: Props) {
  const {
    editingId,
    editingName,
    isCreating,
    newProjectName,
    startRename,
    commitRename,
    setEditingName,
    openCreate,
    commitCreate,
    setNewProjectName,
    handleRenameKeyDown,
    handleCreateKeyDown,
  } = useSidebar(onRename, onCreate);

  const canDelete = projects.length > 1;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">Projects</div>
      <ul className="sidebar-list">
        {projects.map((project) => (
          <li
            key={project.id}
            className={`sidebar-item${project.id === activeProjectId ? " active" : ""}`}
            aria-current={project.id === activeProjectId ? "true" : undefined}
          >
            {editingId === project.id ? (
              <input
                className="sidebar-rename-input"
                value={editingName}
                autoFocus
                onChange={(e) => setEditingName(e.target.value)}
                onKeyDown={handleRenameKeyDown}
                onBlur={commitRename}
                aria-label="Rename project"
              />
            ) : (
              <button
                className="sidebar-name"
                onClick={() => onSelect(project.id)}
                onDoubleClick={() => startRename(project.id, project.name)}
                onKeyDown={(e) => {
                  if (e.key === "F2") startRename(project.id, project.name);
                }}
              >
                {project.name}
              </button>
            )}
            {canDelete && (
              <button
                className="sidebar-delete"
                onClick={() => onDelete(project.id)}
                aria-label={`Delete ${project.name}`}
              >
                x
              </button>
            )}
          </li>
        ))}
      </ul>
      {isCreating ? (
        <div className="sidebar-create">
          <input
            className="sidebar-create-input"
            value={newProjectName}
            autoFocus
            placeholder="Project name..."
            onChange={(e) => setNewProjectName(e.target.value)}
            onKeyDown={handleCreateKeyDown}
            onBlur={commitCreate}
            aria-label="New project name"
          />
        </div>
      ) : (
        <button className="sidebar-new-btn" onClick={openCreate}>
          + New Project
        </button>
      )}
    </aside>
  );
}
