"use client";
/**
 * Author: Ryan
 * Date: 2026-11-28
 * Description: Home page for the IMR Movie Portal catalog.
 * It manages the catalog state, listens to admin mode changes, and handles movie CRUD operations.
 * It connects to Supabase via lib/movies and connects modal dialogs for adding, editing, and deleting.
 * It outputs the interactive movie catalog with real-time feedback toast notifications.
 */

import { useEffect, useState } from "react";
import MovieCard from "@/components/MovieCard";
import MovieFormModal from "@/components/MovieFormModal";
import DeleteMovieDialog from "@/components/DeleteMovieDialog";
import FeedbackToast, { type FeedbackMessage } from "@/components/FeedbackToast";
import { getMovies, addMovie, updateMovie, deleteMovie, type Movie, getSession } from "@/lib/movies";
import type { MovieToSave } from "@/lib/checkMovie";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [deletingMovie, setDeletingMovie] = useState<Movie | null>(null);
  const [toast, setToast] = useState<FeedbackMessage | null>(null);

  useEffect(() => {
    // 1. Fetch movies on load
    getMovies()
      .then(setMovies)
      .catch((err) => console.error("Database connection error:", err));

    // 2. Check real Supabase session
    const checkAuth = async () => {
      const session = await getSession();
      setIsAdmin(!!session);
    };
    checkAuth();

    window.addEventListener("admin-change", checkAuth);
    return () => window.removeEventListener("admin-change", checkAuth);
  }, []);

  // Save (Add or Edit)
  async function handleSaveMovie(cleanData: MovieToSave) {
    try {
      if (editingMovie) {
        const updated = await updateMovie(editingMovie.id, cleanData);
        setMovies(movies.map((m) => (m.id === updated.id ? updated : m)));
        setToast({ text: "Movie updated successfully!", type: "success" });
        setEditingMovie(null);
      } else {
        const created = await addMovie(cleanData);
        setMovies([created, ...movies]);
        setToast({ text: "Movie added successfully!", type: "success" });
        setIsAddOpen(false);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to save movie.";
      setToast({ text: msg, type: "error" });
    }
  }

  // Delete
  async function handleConfirmDelete() {
    if (!deletingMovie) return;
    try {
      await deleteMovie(deletingMovie.id);
      setMovies(movies.filter((m) => m.id !== deletingMovie.id));
      setToast({ text: "Movie deleted successfully!", type: "success" });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to delete movie.";
      setToast({ text: msg, type: "error" });
    } finally {
      setDeletingMovie(null);
    }
  }

  return (
    <main className="max-w-5xl mx-auto p-6">
      {/* Title bar with Add Movie button when Admin */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Movie Catalog</h2>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded transition shadow-sm"
          >
            + Add Movie
          </button>
        )}
      </div>

      {/* Movie Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            isAdmin={isAdmin}
            onEdit={(m) => setEditingMovie(m)}
            onDelete={(m) => setDeletingMovie(m)}
          />
        ))}
      </div>

      {/* Mary Ann's Add / Edit Form Modal */}
      {(isAddOpen || editingMovie) && (
        <MovieFormModal
          movie={editingMovie}
          onSave={handleSaveMovie}
          onClose={() => {
            setIsAddOpen(false);
            setEditingMovie(null);
          }}
        />
      )}

      {/* Mary Ann's Delete Confirmation Popup */}
      {deletingMovie && (
        <DeleteMovieDialog
          message={`Are you sure you want to delete "${deletingMovie.title}"?`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingMovie(null)}
        />
      )}

      {/* Mary Ann's Toast Feedback Banner */}
      <FeedbackToast message={toast} onDismiss={() => setToast(null)} />
    </main>
  );
}