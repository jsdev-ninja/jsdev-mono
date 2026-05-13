import { useMemo } from "react";
import type { Card, ColumnId } from "./types";
import { useDragDrop, buildDragStart } from "./useDragDrop";
import type { BoardActions } from "./useBoard";

type UseColumnReturn = {
  sortedCards: Card[];
  isDragOver: boolean;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent) => void;
  makeDragStart: (cardId: string) => (e: React.DragEvent) => void;
};

export function useColumn(
  columnId: ColumnId,
  cards: Card[],
  actions: BoardActions,
): UseColumnReturn {
  const { isDragOver, onDragOver, onDragLeave, onDrop } = useDragDrop(columnId, actions.moveCard);

  const sortedCards = useMemo(() => [...cards].sort((a, b) => a.createdAt - b.createdAt), [cards]);

  return {
    sortedCards,
    isDragOver,
    onDragOver,
    onDragLeave,
    onDrop,
    makeDragStart: buildDragStart,
  };
}
