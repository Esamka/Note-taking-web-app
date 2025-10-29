import React, { useMemo, useState } from "react";
import NoteCard from "@/components/notes/NoteCard";
import NoteModal from "@/components/notes/NoteModal";
import RightPane from "@/components/RightPane";
import Header from "@/components/layout/Header";
import { useNotesContext } from "@/context/NotesProvider";
import { Note } from "@/types/note";

const AllNotes: React.FC = () => {
  const { notes, create, update, remove, toggleArchive } = useNotesContext();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(
    notes[0]?.id ?? null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Note | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = notes.filter((n) => !n.archived);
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
        <Header
          query={query}
          setQuery={setQuery}
          onCreate={() => setModalOpen(true)}
        />
        <div className="grid gap-3">
          {filtered.map((n) => (
            <NoteCard
              key={n.id}
              note={n}
              onSelect={setSelectedId}
              onEdit={(note) => {
                setEditing(note);
                setModalOpen(true);
              }}
            />
          ))}
          {filtered.length === 0 && (
            <p className="text-gray-500 text-center">No notes found.</p>
          )}
        </div>
      </div>

      <div className="w-full lg:w-[400px] lg:min-w-[400px] shrink-0">
        <RightPane
          note={selectedNote}
          onArchive={toggleArchive}
          onDelete={remove}
        />
      </div>

      <NoteModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={(p) => {
          if (editing) {
            update(editing.id, p);
            setSelectedId(editing.id);
          } else {
            const created = create(p);
            setSelectedId(created.id);
          }
          setModalOpen(false);
        }}
        initial={editing ?? undefined}
      />
    </div>
  );
};

export default AllNotes;
