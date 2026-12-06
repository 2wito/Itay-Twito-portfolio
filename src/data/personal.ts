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
  /** Albums: 30-second Apple Music preview of the best-known track, played on click. */
  preview?: string;
  previewTitle?: string;
  /** Albums: Spotify album link (fallback when the preview can't play). */
  spotify?: string;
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
  {
    title: "Random Access Memories",
    by: "Daft Punk",
    cover: "/favorites/ram.jpg",
    previewTitle: "Get Lucky",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/57/a5/85/57a585aa-f1bc-7619-881b-f8a04a5541d5/mzaf_6906185026678279401.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/album/4m2880jivSbbyEGAKfITCa",
  },
  {
    title: "DeBÍ TiRAR MáS FOToS",
    by: "Bad Bunny",
    cover: "/favorites/dtmf.jpg",
    previewTitle: "DtMF",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d9/ea/9c/d9ea9c1c-4b31-c448-0882-f9bae822e1fd/mzaf_3206041669449949150.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/album/5K79FLRUCSysQnVESLcTdb",
  },
  {
    title: "Rumours",
    by: "Fleetwood Mac",
    cover: "/favorites/rumours.jpg",
    previewTitle: "Dreams",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d4/37/e7/d437e72a-c41b-332c-f196-bee295a9d673/mzaf_11574904347171701919.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/album/1bt6q2SruMsBtcerNVtpZB",
  },
  {
    title: "Californication",
    by: "Red Hot Chili Peppers",
    cover: "/favorites/californication.jpg",
    previewTitle: "Californication",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c7/08/cc/c708ccb1-11b7-843e-8625-a8746b0ec570/mzaf_4563159194272380674.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/album/0fLhefnjlIV3pGNF9Wo8CD",
  },
  {
    title: "The Best of Sade",
    by: "Sade",
    cover: "/favorites/best-of-sade.jpg",
    previewTitle: "Smooth Operator",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c6/db/56/c6db5666-4464-a6e5-d6e8-8d481b926e70/mzaf_17727462257578713488.plus.aac.p.m4a",
    spotify: "https://open.spotify.com/album/3uSWaQxJAdm5MWKQkQJNoK",
  },
];

export const favoriteMovies: Favorite[] = [
  { title: "Interstellar", by: "Christopher Nolan, 2014", cover: "/favorites/interstellar.jpg" },
  { title: "The Lord of the Rings: The Fellowship of the Ring", by: "Peter Jackson, 2001", cover: "/favorites/fellowship.jpg" },
  { title: "Pirates of the Caribbean: The Curse of the Black Pearl", by: "Gore Verbinski, 2003", cover: "/favorites/pirates.png" },
  { title: "The Matrix", by: "The Wachowskis, 1999", cover: "/favorites/matrix.png" },
  { title: "Kill Bill: Volume 1", by: "Quentin Tarantino, 2003", cover: "/favorites/kill-bill.png" },
];
