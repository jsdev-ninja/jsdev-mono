import { useProjects } from "./useProjects";
import { Sidebar } from "./Sidebar";
import { Board } from "./Board";
import "./App.css";

export default function App() {
  const {
    projects,
    activeProjectId,
    setProjects,
    createProject,
    renameProject,
    deleteProject,
    setActiveProject,
  } = useProjects();

  const activeProject = projects.find((p) => p.id === activeProjectId);

  return (
    <div className="app-layout">
      <Sidebar
        projects={projects}
        activeProjectId={activeProjectId}
        onSelect={setActiveProject}
        onCreate={createProject}
        onRename={renameProject}
        onDelete={deleteProject}
      />
      <div className="app-main">
        <header className="app-header">
          <h1 className="app-title">TaskFlow</h1>
          {activeProject && <span className="app-subtitle">{activeProject.name}</span>}
        </header>
        <Board projectId={activeProjectId} projects={projects} setProjects={setProjects} />
      </div>
    </div>
  );
}
