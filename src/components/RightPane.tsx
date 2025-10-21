// src/components/RightPane.tsx
import React from "react";
import { Note } from "@/types/note";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/utils/helpers";

interface Props {
  note?: Note | null;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

const RightPane: React.FC<Props> = ({ note, onArchive, onDelete }) => {
  if (!note) {
    return (
      <aside className="w-1/3 pl-6 sticky top-0">
        <Card className="p-6">
          <CardContent>
            <p className="text-gray-500">
              Select or create a note to see details.
            </p>
          </CardContent>
        </Card>
      </aside>
    );
  }

  return (
    <aside className="w-1/3 pl-6 sticky top-0">
      <Card className="p-6">
        <CardContent>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-bold">{note.title}</h2>
              <p className="text-xs text-gray-500">
                Last edited: {formatDate(note.updatedAt)}
              </p>
              <div className="mt-2 flex gap-2 flex-wrap">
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
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-sm text-gray-700 whitespace-pre-wrap">
              {note.content}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2">
            <Button variant="outline" onClick={() => onArchive(note.id)}>
              {note.archived ? "Unarchive Note" : "Archive Note"}
            </Button>

            <Button variant="outline" onClick={() => onDelete(note.id)}>
              Delete Note
            </Button>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
};

export default RightPane;
