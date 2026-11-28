/* ================= FORCE FRESH START ON REFRESH ================= */
// Browsers (Chrome especially) restore the previous scroll position on
// refresh. That means script.js re-runs while the page is already scrolled
// down, so GSAP ScrollTrigger sees sections as "already passed" the moment
// it's created and fires their reveals (incl. the polaroid print) instantly
// instead of waiting for the user to actually scroll there. Disabling
// scroll restoration + forcing an INSTANT scrollTo(0,0) as early as possible
// keeps every load/refresh starting clean from the top.
// NOTE: must be "instant", not the default — html{ scroll-behavior:smooth }
// would otherwise animate this scroll-to-top gradually, so GSAP would still
// measure a non-zero scroll position the moment it sets up its triggers.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo({ top: 0, left: 0, behavior: "instant" });

document.addEventListener("DOMContentLoaded", () => {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  populateContent();
  setupOceanBg();
  // setupDepthOverlay() sengaja tidak dipanggil: teks di situs ini sekarang
  // navy di atas background pink, jadi lapisan penggelap hitam akan membuat
  // section bawah tidak terbaca. Aktifkan lagi kalau background diganti foto.
  setupStarfield();
  setupGate();
  setupPlayer();
  setupTracklist();
  setupPhotoAlbum();
  setupSideB();
  setupNav();
  setupPartyPopper();
  setupReveals();
  setupReplay();
});

/* ================= POPULATE ================= */
function populateContent() {
  document.getElementById("miniTitle").textContent = CONFIG.songTitle;
  document.getElementById("songTitle").textContent = CONFIG.songTitle;
  document.getElementById("timeTotal").textContent = CONFIG.totalDuration;
  document.getElementById("heroArt").querySelector("img").src = CONFIG.coverArt;

  const audio = document.getElementById("audio");
  if (CONFIG.audioSrc) {
    audio.src = CONFIG.audioSrc;
  }

  document.getElementById("birthdayNumber").textContent = CONFIG.birthdayNumber;

  const birthdayPhotoEl = document.getElementById("birthdayPhotoStrip");
  if (birthdayPhotoEl) {
    birthdayPhotoEl.src = CONFIG.birthdayPhoto;
  }

  document.getElementById("letterDate").textContent = CONFIG.letterDate;
  if (CONFIG.orbitDate) document.getElementById("orbitDate").textContent = CONFIG.orbitDate;
  if (CONFIG.heroTag) document.getElementById("heroTag").textContent = CONFIG.heroTag;

  const oceanBg = document.getElementById("oceanBg");
  if (oceanBg && CONFIG.oceanBg) {
    oceanBg.style.backgroundImage = `url("${CONFIG.oceanBg}")`;
  }

  const finalVisual = document.getElementById("finalVisual");
  if (finalVisual && CONFIG.finalVisual) {
    finalVisual.innerHTML = `<img src="${CONFIG.finalVisual}" alt="" />`;
  }
}

/* ================= DEEP OCEAN BACKGROUND ================= */
// The bg layer is sized to the FULL scrollable page height (not just the
// viewport), so as the user scrolls, the browser naturally reveals a lower
// slice of the image — that's what makes it feel like you're sinking
// deeper the further down you go. Re-measured on resize/font-load/content
// changes (e.g. opening a track panel changes page height).
function setupOceanBg() {
  const el = document.getElementById("oceanBg");
  if (!el) return;

  function resize() {
    el.style.height = document.documentElement.scrollHeight + "px";
  }

  resize();
  window.addEventListener("load", resize);
  window.addEventListener("resize", resize);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize);

  if ("ResizeObserver" in window) {
    new ResizeObserver(resize).observe(document.body);
  } else {
    setTimeout(resize, 800);
    setTimeout(resize, 2000);
  }
}

/* ================= DEPTH DARKENING OVERLAY (optional) ================= */
// A fixed dark gradient whose opacity rises with scroll progress, layered
// on top of the ocean image so the mood gets darker/heavier the deeper you
// scroll — even if the uploaded image itself doesn't already fade to black.
// Delete this function + its call + the #depthOverlay div/CSS if you'd
// rather the image alone carry the depth.
function setupDepthOverlay() {
  const overlay = document.getElementById("depthOverlay");
  if (!overlay) return;

  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    overlay.style.opacity = (pct * 0.85).toFixed(3);
  }

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

