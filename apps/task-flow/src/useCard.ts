import { useState } from "react";
import type { Card } from "./types";

type CardActions = {
  onUpdate: (id: string, updates: Partial<Pick<Card, "title" | "description">>) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent) => void;
};

type UseCardReturn = {
  isEditing: boolean;
  isDragging: boolean;
  editTitle: string;
  editDescription: string;
  setEditTitle: (v: string) => void;
  setEditDescription: (v: string) => void;
  handleCardClick: () => void;
  handleSave: () => void;
  handleCancel: () => void;
  handleDelete: (e: React.MouseEvent) => void;
  handleDragStart: (e: React.DragEvent) => void;
  handleDragEnd: () => void;
  handleKeyDown: (e: React.KeyboardEvent) => void;
};

export function useCard(card: Card, actions: CardActions): UseCardReturn {
  const [isEditing, setIsEditing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [editTitle, setEditTitle] = useState(card.title);
  const [editDescription, setEditDescription] = useState(card.description);

  function handleCardClick() {
    setEditTitle(card.title);
    setEditDescription(card.description);
    setIsEditing(true);
  }

  function handleSave() {
    if (!editTitle.trim()) return;
    actions.onUpdate(card.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
    });
    setIsEditing(false);
  }

  function handleCancel() {
    setIsEditing(false);
  }

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation();
    actions.onDelete(card.id);
  }

  function handleDragStart(e: React.DragEvent) {
    actions.onDragStart(e);
    setIsDragging(true);
  }

  function handleDragEnd() {
    setIsDragging(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  }

  return {
    isEditing,
    isDragging,
    editTitle,
    editDescription,
    setEditTitle,
    setEditDescription,
    handleCardClick,
    handleSave,
    handleCancel,
    handleDelete,
    handleDragStart,
    handleDragEnd,
    handleKeyDown,
  };
}
