// src/components/notes/NoteCard.tsx
import React from "react";
import { Note } from "@/types/note";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Props {
  note: Note;
  onSelect: (id: string) => void;
  onEdit: (note: Note) => void;
}

const NoteCard: React.FC<Props> = ({ note, onSelect, onEdit }) => {
  return (
    <Card
      className="p-3 cursor-pointer hover:shadow-sm"
      onClick={() => onSelect(note.id)}
    >
      <CardContent>
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold">{note.title}</h3>
            <p className="text-xs text-gray-400">
              {new Date(note.updatedAt).toLocaleDateString()}
            </p>
          </div>
          <div className="ml-2">
            <Button
              size="sm"
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(note);
              }}
            >
              Edit
            </Button>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-700 line-clamp-3">
          {note.content}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {note.tags.map((t) => (
            <span
              key={t}
              className=" text-xs px-2 py-1 rounded font-medium
                bg-gray-100 text-gray-700
                dark:bg-[#334155] dark:text-gray-200
                transition-all duration-300"
            >
              {t}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default NoteCard;
