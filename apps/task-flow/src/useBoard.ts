import type { Card, ColumnId, Project } from "./types";

type CardUpdate = Partial<Pick<Card, "title" | "description">>;

export type BoardActions = {
  addCard: (columnId: ColumnId, title: string) => void;
  updateCard: (id: string, updates: CardUpdate) => void;
  deleteCard: (id: string) => void;
  moveCard: (id: string, toColumnId: ColumnId) => void;
};

export function useBoard(
  projectId: string,
  projects: Project[],
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>,
): { cards: Card[] } & BoardActions {
  const cards = projects.find((p) => p.id === projectId)?.cards ?? [];

  function updateCards(transform: (prev: Card[]) => Card[]) {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, cards: transform(p.cards) } : p)),
    );
  }

  function addCard(columnId: ColumnId, title: string) {
    const card: Card = {
      id: crypto.randomUUID(),
      title,
      description: "",
      columnId,
      createdAt: Date.now(),
    };
    updateCards((prev) => [...prev, card]);
  }

  function updateCard(id: string, updates: CardUpdate) {
    updateCards((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }

  function deleteCard(id: string) {
    updateCards((prev) => prev.filter((c) => c.id !== id));
  }

  function moveCard(id: string, toColumnId: ColumnId) {
    updateCards((prev) => prev.map((c) => (c.id === id ? { ...c, columnId: toColumnId } : c)));
  }

  return { cards, addCard, updateCard, deleteCard, moveCard };
}