/* ================= GATE (THUMBPRINT HEART) ================= */
// Not real fingerprint scanning — just a tap/click on the right thumb.
// The left thumb starts "pressed" (solid); tapping the right one presses
// it in too so the two halves complete the heart, then unlocks.
function setupGate() {
  const gate = document.getElementById("gate");
  const album = document.getElementById("album");
  const nav = document.getElementById("nav");
  const thumbRight = document.getElementById("thumbRight");
  const hint = document.getElementById("gateHint");

  let pressed = false;

  function press() {
    if (pressed) return;
    pressed = true;
    thumbRight.classList.add("is-pressed");
    thumbRight.setAttribute("aria-pressed", "true");
    if (hint) hint.textContent = "thumbprint matched.";
    setTimeout(unlock, 700);
  }

  thumbRight.addEventListener("click", press);
  thumbRight.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      press();
    }
  });

  function unlock() {
    gate.classList.add("is-unlocked");
    album.setAttribute("aria-hidden", "false");
    nav.classList.add("is-shown");
    nav.setAttribute("aria-hidden", "false");
    document.getElementById("miniPlayer").classList.add("is-shown");
    setTimeout(() => document.getElementById("player").scrollIntoView({ behavior: "smooth" }), 700);
    revealPlayerSide();

    // Otomatis putar audio saat web di-unlock
    if (window.playAudio) window.playAudio(true);
  }

  // Fade-in khusus untuk .player__side (kiri & kanan), dipanggil manual
  // saat gate terbuka — bukan lewat ScrollTrigger, karena section ini
  // sudah "terlihat" sejak sebelum discroll (lihat catatan di setupReveals()).
  function revealPlayerSide(){
    if (typeof gsap === "undefined") return;
    gsap.fromTo(".player__side",
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", stagger: 0.15, delay: 0.3 }
    );
  }
}

/* ================= NAV & SCROLL ================= */
function setupNav() {
  document.querySelectorAll("[data-nav]").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ================= DUAL PLAYER SYSTEM (HERO + MINI) ================= */
let isPlaying = false;

function setupPlayer() {
  const audio = document.getElementById("audio");
  const playBtn = document.getElementById("playBtn");
  const miniPlayBtn = document.getElementById("miniPlayBtn");
  const heroVinyl = document.getElementById("heroVinyl");
  const miniVinyl = document.getElementById("miniVinyl");
  const miniEq = document.getElementById("miniEq");
  const progressFill = document.getElementById("progressFill");
  const progressBar = document.getElementById("progressBar");
  const timeCurrent = document.getElementById("timeCurrent");
  const repeatBtn = document.getElementById("repeatBtn");
  const heartBtn = document.getElementById("heartBtn");

  if (repeatBtn) repeatBtn.classList.add("is-active");

  // Fungsi Play / Pause Terpusat
  function togglePlay(forcePlay) {
    const shouldPlay = forcePlay !== undefined ? forcePlay : !isPlaying;

    if (shouldPlay) {
      audio.play().then(() => {
        setPlayingUI(true);
      }).catch(err => {
        console.warn("Autoplay blocked or audio load error:", err);
      });
    } else {
      audio.pause();
      setPlayingUI(false);
    }
  }

  // Mengubah tampilan UI di kedua player sekaligus
  function setPlayingUI(playing) {
    isPlaying = playing;

    // Toggle ikon play/pause di Hero & Mini Player
    document.querySelectorAll(".icon-play").forEach(el => el.style.display = playing ? "none" : "block");
    document.querySelectorAll(".icon-pause").forEach(el => el.style.display = playing ? "block" : "none");

    // Animasi Piringan Hitam & Equalizer
    if (heroVinyl) heroVinyl.classList.toggle("is-spinning", playing);
    if (miniVinyl) miniVinyl.classList.toggle("is-spinning", playing);
    if (miniEq) miniEq.classList.toggle("is-active", playing);
  }

  // Event Listener tombol Play di Hero & Mini Player
  [playBtn, miniPlayBtn].forEach(btn => {
    if (btn) btn.addEventListener("click", () => togglePlay());
  });

  // Controls samping
  document.getElementById("prevBtn").addEventListener("click", restart);
  document.getElementById("nextBtn").addEventListener("click", restart);
  if (repeatBtn) repeatBtn.addEventListener("click", () => repeatBtn.classList.toggle("is-active"));
  if (heartBtn) heartBtn.addEventListener("click", () => heartBtn.classList.toggle("is-active"));

  // Progress bar click
  progressBar.addEventListener("click", (e) => {
    const rect = progressBar.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    if (audio.duration) {
      audio.currentTime = pct * audio.duration;
    }
  });

  // Update progress bar saat lagu jalan
  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      const pct = audio.currentTime / audio.duration;
      progressFill.style.width = (pct * 100) + "%";
      timeCurrent.textContent = formatTime(audio.currentTime);
    }
  });

  // Loop otomatis saat lagu habis
  audio.addEventListener("ended", () => {
    audio.currentTime = 0;
    audio.play();
  });

  window.playAudio = (force) => togglePlay(force);

  function restart() {
    audio.currentTime = 0;
  }

  function formatTime(s) {
    s = Math.floor(s || 0);
    return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
  }
}

