/**
 * Author: Mary Ann Coloma
 * Date: 2026-11-27
 * Description: This module checks movie data before it is sent to Supabase.
 * It takes the raw form fields (title, a comma-separated actors string, and a
 * release year string) as input. It verifies that the title is not empty, that
 * at least one actor is entered, and that the year is a 4-digit whole number in
 * a sensible range. It returns an object of error messages (empty if valid) plus
 * the cleaned values ready to save.
 */

export interface MovieFormFields {
  title: string;
  actors: string; // comma-separated, e.g. "Tom Hanks, Meg Ryan"
  releaseYear: string;
}

export interface MovieFieldErrors {
  title?: string;
  actors?: string;
  releaseYear?: string;
}

export interface MovieToSave {
  title: string;
  actors: string[];
  release_year: number;
}

const EARLIEST_YEAR = 1888; // first motion picture
const LATEST_YEAR = new Date().getFullYear() + 5;

export function checkMovie(fields: MovieFormFields): {
  errors: MovieFieldErrors;
  clean: MovieToSave | null;
} {
  const errors: MovieFieldErrors = {};

  // --- Title ---
  const title = fields.title.trim();
  if (!title) errors.title = "Title is required.";
  else if (title.length > 150)
    errors.title = "Title must be 150 characters or fewer.";

  // --- Actors: split on commas, trim, drop blanks and duplicates ---
  const actors = Array.from(
    new Set(
      fields.actors
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean),
    ),
  );
  if (actors.length === 0)
    errors.actors = "Enter at least one actor (separate with commas).";

  // --- Release year: exactly 4 digits, within range ---
  const yearText = fields.releaseYear.trim();
  const year = Number(yearText);
  if (!yearText) errors.releaseYear = "Release year is required.";
  else if (!/^\d{4}$/.test(yearText))
    errors.releaseYear = "Release year must be a 4-digit number.";
  else if (year < EARLIEST_YEAR || year > LATEST_YEAR)
    errors.releaseYear = `Release year must be between ${EARLIEST_YEAR} and ${LATEST_YEAR}.`;

  const hasErrors = Object.keys(errors).length > 0;
  return {
    errors,
    clean: hasErrors ? null : { title, actors, release_year: year },
  };
}
