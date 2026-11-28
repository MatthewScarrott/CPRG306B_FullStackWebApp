"use client";
/**
 * Author: Ryan
 * Date: 2026-11-28
 * Description: Home page for the IMR Movie Portal catalog.
 * It fetches the movie list from the database using getMovies on load.
 * It stores the movies in state and renders them in a responsive grid.
 * It displays each movie's title, actors list, and release year via the MovieCard component.
 */

import { useEffect, useState } from "react";
import MovieCard from "@/components/MovieCard";
import { getMovies, type Movie } from "@/lib/movies";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    getMovies().then(setMovies);
  }, []);

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Movie Catalog</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </main>
  );
}