import type { Card as CardType } from "./types";
import { useCard } from "./useCard";
import "./Card.css";

type Props = {
  card: CardType;
  onUpdate: (id: string, updates: Partial<Pick<CardType, "title" | "description">>) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent) => void;
};

export function Card({ card, onUpdate, onDelete, onDragStart }: Props) {
  const {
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
  } = useCard(card, { onUpdate, onDelete, onDragStart });

  if (isEditing) {
    return (
      <div className="card">
        <div className="card-edit">
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            aria-label="Card title"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={3}
            aria-label="Card description"
          />
          <div className="card-edit-actions">
            <button className="btn-save" onClick={handleSave}>
              Save
            </button>
            <button className="btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`card${isDragging ? " dragging" : ""}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleCardClick}
      role="article"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleCardClick()}
    >
      <p className="card-title">{card.title}</p>
      {card.description && <p className="card-description">{card.description}</p>}
      <button className="card-delete" onClick={handleDelete} aria-label={`Delete ${card.title}`}>
        x
      </button>
    </div>
  );
}
