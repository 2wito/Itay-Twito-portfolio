/**
 * "Off the clock" section at the bottom of the home page.
 * List up to 5 per category, in order (1 = favorite).
 * A category with no items is hidden; if all three are empty the whole
 * section is hidden.
 */

export type Favorite = { title: string; by?: string };

export const personalIntro =
  "A few things that shaped how I think, outside of code.";

export const favoriteBooks: Favorite[] = [
  // { title: "Book title", by: "Author" },
];

export const favoriteAlbums: Favorite[] = [
  // { title: "Album title", by: "Artist" },
];

export const favoriteMovies: Favorite[] = [
  // { title: "Movie title", by: "Director or year" },
];
