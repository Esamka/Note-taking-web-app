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
      <aside className="w-full lg:w-[400px] lg:min-w-[400px] shrink-0 lg:sticky lg:top-0">
        <Card className="p-6 w-full">
          <CardContent>
            <p className="text-gray-500 text-center lg:text-left">
              Select or create a note to see details.
            </p>
          </CardContent>
        </Card>
      </aside>
    );
  }

  return (
    <aside className="w-full lg:w-[400px] lg:min-w-[400px] shrink-0 lg:sticky lg:top-0">
      <Card className="p-6 w-full">
        <CardContent>
          {/* العنوان والتاريخ */}
          <div className="flex justify-between items-start mb-4">
            <div className="w-full">
              <h2 className="text-xl font-bold break-words">{note.title}</h2>
              <p className="text-xs text-gray-500">
                Last edited: {formatDate(note.updatedAt)}
              </p>

              {/* التاجز */}
              {note.tags.length > 0 && (
                <div className="mt-2 flex gap-2 flex-wrap">
                  {note.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded font-medium bg-gray-100 text-gray-700
                      dark:bg-[#334155] dark:text-gray-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* المحتوى */}
          <div className="border-t pt-4">
            <p className="text-sm text-gray-700 whitespace-pre-wrap break-words">
              {note.content}
            </p>
          </div>

          {/* الأزرار */}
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
