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
import { TAGS } from "@/constants/tags";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (payload: { title: string; content: string; tags: string[] }) => void;
  initial?: Note | null;
}

const NoteModal: React.FC<Props> = ({
  open,
  onClose,
  onSave,
  initial = null,
}) => {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [selectedTags, setSelectedTags] = useState<string[]>(
    initial?.tags ?? []
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setTitle(initial?.title ?? "");
    setContent(initial?.content ?? "");
    setSelectedTags(initial?.tags ?? []);
    setError(null);
  }, [initial, open]);

  if (!open) return null;

  const toggleTag = (tag: string) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]
    );

  const handleSave = () => {
    const t = title.trim();
    if (!t) return setError("Title is required");
    onSave({ title: t, content, tags: selectedTags });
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
          {/* Title */}
          <div>
            <label className="block text-sm font-medium">Title *</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium">Content</label>
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium mb-1">
              اختر من التاجات الموجودة
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {TAGS.map(({ name, icon: Icon, color }) => {
                const isSelected = selectedTags.includes(name);
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => toggleTag(name)}
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all shadow-sm ${
                      isSelected
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-md scale-[1.03]"
                        : "bg-gray-100 dark:bg-[#1E293B] text-gray-700 dark:text-gray-300 border-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${color}`} />
                    <span>{name}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-gray-500 mt-1">
              Selected: {selectedTags.join(", ") || "none"}
            </p>
          </div>

          {/* Footer */}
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
