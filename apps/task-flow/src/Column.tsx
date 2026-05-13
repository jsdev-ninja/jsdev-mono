import type { ColumnConfig, Card } from "./types";
import type { BoardActions } from "./useBoard";
import { useColumn } from "./useColumn";
import { Card as CardComponent } from "./Card";
import { AddCard } from "./AddCard";
import "./Column.css";

type Props = {
  column: ColumnConfig;
  cards: Card[];
  actions: BoardActions;
};

export function Column({ column, cards, actions }: Props) {
  const { sortedCards, isDragOver, onDragOver, onDragLeave, onDrop, makeDragStart } = useColumn(
    column.id,
    cards,
    actions,
  );

  return (
    <div
      className={`column${isDragOver ? " drag-over" : ""}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <div className="column-header">
        <span className="column-label">{column.label}</span>
        <span className="column-count">{sortedCards.length}</span>
      </div>
      <div className="column-cards">
        {sortedCards.map((card) => (
          <CardComponent
            key={card.id}
            card={card}
            onUpdate={actions.updateCard}
            onDelete={actions.deleteCard}
            onDragStart={makeDragStart(card.id)}
          />
        ))}
      </div>
      <AddCard onAdd={(title) => actions.addCard(column.id, title)} />
    </div>
  );
}
