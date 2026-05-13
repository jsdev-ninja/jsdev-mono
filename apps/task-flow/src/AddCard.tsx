import { useAddCard } from "./useAddCard";
import "./AddCard.css";

type Props = {
  onAdd: (title: string) => void;
};

export function AddCard({ onAdd }: Props) {
  const { isOpen, title, setTitle, handleOpen, handleSubmit, handleCancel, handleKeyDown } =
    useAddCard(onAdd);

  if (!isOpen) {
    return (
      <button className="add-card-btn" onClick={handleOpen}>
        + Add a card
      </button>
    );
  }

  return (
    <div className="add-card-form">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter card title..."
        autoFocus
        aria-label="New card title"
      />
      <div className="add-card-actions">
        <button className="btn-add" onClick={handleSubmit} disabled={!title.trim()}>
          Add card
        </button>
        <button className="btn-add-cancel" onClick={handleCancel} aria-label="Cancel">
          x
        </button>
      </div>
    </div>
  );
}
