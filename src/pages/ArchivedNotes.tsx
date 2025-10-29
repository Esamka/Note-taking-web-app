import React, { useMemo, useState } from "react";
import NoteCard from "@/components/notes/NoteCard";
import RightPane from "@/components/RightPane";
import Header from "@/components/layout/Header";
import { useNotesContext } from "@/context/NotesProvider";

const ArchivedNotesPage: React.FC = () => {
  const { notes, remove, toggleArchive } = useNotesContext();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = notes.filter((n) => n.archived);
    if (q)
      list = list.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.join(" ").toLowerCase().includes(q)
      );
    return list;
  }, [notes, query]);

  const selectedNote = notes.find((n) => n.id === selectedId) ?? null;

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="flex-1">
        <Header query={query} setQuery={setQuery} onCreate={() => {}} />
        <div className="grid gap-3">
          {filtered.map((n) => (
            <NoteCard
              key={n.id}
              note={n}
              onSelect={setSelectedId}
              onEdit={() => {}}
            />
          ))}
          {filtered.length === 0 && (
            <p className="text-gray-500 text-center">No archived notes.</p>
          )}
        </div>
      </div>

      <div className="lg:w-1/3 w-full">
        <RightPane
          note={selectedNote}
          onArchive={toggleArchive}
          onDelete={remove}
        />
      </div>
    </div>
  );
};

export default ArchivedNotesPage;
