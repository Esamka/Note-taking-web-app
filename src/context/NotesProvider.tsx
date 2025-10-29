import React, { createContext, useContext } from "react";
import { useNotes } from "@/hooks/useNotes";
import { Note } from "@/types/note";

interface NotesContextType {
  notes: Note[];
  create: (p: { title: string; content: string; tags: string[] }) => Note;
  update: (id: string, patch: Partial<Omit<Note, "id" | "createdAt">>) => void;
  remove: (id: string) => void;
  toggleArchive: (id: string) => void;
  allTags: string[];
}

const NotesContext = createContext<NotesContextType | null>(null);

export const NotesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { notes, create, update, remove, toggleArchive, allTags } = useNotes();

  return (
    <NotesContext.Provider
      value={{ notes, create, update, remove, toggleArchive, allTags }}
    >
      {children}
    </NotesContext.Provider>
  );
};

export const useNotesContext = () => {
  const ctx = useContext(NotesContext);
  if (!ctx)
    throw new Error("useNotesContext must be used inside NotesProvider");
  return ctx;
};
