import type { Project } from "./types";
import { COLUMNS } from "./types";
import { useBoard } from "./useBoard";
import { Column } from "./Column";
import "./Board.css";

type Props = {
  projectId: string;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
};

export function Board({ projectId, projects, setProjects }: Props) {
  const { cards, addCard, updateCard, deleteCard, moveCard } = useBoard(
    projectId,
    projects,
    setProjects,
  );

  const actions = { addCard, updateCard, deleteCard, moveCard };

  return (
    <div className="board-root">
      <div className="board-columns">
        {COLUMNS.map((column) => (
          <Column
            key={column.id}
            column={column}
            cards={cards.filter((c) => c.columnId === column.id)}
            actions={actions}
          />
        ))}
      </div>
    </div>
  );
}
