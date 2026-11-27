"use client";
/**
 * Author: Mary Ann Coloma
 * Date: 2026-11-27
 * Description: MovieFormModal is a popup used to add a new movie or edit an
 * existing one. It receives an optional movie (edit mode when present), plus
 * onSave and onClose callbacks. On submit it checks the title, actors, and
 * release year, showing an error under each invalid field, and only calls onSave
 * with clean data when everything is valid. It displays the form fields, inline
 * error messages, and a saving state on the submit button.
 */

import { useEffect, useState } from "react";
import type { Movie } from "@/lib/movies";
import {
  checkMovie,
  type MovieFieldErrors,
  type MovieToSave,
} from "@/lib/checkMovie";

interface MovieFormModalProps {
  movie?: Movie | null; // null/undefined = add mode
  onSave: (clean: MovieToSave) => Promise<void>;
  onClose: () => void;
}

export default function MovieFormModal({
  movie,
  onSave,
  onClose,
}: MovieFormModalProps) {
  const [title, setTitle] = useState("");
  const [actors, setActors] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [errors, setErrors] = useState<MovieFieldErrors>({});
  const [saving, setSaving] = useState(false);

  // --- Pre-fill the fields when editing ---
  useEffect(() => {
    setTitle(movie?.title ?? "");
    setActors(movie ? movie.actors.join(", ") : "");
    setReleaseYear(movie ? String(movie.release_year) : "");
    setErrors({});
  }, [movie]);

  // --- Check the fields, then save ---
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { errors: found, clean } = checkMovie({ title, actors, releaseYear });
    setErrors(found);
    if (!clean) return;

    setSaving(true);
    await onSave(clean);
    setSaving(false);
  }

  const inputClass = "w-full rounded border border-gray-300 px-3 py-2";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-md space-y-4 rounded-lg bg-white p-6 text-gray-900 shadow-xl"
      >
        <h2 className="text-xl font-bold">
          {movie ? "Edit Movie" : "Add Movie"}
        </h2>

        <div>
          <label htmlFor="title" className="mb-1 block text-sm font-medium">
            Title
          </label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputClass}
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
          )}
        </div>

        <div>
          <label htmlFor="actors" className="mb-1 block text-sm font-medium">
            Actors (comma-separated)
          </label>
          <input
            id="actors"
            value={actors}
            onChange={(e) => setActors(e.target.value)}
            placeholder="Tom Hanks, Meg Ryan"
            className={inputClass}
          />
          {errors.actors && (
            <p className="mt-1 text-sm text-red-600">{errors.actors}</p>
          )}
        </div>

        <div>
          <label htmlFor="year" className="mb-1 block text-sm font-medium">
            Release Year
          </label>
          <input
            id="year"
            value={releaseYear}
            onChange={(e) => setReleaseYear(e.target.value)}
            inputMode="numeric"
            maxLength={4}
            placeholder="1998"
            className={inputClass}
          />
          {errors.releaseYear && (
            <p className="mt-1 text-sm text-red-600">{errors.releaseYear}</p>
          )}
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded border px-4 py-2"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
          >
            {saving ? "Saving..." : movie ? "Save Changes" : "Add Movie"}
          </button>
        </div>
      </form>
    </div>
  );
}
