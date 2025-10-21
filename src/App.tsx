import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useNotes } from "@/hooks/useNotes";
import Sidebar from "@/components/layout/Sidebar";
import AllNotesPage from "@/pages/AllNotes";
import ArchivedNotesPage from "@/pages/ArchivedNotes";

export default function App() {
  const { notes, create, update, remove, toggleArchive, allTags } = useNotes();
  const navigate = useNavigate();

  return (
    <div className="flex h-screen">
      <Sidebar
        tags={allTags}
        selectedTag={null}
        onSelectTag={() => {}}
        onNavigate={(to) => navigate(to)}
      />
      <main className="flex-1 p-6 overflow-y-auto">
        <Routes>
          <Route
            path="/"
            element={
              <AllNotesPage
                notes={notes}
                create={create}
                update={update}
                remove={remove}
                toggleArchive={toggleArchive}
                allTags={allTags}
              />
            }
          />
          <Route
            path="/archived"
            element={
              <ArchivedNotesPage
                notes={notes}
                toggleArchive={toggleArchive}
                remove={remove}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}
