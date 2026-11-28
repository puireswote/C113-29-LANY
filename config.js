/* ============================================================
   CONFIG — everything personal lives here.
   Replace the values below with the real content. Nothing else
   in script.js or index.html needs to change.
   ============================================================ */

const CONFIG = {

  // ---- background ----
  // One tall image that spans the WHOLE page (not just one screen).
  // Design it going from bright/shallow at the top to dark/deep ocean at
  // the bottom. See README for recommended size.
  oceanBg: "assets/ocean-bg.jpg",

  // Optional: path to your own drowning-girl vector/illustration for the
  // final section. Leave empty ("") to use the built-in inline SVG figure.
  finalVisual: "",

  // ---- birthday basics ----
  birthdayNumber: 25,
  orbitDate: "29.11.2001 — ∞",     // shown under "the world is better with you in it."
  letterDate: "08 / 28 — 3:14 AM",

  // ---- player ----
  heroTag: "BLUE HOUR",
  songTitle: "XXL",
  artist: "LANY",
  audioSrc: "LANY - XXL.mp3",                    // paste a real / licensed, publicly playable audio URL here
  totalDuration: "03:06",

  // ---- images ----
  coverArt: "assets/cover-art.png",
  birthdayPhoto: "assets/2x6.png",

  // ---- tracklist (05) ----
  tracks: [
    {
      no: "01", title: "Nobody else", album: "MAMA'S BOY", duration: "03:17", photo: "assets/album-1.jpg",
      why: "There’s a quiet kind of magic in knowing there’s nobody else I’d rather be beside"
    },
    {
      no: "02", title: "Out of my league", album: "A BEAUTIFUL BLUR", duration: "03:26", photo: "assets/album-2.jpg",
      why: "Loving you feels like reaching for the stars and still wanting to try"
    },
    {
      no: "03", title: "Anything 4 u", album: "MAMA'S BOY", duration: "03:14", photo: "assets/album-3.jpg",
      why: "I’d still drop everything just to be there for you"
    },
    {
      no: "04", title: "ILYSB", album: "LANY", duration: "03:31", photo: "assets/album-4.jpg",
      why: "Some feelings don’t need loud words just being next to you says it all"
    },
    {
      no: "05", title: "You!", album: "MAMA'S BOY", duration: "04:34", photo: "assets/album-5.jpg",
      why: "Every quiet moment feels complete when I’m with you"
    }
  ],

  // ---- camera roll (06) ----
  photos: [
    { src: "assets/photo-placeholder-2.png", caption: "", size: "sm", rotate: -4 },
    { src: "assets/photo-placeholder-3.png", caption: "", size: "lg", rotate: 3 },
    { src: "assets/photo-placeholder-4.png", caption: "", size: "md", rotate: -2 },
    { src: "assets/photo-placeholder-5.png", caption: "", size: "sm", rotate: 5 },
    { src: "assets/photo-placeholder-6.png", caption: "", size: "md", rotate: -6 },
    { src: "assets/photo-placeholder-1.png", caption: "", size: "lg", rotate: 2 }
  ],

  // ---- side B (08) ----
  sideB: [
    "You always make me smile",
    "You understand me like no one else",
    "Being with you feels like home",
    "You support me even on my worst days",
    "the little things you don't realize I notice",
    "Every moment with you feels special"
  ]
};
