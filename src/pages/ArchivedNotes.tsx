// src/pages/ArchivedNotes.tsx
import React from "react";
import { Note } from "@/types/note";
import NoteCard from "@/components/notes/NoteCard";

interface Props {
  notes: Note[];
  toggleArchive: (id: string) => void;
  remove: (id: string) => void;
}

const ArchivedNotes: React.FC<Props> = ({ notes, toggleArchive, remove }) => {
  const archived = notes.filter((n) => n.archived);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Archived Notes</h1>
      {archived.length === 0 ? (
        <p className="text-gray-500">No archived notes.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {archived.map((n) => (
            <div key={n.id}>
              <NoteCard note={n} onSelect={() => {}} onEdit={() => {}} />
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => toggleArchive(n.id)}
                  className="px-2 py-1 border rounded"
                >
                  Unarchive
                </button>
                <button
                  onClick={() => remove(n.id)}
                  className="px-2 py-1 border rounded text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ArchivedNotes;
