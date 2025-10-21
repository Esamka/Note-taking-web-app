// src/pages/AllNotes.tsx
import React, { useMemo, useState } from "react";
import { Note } from "@/types/note";
import NoteCard from "@/components/notes/NoteCard";
import NoteModal from "@/components/notes/NoteModal";
import RightPane from "@/components/RightPane";
import Header from "@/components/layout/Header";


interface Props {
  notes: Note[];
  create: (p: { title: string; content: string; tags: string[] }) => Note;
  update: (id: string, patch: Partial<Omit<Note, "id" | "createdAt">>) => void;
  remove: (id: string) => void;
  toggleArchive: (id: string) => void;
  allTags: string[];
}

const AllNotes: React.FC<Props> = ({
  notes,
  create,
  update,
  remove,
  toggleArchive,
  allTags,
}) => {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(
    notes[0]?.id ?? null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Note | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = notes.filter((n) => !n.archived);
    if (selectedTag) list = list.filter((n) => n.tags.includes(selectedTag));
    if (q)
      list = list.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.join(" ").toLowerCase().includes(q)
      );
    return list;
  }, [notes, query, selectedTag]);

  const selectedNote = notes.find((n) => n.id === selectedId) ?? null;

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };
  const openEdit = (note: Note) => {
    setEditing(note);
    setModalOpen(true);
  };

  return (
    <div className="flex gap-6">
      <div className="flex-1">
        <Header query={query} setQuery={setQuery} onCreate={openCreate} />
        <div className="grid grid-cols-1 gap-3">
          {filtered.map((n) => (
            <NoteCard
              key={n.id}
              note={n}
              onSelect={(id) => setSelectedId(id)}
              onEdit={(note) => {
                setEditing(note);
                setModalOpen(true);
              }}
            />
          ))}
          {filtered.length === 0 && (
            <p className="text-gray-500">No notes found.</p>
          )}
        </div>
      </div>

      <RightPane
        note={selectedNote}
        onArchive={toggleArchive}
        onDelete={remove}
      />

      <NoteModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={(p) => {
          if (editing) {
            update(editing.id, {
              title: p.title,
              content: p.content,
              tags: p.tags,
            });
            setSelectedId(editing.id);
          } else {
            const created = create(p);
            setSelectedId(created.id);
          }
          setModalOpen(false);
        }}
        existingTags={allTags}
        initial={editing ?? undefined}
      />
    </div>
  );
};

export default AllNotes;
