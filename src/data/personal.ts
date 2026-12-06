/**
 * "Off the clock" section at the bottom of the home page.
 * Up to 5 per category, in order (1 = favorite). Covers live in
 * /public/favorites. A category with no items is hidden.
 */

export type Favorite = {
  title: string;
  by?: string;
  cover?: string;
  /** Set for titles written in Hebrew so they render right-to-left. */
  rtl?: boolean;
  /** Spine / placeholder color when there's no cover image. */
  color?: string;
};

export const personalIntro = "The books and records I keep coming back to.";

export const favoriteBooks: Favorite[] = [
  { title: "The Girl with the Dragon Tattoo", by: "Stieg Larsson", cover: "/favorites/dragon-tattoo.jpg", color: "#c9d42b" },
  { title: "The Hitchhiker's Guide to the Galaxy", by: "Douglas Adams", cover: "/favorites/hitchhikers-guide.jpg", color: "#1e3a5f" },
  { title: "לבד בתיאטרון המוות", rtl: true, color: "#7f1d1d" }, // add `by` and a cover in /public/favorites if you like
  { title: "The Hobbit", by: "J.R.R. Tolkien", cover: "/favorites/the-hobbit.jpg", color: "#b45309" },
  { title: "Harry Potter and the Goblet of Fire", by: "J.K. Rowling", cover: "/favorites/goblet-of-fire.jpg", color: "#9a3412" },
];

export const favoriteAlbums: Favorite[] = [
  { title: "Random Access Memories", by: "Daft Punk", cover: "/favorites/ram.jpg" },
  { title: "DeBÍ TiRAR MáS FOToS", by: "Bad Bunny", cover: "/favorites/dtmf.jpg" },
  { title: "Rumours", by: "Fleetwood Mac", cover: "/favorites/rumours.jpg" },
  { title: "Californication", by: "Red Hot Chili Peppers", cover: "/favorites/californication.jpg" },
  { title: "The Best of Sade", by: "Sade", cover: "/favorites/best-of-sade.jpg" },
];

export const favoriteMovies: Favorite[] = [
  // { title: "Movie title", by: "Director", cover: "/favorites/movie.jpg" },
];
