// src/components/notes/NoteModal.tsx
import React, { useEffect, useState } from "react";
import { Note } from "@/types/note";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (payload: { title: string; content: string; tags: string[] }) => void;
  existingTags: string[];
  initial?: Note | null;
}

const NoteModal: React.FC<Props> = ({
  open,
  onClose,
  onSave,
  existingTags,
  initial = null,
}) => {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [tagsRaw, setTagsRaw] = useState((initial?.tags ?? []).join(", "));
  const [selectedTags, setSelectedTags] = useState<string[]>(
    initial?.tags ?? []
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setTitle(initial?.title ?? "");
    setContent(initial?.content ?? "");
    setTagsRaw((initial?.tags ?? []).join(", "));
    setSelectedTags(initial?.tags ?? []);
    setError(null);
  }, [initial, open]);

  if (!open) return null;

  const toggleTag = (t: string) =>
    setSelectedTags((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );

  const handleSave = () => {
    const t = title.trim();
    if (!t) return setError("Title is required");
    const typedTags = Array.from(
      new Set([
        ...selectedTags,
        ...tagsRaw
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      ])
    );
    onSave({ title: t, content, tags: typedTags });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        if (!val) onClose();
      }}
    >
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit Note" : "Create New Note"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium">Title *</label>
            <Input
              value={title}
              onChange={(e) => setTitle((e.target as HTMLInputElement).value)}
            />
            {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Content</label>
            <Textarea
              value={content}
              onChange={(e) =>
                setContent((e.target as HTMLTextAreaElement).value)
              }
              rows={6}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">
              Tags (type new or pick existing)
            </label>
            <div className="flex gap-2 mb-2 flex-wrap">
              {existingTags.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleTag(t)}
                  className={`text-xs px-2 py-1 rounded ${
                    selectedTags.includes(t) ? "bg-indigo-100" : "bg-gray-100"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <Input
              placeholder="comma separated tags"
              value={tagsRaw}
              onChange={(e) => setTagsRaw((e.target as HTMLInputElement).value)}
            />
            <p className="text-xs text-gray-500 mt-1">
              Selected: {selectedTags.join(", ")}
            </p>
          </div>

          <DialogFooter>
            <div className="flex gap-2 justify-end w-full">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                {initial ? "Save changes" : "Create"}
              </Button>
            </div>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NoteModal;
