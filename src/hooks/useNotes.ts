// src/hooks/useNotes.ts
import { useEffect, useMemo, useState } from "react";
import { Note } from "@/types/note";
import {
  loadFromLocalStorage,
  saveToLocalStorage,
  nowISO,
} from "@/utils/helpers";

const STORAGE_KEY = "notes_shadcn_v1";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(() =>
    loadFromLocalStorage<Note[]>(STORAGE_KEY, [])
  );

  //  حفظ تلقائي عند أي تعديل
  useEffect(() => saveToLocalStorage(STORAGE_KEY, notes), [notes]);

  //  إنشاء ملاحظة جديدة
  const create = (payload: {
    title: string;
    content: string;
    tags: string[];
  }): Note => {
    const n: Note = {
      id: crypto.randomUUID(), 
      title: payload.title,
      content: payload.content,
      tags: payload.tags.map((t) => t.trim()).filter(Boolean),
      archived: false,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    };
    setNotes((prev) => [n, ...prev]);
    return n;
  };

  //  تحديث ملاحظة
  const update = (
    id: string,
    patch: Partial<Omit<Note, "id" | "createdAt">>
  ) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, ...patch, updatedAt: nowISO() } : n
      )
    );
  };

  //  حذف ملاحظة
  const remove = (id: string) =>
    setNotes((prev) => prev.filter((n) => n.id !== id));

  //  أرشفة / إلغاء الأرشفة
  const toggleArchive = (id: string) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, archived: !n.archived, updatedAt: nowISO() } : n
      )
    );
  };

  //  استخراج كل التاجات بدون تكرار
  const allTags = useMemo(
    () => Array.from(new Set(notes.flatMap((n) => n.tags))).sort(),
    [notes]
  );

  return { notes, create, update, remove, toggleArchive, allTags, setNotes };
}
