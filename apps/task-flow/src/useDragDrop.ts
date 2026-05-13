import { useState } from "react";
import type { ColumnId } from "./types";

type DragDropHandlers = {
  isDragOver: boolean;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent) => void;
};

export function useDragDrop(
  columnId: ColumnId,
  onDrop: (cardId: string, columnId: ColumnId) => void,
): DragDropHandlers {
  const [isDragOver, setIsDragOver] = useState(false);

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(true);
  }

  function handleDragLeave() {
    setIsDragOver(false);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const cardId = e.dataTransfer.getData("text/plain");
    setIsDragOver(false);
    if (cardId) onDrop(cardId, columnId);
  }

  return {
    isDragOver,
    onDragOver: handleDragOver,
    onDragLeave: handleDragLeave,
    onDrop: handleDrop,
  };
}

export function buildDragStart(cardId: string) {
  return (e: React.DragEvent) => {
    e.dataTransfer.setData("text/plain", cardId);
    e.dataTransfer.effectAllowed = "move";
  };
}
