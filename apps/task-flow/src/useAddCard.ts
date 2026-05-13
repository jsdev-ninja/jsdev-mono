import { useState } from "react";

type UseAddCardReturn = {
  isOpen: boolean;
  title: string;
  setTitle: (v: string) => void;
  handleOpen: () => void;
  handleSubmit: () => void;
  handleCancel: () => void;
  handleKeyDown: (e: React.KeyboardEvent) => void;
};

export function useAddCard(onAdd: (title: string) => void): UseAddCardReturn {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");

  function handleOpen() {
    setIsOpen(true);
  }

  function handleSubmit() {
    if (!title.trim()) return;
    onAdd(title.trim());
    setTitle("");
  }

  function handleCancel() {
    setTitle("");
    setIsOpen(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleSubmit();
    if (e.key === "Escape") handleCancel();
  }

  return { isOpen, title, setTitle, handleOpen, handleSubmit, handleCancel, handleKeyDown };
}