/* ================= TRACKLIST ================= */
function setupTracklist() {
  const container = document.getElementById("tracklist");
  container.innerHTML = CONFIG.tracks.map((t, i) => `
    <div class="track-item" data-index="${i}">
      <div class="track-item__row">
        <span class="track-item__no">${t.no}</span>
        <div class="track-item__titles">
          <p class="track-item__title">${t.title}</p>
          <p class="track-item__sub">LANY / ${t.album}</p>
        </div>
        <span class="track-item__dur">${t.duration}</span>
        <div class="track-item__play">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </div>
      <div class="track-item__panel">
        <div class="track-item__panel-inner">
          <div class="track-item__photo"><img src="${t.photo}" alt="${t.title}"/></div>
          <p class="track-item__quote">&ldquo;${t.why}&rdquo;</p>
        </div>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".track-item").forEach(item => {
    item.addEventListener("click", (e) => {
      if (e.target.closest(".track-item__panel")) return;
      const wasOpen = item.classList.contains("is-open");
      container.querySelectorAll(".track-item").forEach(i => i.classList.remove("is-open"));
      if (!wasOpen) item.classList.add("is-open");
    });
  });
}

/* ================= PHOTO COLLAGE ================= */
function setupPhotoAlbum() {
  const container = document.getElementById("photoCollage");
  container.innerHTML = CONFIG.photos.map(p => `
    <div class="collage-item collage-item--${p.size}" style="transform: rotate(${p.rotate}deg);">
      <img src="${p.src}" alt="${p.caption}" loading="lazy"/>
      <span>${p.caption}</span>
    </div>
  `).join("");

  // Tap a photo to open its full caption in a modal (the inline <span>
  // caption overflows the polaroid strip on mobile, see CSS).
  const modal = document.getElementById("photoModal");
  const modalImg = document.getElementById("photoModalImg");
  const modalCaption = document.getElementById("photoModalCaption");
  const modalClose = document.getElementById("photoModalClose");

  const openPhotoModal = (photo) => {
    modalImg.src = photo.src;
    modalImg.alt = photo.caption;
    modalCaption.textContent = photo.caption;
    modal.classList.add("is-open");
  };

  const closePhotoModal = () => {
    modal.classList.remove("is-open");
  };

  container.querySelectorAll(".collage-item").forEach((item, i) => {
    item.addEventListener("click", () => openPhotoModal(CONFIG.photos[i]));
  });

  modalClose.addEventListener("click", closePhotoModal);
  modal.querySelectorAll("[data-photo-modal-close]").forEach(el => {
    el.addEventListener("click", closePhotoModal);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePhotoModal();
  });
}

/* ================= SIDE B ================= */
function setupSideB() {
  const list = document.getElementById("sidebList");
  list.innerHTML = CONFIG.sideB.map((item, i) => `
    <div class="sideb-item">
      <div class="sideb-item__left">
        <span class="sideb-item__no">${(i + 1).toString().padStart(2, "0")}</span>
        <span class="sideb-item__text">${item}</span>
      </div>
      <svg class="sideb-item__icon" viewBox="0 0 24 24"><path d="M7 7h8v3l4-4-4-4v3H5v6h2zm10 10H9v-3l-4 4 4 4v-3h12v-6h-2z"/></svg>
    </div>
  `).join("");
}

/* ================= REPLAY ================= */
function setupReplay() {
  document.getElementById("replayBtn").addEventListener("click", () => {
    document.getElementById("player").scrollIntoView({ behavior: "smooth" });
  });
}

/* ================= SCROLL REVEALS ================= */
function setupReveals() {
  if (typeof gsap === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.create({
    trigger: ".birthday-section",
    start: "top 70%",
    onEnter: () => {
      const container = document.querySelector(".birthday__printer-container");
      if (container) container.classList.add("is-printed");
    }
  });

  // Party popper burst when the age/orbit section comes into view. once:true
  // so it only fires the first time you scroll into it, not every time.
  ScrollTrigger.create({
    trigger: ".orbit-section",
    start: "top 65%",
    once: true,
    onEnter: () => { if (window.triggerPartyPopper) window.triggerPartyPopper(); }
  });

  // Tambahkan class .sideb__side, dll. ke dalam array ini
  const fadeTargets = [
    ".letter-card",
    ".birthday__text",
    ".orbit__number",
    ".orbit__text",
    ".tracks__side",
    ".lyrics__quote",
    ".section-heading",
    ".lyrics__title",
    ".sideb__side"            // Membawa .sideb__subtitle di dalamnya — jangan didaftar dobel
  ];
  // NOTE: .player__side sengaja TIDAK didaftar di sini. Section player ada
  // paling atas halaman (di belakang gate), jadi ScrollTrigger bakal ngira
  // udah "kescroll" duluan dan mainin fade-nya diam-diam saat gate masih
  // nutup layar — hasilnya kamu ga akan pernah lihat animasinya. Fade-nya
  // dipicu manual pas gate ke-unlock, lihat playerRevealTimeline() +
  // pemanggilannya di setupGate().

  // Jalankan animasi untuk semua target
  fadeTargets.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%"
          }
        }
      );
    });
  });

  gsap.utils.toArray(".track-item").forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, x: -18 }, {
      opacity: 1, x: 0, duration: .55, delay: i * 0.05, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 92%" }
    });
  });

  gsap.utils.toArray(".collage-item").forEach((el, i) => {
    const rot = el.style.transform;
    gsap.fromTo(el, { opacity: 0, y: 36, scale: .93 }, {
      opacity: 1, y: 0, scale: 1, duration: .75, delay: i * 0.05, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 92%" },
      onComplete: () => { el.style.transform = rot; }
    });
  });

  gsap.utils.toArray(".sideb-item").forEach(el => {
    ScrollTrigger.create({ trigger: el, start: "top 92%", onEnter: () => el.classList.add("is-visible") });
  });

  gsap.utils.toArray("#finalLines p").forEach((el, i) => {
    ScrollTrigger.create({
      trigger: el, start: "top 92%",
      onEnter: () => setTimeout(() => el.classList.add("is-visible"), i * 220)
    });
  });

  gsap.fromTo(".final__visual", { scale: .8, opacity: 0 }, {
    scale: 1, opacity: 1, duration: 1.1, ease: "power2.out",
    scrollTrigger: { trigger: ".final-section", start: "top 70%" }
  });
  gsap.fromTo(".final__love", { opacity: 0, y: 18 }, {
    opacity: 1, y: 0, duration: .9, ease: "power2.out",
    scrollTrigger: { trigger: ".final__love", start: "top 85%" }
  });
}

// Animasi khusus: Side A meluncur dari Kiri
gsap.fromTo(".player__side--left, .sideb__side--left",
  { opacity: 0, x: -50 },
  {
    opacity: 1,
    x: 0,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: { trigger: ".player__side--left", start: "top 85%" }
  }
);

// Animasi khusus: Side B meluncur dari Kanan
gsap.fromTo(".player__side--right, .sideb__side--right",
  { opacity: 0, x: 50 },
  {
    opacity: 1,
    x: 0,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: { trigger: ".player__side--right", start: "top 85%" }
  }
);
/* ================= PARTY POPPER (age/orbit section) ================= */
// Self-contained confetti burst — no external library. Creates its own
// fixed full-viewport canvas layered above the content, fires two bursts
// from the bottom corners (like real party poppers) shooting up and
// inward toward the center, then clears itself once particles settle.
function setupPartyPopper() {
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canvas = document.createElement("canvas");
  canvas.id = "confettiCanvas";
  Object.assign(canvas.style, {
    position: "fixed", inset: "0", zIndex: "150", pointerEvents: "none"
  });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const colors = ["#F3A6C1", "#8EB8D8", "#C8DCE8", "#F5F3EE", "#FFD166"];
  let particles = [];
  let animating = false;

  function spawnBurst(originXRatio, originYRatio, angleDeg, spreadDeg, count) {
    const originX = canvas.width * originXRatio;
    const originY = canvas.height * originYRatio;
    for (let i = 0; i < count; i++) {
      const angle = (angleDeg + (Math.random() - 0.5) * spreadDeg) * Math.PI / 180;
      const speed = Math.random() * 9 + 6;
      particles.push({
        x: originX, y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 14,
        life: 1,
        decay: Math.random() * 0.004 + 0.006,
        shape: Math.random() < 0.5 ? "rect" : "circle"
      });
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.vy += 0.16; // gravity
      p.vx *= 0.99; // slight air drag
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.life -= p.decay;
    });
    particles = particles.filter(p => p.life > 0 && p.y < canvas.height + 40);

    particles.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      if (p.shape === "rect") {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    if (particles.length > 0) {
      requestAnimationFrame(loop);
    } else {
      animating = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // Exposed globally so ScrollTrigger (or anything else, e.g. a replay
  // button) can fire it: window.triggerPartyPopper()
  window.triggerPartyPopper = () => {
    if (reduceMotion) return;
    // left popper: shoots up + rightward; right popper: up + leftward
    spawnBurst(0.06, 0.65, -60, 45, 90);
    spawnBurst(0.94, 0.65, -120, 45, 90);
    if (!animating) { animating = true; requestAnimationFrame(loop); }
  };
}

/* ================= STARFIELD ================= */
function setupStarfield() {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [];
  let shootingStars = [];
  let spawnTimer = null;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = document.documentElement.scrollHeight;
    const count = Math.floor((canvas.width * canvas.height) / 10000);
    stars = Array.from({ length: Math.min(count, 320) }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 1.1 + .2, a: Math.random(), speed: Math.random() * 0.014 + 0.003
    }));
  }

  // ---- shooting stars: quick diagonal streaks that fade out ----
  // Uses the same full-page canvas coordinate space as the twinkling stars
  // above (not the viewport), so it lines up with the existing starfield.
  function spawnShootingStar() {
    if (canvas.width === 0 || canvas.height === 0) return;
    shootingStars.push({
      x: Math.random() * canvas.width * 0.7 + canvas.width * 0.15,
      y: Math.random() * canvas.height * 0.7,
      len: Math.random() * 90 + 90,
      speed: Math.random() * 9 + 11,
      angle: Math.PI / 4 + (Math.random() * 0.2 - 0.1), // ~45deg down-right
      life: 1
    });
  }
  function scheduleShootingStar() {
    if (reduceMotion) return;
    const delay = Math.random() * 1500 + 750; // every ~3-7.5s
    spawnTimer = setTimeout(() => {
      spawnShootingStar();
      scheduleShootingStar();
    }, delay);
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // twinkling stars — wider opacity/size swing so it actually reads as a twinkle
    stars.forEach(s => {
      s.a += s.speed;
      const twinkle = (Math.sin(s.a) + 1) / 2;
      const glow = 0.08 + twinkle * 0.85;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * (0.7 + twinkle * 0.8), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(210,228,240,${glow.toFixed(3)})`;
      ctx.fill();
    });

    // shooting stars — streak + fading tail
    shootingStars = shootingStars.filter(st => st.life > 0);
    shootingStars.forEach(st => {
      st.x += Math.cos(st.angle) * st.speed;
      st.y += Math.sin(st.angle) * st.speed;
      st.life -= 0.018;

      const tailX = st.x - Math.cos(st.angle) * st.len;
      const tailY = st.y - Math.sin(st.angle) * st.len;
      const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255,255,255,${(0.95 * st.life).toFixed(3)})`);
      grad.addColorStop(1, "rgba(255,255,255,0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(st.x, st.y, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${st.life.toFixed(3)})`;
      ctx.fill();

      if (st.y > canvas.height + 100 || st.x > canvas.width + 100) {
        st.life = 0;
      }
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
  scheduleShootingStar();
}