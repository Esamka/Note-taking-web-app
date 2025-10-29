import React from "react";
import { Routes, Route } from "react-router-dom";
import AllNotesPage from "@/pages/AllNotes";
import ArchivedNotesPage from "@/pages/ArchivedNotes";
import Login from "@/pages/Login";
import MainLayout from "@/layouts/MainLayout";
import ProtectedRoute from "@/routes/ProtectedRoute";
import { AuthProvider } from "@/context/AuthProvider";
import { NotesProvider } from "@/context/NotesProvider";

export default function App() {
  return (
    <AuthProvider>
      <NotesProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<AllNotesPage />} />
            <Route path="/archived" element={<ArchivedNotesPage />} />
            <Route path="/tag/:tag" element={<div>صفحة التاج</div>} />
          </Route>
        </Routes>
      </NotesProvider>
    </AuthProvider>
  );
}
