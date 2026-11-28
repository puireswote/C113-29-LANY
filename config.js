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
  birthdayNumber: 24,
  orbitDate: "12.08.2000 — ∞",     // shown under "the world is better with you in it."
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
      no: "01", title: "ILYSB", album: "LANY", duration: "03:38", photo: "assets/album-1.jpg",
      why: "this one's just... obvious. it's been our song since before we called it that."
    },
    {
      no: "02", title: "you!", album: "MAMA'S BOY", duration: "03:35", photo: "assets/album-2.jpg",
      why: "the kind of bright that feels like you walking into every room."
    },
    {
      no: "03", title: "Malibu Nights", album: "MALIBU NIGHTS", duration: "04:46", photo: "assets/album-3.jpg",
      why: "the slow one. the one for late nights when neither of us wants to say goodnight yet."
    },
    {
      no: "04", title: "last forever", album: "SOFT", duration: "03:43", photo: "assets/album-4.jpg",
      why: "wishful thinking hoping we'd last forever, while everything falls apart."
    },
    {
      no: "05", title: "dna", album: "GG BB XX", duration: "02:57", photo: "assets/album-5.jpg",
      why: "this is the one that sounds like wherever we end up next. I'm not worried, as long as it's with you."
    }
  ],

  // ---- camera roll (06) ----
  photos: [
    { src: "assets/photo-placeholder-2.png", caption: "you look so good when you're smiling.", size: "sm", rotate: -4 },
    { src: "assets/photo-placeholder-3.png", caption: "I just want to see you happy, that's all I ever wanted.", size: "lg", rotate: 3 },
    { src: "assets/photo-placeholder-4.png", caption: "saved this one because you looked happy.", size: "md", rotate: -2 },
    { src: "assets/photo-placeholder-5.png", caption: "my heart won't let me delete these from my camera roll.", size: "sm", rotate: 5 },
    { src: "assets/photo-placeholder-6.png", caption: "it's 3 AM and I'm thinking about you.", size: "md", rotate: -6 },
    { src: "assets/photo-placeholder-1.png", caption: "never thought I’d love somebody like I love you.", size: "lg", rotate: 2 }
  ],

  // ---- side B (08) ----
  sideB: [
    "your voice",
    "the way you get excited about things",
    "your stupid jokes",
    "how you make me feel chosen",
    "the little things you don't realize I notice",
    "you."
  ]
};
