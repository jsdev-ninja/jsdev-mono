import { useState } from "react";

type UseSidebarReturn = {
  editingId: string | null;
  editingName: string;
  isCreating: boolean;
  newProjectName: string;
  startRename: (id: string, currentName: string) => void;
  commitRename: () => void;
  cancelRename: () => void;
  setEditingName: (name: string) => void;
  openCreate: () => void;
  commitCreate: () => void;
  cancelCreate: () => void;
  setNewProjectName: (name: string) => void;
  handleRenameKeyDown: (e: React.KeyboardEvent) => void;
  handleCreateKeyDown: (e: React.KeyboardEvent) => void;
};

export function useSidebar(
  onRename: (id: string, name: string) => void,
  onCreate: (name: string) => void,
): UseSidebarReturn {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");

  function startRename(id: string, currentName: string) {
    setEditingId(id);
    setEditingName(currentName);
  }

  function commitRename() {
    if (editingId && editingName.trim()) {
      onRename(editingId, editingName.trim());
    }
    setEditingId(null);
    setEditingName("");
  }

  function cancelRename() {
    setEditingId(null);
    setEditingName("");
  }

  function handleRenameKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") commitRename();
    if (e.key === "Escape") cancelRename();
  }

  function openCreate() {
    setIsCreating(true);
    setNewProjectName("");
  }

  function commitCreate() {
    if (newProjectName.trim()) onCreate(newProjectName.trim());
    setIsCreating(false);
    setNewProjectName("");
  }

  function cancelCreate() {
    setIsCreating(false);
    setNewProjectName("");
  }

  function handleCreateKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") commitCreate();
    if (e.key === "Escape") cancelCreate();
  }

  return {
    editingId,
    editingName,
    isCreating,
    newProjectName,
    startRename,
    commitRename,
    cancelRename,
    setEditingName,
    openCreate,
    commitCreate,
    cancelCreate,
    setNewProjectName,
    handleRenameKeyDown,
    handleCreateKeyDown,
  };
}
