/**
 * Author: Matthew
 * Date: 2026-11-27
 * Description: This file contains the helper functions that talk to the
 * "movies" table and to Supabase Auth, so UI components never write database
 * queries themselves. The movie functions take in a movie object (title, actors
 * array, release year) or a movie id, send the request to Supabase, and return
 * the resulting data or throw the database error. The auth functions take in an
 * email and password, sign the admin in or out, and report whether a session
 * exists. Components such as the movie list, the forms, and the navbar call
 * these helpers and display the results or error messages to the user.
 */

import { supabase } from "./subabase";

// ---------- Types ----------

// Shape of a movie row as stored in the database
export interface Movie {
  id: number;
  title: string;
  actors: string[];
  release_year: number;
}

// Shape of the data needed to create or update a movie (no id)
export type MovieInput = Omit<Movie, "id">;

// ---------- Movie CRUD helpers ----------

// Fetch all movies, newest release year first
export async function getMovies(): Promise<Movie[]> {
  const { data, error } = await supabase
    .from("movies")
    .select("*")
    .order("release_year", { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

// Add a new movie and return the created row
export async function addMovie(movie: MovieInput): Promise<Movie> {
  const { data, error } = await supabase
    .from("movies")
    .insert(movie)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// Update an existing movie by id and return the updated row
export async function updateMovie(id: number, movie: MovieInput): Promise<Movie> {
  const { data, error } = await supabase
    .from("movies")
    .update(movie)
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// Delete a movie by id
export async function deleteMovie(id: number): Promise<void> {
  const { error } = await supabase.from("movies").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

// ---------- Admin authentication helpers ----------

// Sign in the admin with email and password
export async function signInAdmin(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw new Error(error.message);
  return data.session;
}

// Sign out the current admin
export async function signOutAdmin(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

// Get the current session (null if logged out)
export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}