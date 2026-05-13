export type ColumnId = "todo" | "in-progress" | "done";

export type Project = {
  readonly id: string;
  name: string;
  cards: Card[];
};

export type Card = {
  readonly id: string;
  title: string;
  description: string;
  columnId: ColumnId;
  createdAt: number;
};

export type ColumnConfig = {
  readonly id: ColumnId;
  readonly label: string;
};

export const COLUMNS: readonly ColumnConfig[] = [
  { id: "todo", label: "To Do" },
  { id: "in-progress", label: "In Progress" },
  { id: "done", label: "Done" },
] as const;
