/**
 * Author: Ryan
 * Date: 2026-11-28
 * Description: MovieCard is a reusable component that displays a single movie's details.
 * It takes in a movie object, an isAdmin boolean flag, and optional onEdit and onDelete callbacks.
 * It formats the movie title, release year badge, and list of actors into pill tags.
 * If the user is an admin, it renders Edit and Delete buttons to trigger modification actions.
 */

import type { Movie } from "@/lib/movies";

interface MovieCardProps {
  movie: Movie;
  isAdmin?: boolean;
  onEdit?: (movie: Movie) => void;
  onDelete?: (movie: Movie) => void;
}

export default function MovieCard({ movie, isAdmin = false, onEdit, onDelete }: MovieCardProps) {
    return (
        <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4">
        {/* Title and Release Year */}
        <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-bold text-slate-900 leading-snug">
            {movie.title}
            </h3>
            <span className="shrink-0 text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded">
            {movie.release_year}
            </span>
        </div>

        {/* List of Actors */}
        <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            Cast / Actors
            </p>
            <div className="flex flex-wrap gap-1.5">
            {movie.actors && movie.actors.length > 0 ? (
                movie.actors.map((actor, index) => (
                <span
                    key={index}
                    className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium"
                >
                    {actor.trim()}
                </span>
                ))
            ) : (
                <span className="text-xs text-slate-400 italic">No actors listed</span>
            )}
            </div>
        </div>

        {/* Admin Actions (Only visible when logged in as Admin) */}
        {isAdmin && (
            <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button
                type="button"
                onClick={() => onEdit?.(movie)}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded transition"
            >
                Edit
            </button>
            <button
                type="button"
                onClick={() => onDelete?.(movie)}
                className="text-xs font-semibold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded transition"
            >
                Delete
            </button>
            </div>
        )}
        </div>
    )
}