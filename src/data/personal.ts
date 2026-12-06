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

export const personalIntro = "The books, records and films I keep coming back to.";

export const favoriteBooks: Favorite[] = [
  { title: "The Girl with the Dragon Tattoo", by: "Stieg Larsson", cover: "/favorites/dragon-tattoo.jpg", color: "#c9d42b" },
  { title: "The Hitchhiker's Guide to the Galaxy", by: "Douglas Adams", cover: "/favorites/hitchhikers-guide.jpg", color: "#1e3a5f" },
  { title: "I Am Pilgrim", by: "Terry Hayes", cover: "/favorites/i-am-pilgrim.jpg", color: "#0e7490" },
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
  { title: "Interstellar", by: "Christopher Nolan, 2014", cover: "/favorites/interstellar.jpg" },
  { title: "The Lord of the Rings: The Fellowship of the Ring", by: "Peter Jackson, 2001", cover: "/favorites/fellowship.jpg" },
  { title: "Pirates of the Caribbean: The Curse of the Black Pearl", by: "Gore Verbinski, 2003", cover: "/favorites/pirates.png" },
  { title: "The Matrix", by: "The Wachowskis, 1999", cover: "/favorites/matrix.png" },
  { title: "Kill Bill: Volume 1", by: "Quentin Tarantino, 2003", cover: "/favorites/kill-bill.png" },
];
