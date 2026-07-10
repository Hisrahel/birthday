/* ============================================================
   ✦ CUSTOMIZE ME ✦
   Everything you're likely to want to change lives right here.
   ============================================================ */

// Her name — shown as the animated handwritten signature in the hero.
const HER_NAME = "Ifemi";

// Emoji hearts mixed into the falling petal animation.
const EMOJIS = [
  "💝",
  "💘",
  "💖",
  "💗",
  "💓",
  "💕",
  "💞",
  "🥰",
  "💛",
  "🩷",
  "😍",
  "🥰",
  "❤️‍🔥",
  "❤️‍🩹",
  "🎈",
  "🎈",
  "🎈",
];

// The six "petal" reason cards.
const REASONS = [
  {
    heading: "Your laugh",
    copy: "It's the realest sound I know - the kind that makes a room feel lived-in and warm.",
  },
  {
    heading: "How you show up",
    copy: "On good days and hard ones, you're just... there. Steady, in a way I never take for granted.",
  },
  {
    heading: "Your mind",
    copy: "The way you see things nobody else notices. You make the world feel bigger, sharper, kinder.",
  },
  {
    heading: "The small things",
    copy: "The way you remember what I forget about myself.",
  },
  {
    heading: "Your softness",
    copy: "Under everything, a gentleness you don't perform - you just are. It's rare. I see it.",
  },
  {
    heading: "Us",
    copy: "Not who we were, not who we'll be - just this, right now, and how easy it is to love you in it.",
  },
];

/* ============================================================
   HOW TO ADD YOUR OWN PHOTOS & VIDEOS
   ------------------------------------------------------------
   Create an /image folder next to this file.
   - "Just You" gallery: drop in 001.jpeg .. 006.jpeg
   - "Us" gallery: drop in us1.mp4 .. us4.mp4 (four short video
     clips — each shows a play badge and opens with sound in the
     lightbox)
   Keep the same filenames, or edit the src="" attributes in
   index.html to match your own. Until a real file is added, a
   soft heart placeholder shows automatically — and the browser
   console (F12 → Console) will log exactly which file failed to
   load, so you can spot a typo or wrong extension immediately.

   BACKGROUND PHOTO
   Drop a wide, high-res image named background.jpeg next to this
   file to cover the whole page. Edit the url('background.jpeg')
   in the .bg-photo element (top of index.html) if you'd rather
   use a different filename or extension.

   BALLOON WISHES
   The little messages hidden inside each pop-able balloon live in
   the BALLOON_MESSAGES array below — edit them to whatever you like.

   SCRATCH CARD MESSAGE
   That's just the text inside #scratchMessage in index.html — edit
   it directly there.
   ============================================================ */

// Messages revealed when each balloon is popped — edit freely,
// duplicates are fine if you have fewer balloons than messages.
const BALLOON_MESSAGES = [
  "You make ordinary days feel like a celebration 🎈",
  "I fall for you a little more every single day",
  "Your happiness is my favorite project",
  "Here's to more adventures, just the two of us",
  "You're the softest place I know",
  "I'd choose you in every timeline",
  "Thank you for being exactly who you are",
  "My favorite notification is still your name",
];

/* ============================================================
   SAFETY NET
   ------------------------------------------------------------
   Every section below runs through safeRun(), so if one part
   breaks (e.g. a typo introduced while editing the HTML), the
   rest of the page still works instead of everything freezing.
   Check the browser console (F12) to see which section errored.
   ============================================================ */
function safeRun(label, fn) {
  try {
    fn();
  } catch (err) {
    console.error(`[site] "${label}" failed:`, err);
  }
}

/* ============================================================
   SIGNATURE TEXT INJECTION
   ============================================================ */
safeRun("signature", () => {
  document.getElementById("signatureText").textContent = HER_NAME;
});

/* ============================================================
   BACKGROUND MUSIC
   ------------------------------------------------------------
   Replace /music/song.mp3 with your own track — filename can stay
   the same, or update the <source src=""> in index.html.
   Most browsers block autoplay with sound until the visitor
   interacts with the page, so this tries to play immediately and
   falls back to starting on the first tap/click if that's blocked.
   ============================================================ */
safeRun("background music", () => {
  const audio = document.getElementById("bgMusic");
  const btn = document.getElementById("musicToggle");
  audio.volume = 0.55;

  function markPlaying(isPlaying) {
    btn.classList.toggle("is-playing", isPlaying);
    btn.classList.toggle("is-muted", !isPlaying);
  }

  function attemptAutoplay() {
    const p = audio.play();
    if (p !== undefined) {
      p.then(() => markPlaying(true)).catch(() => {
        markPlaying(false);
        const unlock = () => {
          audio
            .play()
            .then(() => markPlaying(true))
            .catch(() => {});
          document.removeEventListener("click", unlock);
          document.removeEventListener("touchstart", unlock);
          document.removeEventListener("keydown", unlock);
        };
        document.addEventListener("click", unlock, { once: true });
        document.addEventListener("touchstart", unlock, { once: true });
        document.addEventListener("keydown", unlock, { once: true });
      });
    }
  }
  attemptAutoplay();

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio
        .play()
        .then(() => markPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      markPlaying(false);
    }
  });
});

/* ============================================================
   THEME TOGGLE (persisted)
   ============================================================ */
safeRun("theme toggle", () => {
  const saved = localStorage.getItem("bday-theme");
  const prefersLight = window.matchMedia(
    "(prefers-color-scheme: light)",
  ).matches;
  const theme = saved || (prefersLight ? "light" : "dark");
  document.body.setAttribute("data-theme", theme);

  document.getElementById("themeToggle").addEventListener("click", () => {
    const current = document.body.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.body.setAttribute("data-theme", next);
    localStorage.setItem("bday-theme", next);
  });
});

/* ============================================================
   GALLERY MARQUEE + LIGHTBOX (image + video)
   ============================================================ */
safeRun("gallery carousel", () => {
  // set up marquee looping for both galleries
  ["herGalleryTrack", "usGalleryTrack"].forEach((id) => {
    const track = document.getElementById(id);
    if (!track) return;
    const original = Array.from(track.children);
    original.forEach((node) => track.appendChild(node.cloneNode(true)));
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxVideo = document.getElementById("lightboxVideo");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const bgMusic = document.getElementById("bgMusic");

  function openLightbox(mediaEl) {
    const wrap = mediaEl.closest(".polaroid-img");
    if (wrap && wrap.classList.contains("img-missing")) return;

    if (mediaEl.tagName === "VIDEO") {
      lightboxImg.style.display = "none";
      lightboxVideo.style.display = "block";
      lightboxVideo.src =
        mediaEl.currentSrc ||
        mediaEl.querySelector("source")?.src ||
        mediaEl.src;
      lightboxCaption.textContent = mediaEl.dataset.caption || "";
      lightbox.classList.add("open");
      if (bgMusic && !bgMusic.paused) bgMusic.pause();
      lightboxVideo.currentTime = 0;
      lightboxVideo.play().catch(() => {});
    } else {
      lightboxVideo.pause();
      lightboxVideo.removeAttribute("src");
      lightboxVideo.style.display = "none";
      lightboxImg.style.display = "block";
      lightboxImg.src = mediaEl.src;
      lightboxImg.alt = mediaEl.alt;
      lightboxCaption.textContent =
        mediaEl.dataset.caption || mediaEl.alt || "";
      lightbox.classList.add("open");
    }
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxVideo.pause();
  }

  document
    .querySelectorAll("#herGalleryTrack, #usGalleryTrack")
    .forEach((track) => {
      track.addEventListener("click", (e) => {
        const media = e.target.closest(
          ".polaroid-img img, .polaroid-img video",
        );
        if (media) openLightbox(media);
      });
    });
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
});

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
let revealObserver;
safeRun("scroll reveal setup", () => {
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
  );
  document
    .querySelectorAll(".reveal, .reveal-fade")
    .forEach((el) => revealObserver.observe(el));
});

/* ============================================================
   PETAL GRID BUILD
   ============================================================ */
safeRun("petal grid", () => {
  const grid = document.getElementById("petalGrid");
  REASONS.forEach((r, i) => {
    const card = document.createElement("div");
    card.className = "petal-card reveal";
    card.innerHTML = `
      <div class="petal-num">${String(i + 1).padStart(2, "0")}</div>
      <div class="petal-heading">${r.heading}</div>
      <div class="petal-copy">${r.copy}</div>
    `;
    grid.appendChild(card);
  });
  // re-observe newly added reveal elements
  if (revealObserver) {
    document
      .querySelectorAll(".petal-card.reveal")
      .forEach((el) => revealObserver.observe(el));
  }
});

/* ============================================================
   SCROLL CUE
   ============================================================ */
safeRun("scroll cue", () => {
  document.getElementById("scrollCue").addEventListener("click", () => {
    document
      .querySelector(".letter-section")
      .scrollIntoView({ behavior: "smooth" });
  });
});

/* ============================================================
   CANDLE / WISH INTERACTION
   ============================================================ */
safeRun("candle interaction", () => {
  const flame = document.getElementById("flameGroup");
  const hint = document.getElementById("cakeHint");
  const cakeWrap = document.getElementById("cakeWrap");
  let blown = false;

  function spawnSmoke() {
    for (let i = 0; i < 8; i++) {
      const s = document.createElement("div");
      s.className = "smoke";
      const rect = flame.getBoundingClientRect();
      s.style.left =
        rect.left + rect.width / 2 + (Math.random() * 20 - 10) + "px";
      s.style.top = rect.top + "px";
      s.style.position = "fixed";
      document.body.appendChild(s);
      const dx = (Math.random() - 0.5) * 60;
      const dur = 1200 + Math.random() * 600;
      s.animate(
        [
          { transform: "translate(0,0) scale(1)", opacity: 0.5 },
          { transform: `translate(${dx}px, -90px) scale(2.4)`, opacity: 0 },
        ],
        { duration: dur, easing: "ease-out" },
      );
      setTimeout(() => s.remove(), dur);
    }
  }

  function blowOut() {
    blown = true;
    flame.classList.add("blown");
    spawnSmoke();
    hint.textContent = "wish made ✦ tap to light it again";
    showToast("💫 your wish is on its way");
    spawnBurst(
      cakeWrap.getBoundingClientRect().left + cakeWrap.offsetWidth / 2,
      cakeWrap.getBoundingClientRect().top,
    );
  }

  function relight() {
    blown = false;
    flame.classList.remove("blown");
    hint.textContent = "click the flame to blow it out ✦";
  }

  flame.addEventListener("click", (e) => {
    e.stopPropagation();
    blown ? relight() : blowOut();
  });
  document.getElementById("candleSvg").addEventListener("click", () => {
    blown ? relight() : blowOut();
  });
});

/* ============================================================
   BALLOON POP GAME
   ============================================================ */
safeRun("balloon pop game", () => {
  const field = document.getElementById("balloonField");
  const colors = [
    "#ff6fa5",
    "#9b6bd6",
    "#ff8a65",
    "#d4af7a",
    "#e0347d",
    "#ffd166",
  ];
  const SLOTS = 8;

  function makeBalloon(slot) {
    const el = document.createElement("div");
    el.className = "balloon";
    const color = colors[Math.floor(Math.random() * colors.length)];
    el.style.setProperty("--balloon-color", color);
    el.style.left = `${(slot / SLOTS) * 100 + Math.random() * 4}%`;
    el.style.animationDelay = `${Math.random() * 1.5}s`;
    el.innerHTML = `<span class="balloon-body"></span><span class="balloon-string"></span>`;
    el.dataset.message =
      BALLOON_MESSAGES[
        (slot + Math.floor(Math.random() * BALLOON_MESSAGES.length)) %
          BALLOON_MESSAGES.length
      ];

    el.addEventListener("click", () => {
      if (el.classList.contains("popped")) return;
      el.classList.add("popped");
      const rect = el.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      showToast(el.dataset.message);
      setTimeout(() => {
        el.remove();
        field.appendChild(makeBalloon(slot));
      }, 2600);
    });

    return el;
  }

  for (let i = 0; i < SLOTS; i++) {
    field.appendChild(makeBalloon(i));
  }
});

/* ============================================================
   SCRATCH CARD
   ============================================================ */
safeRun("scratch card", () => {
  const card = document.getElementById("scratchCard");
  const canvas = document.getElementById("scratchCanvas");
  const ctx = canvas.getContext("2d");
  let revealed = false;

  function paintCover() {
    const w = card.clientWidth;
    const h = card.clientHeight;
    canvas.width = w;
    canvas.height = h;

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#c9967a");
    grad.addColorStop(0.5, "#9b6bd6");
    grad.addColorStop(1, "#ff6fa5");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255,255,255,.92)";
    ctx.font = `600 ${Math.max(16, w * 0.045)}px 'Jost', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦ scratch here ✦", w / 2, h / 2);
  }
  paintCover();
  window.addEventListener("resize", () => {
    if (!revealed) paintCover();
  });

  let scratching = false;

  function scratchAt(x, y) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const point = e.touches ? e.touches[0] : e;
    return { x: point.clientX - rect.left, y: point.clientY - rect.top };
  }

  function checkRevealPercent() {
    const w = canvas.width,
      h = canvas.height;
    if (!w || !h) return 0;
    const data = ctx.getImageData(0, 0, w, h).data;
    let cleared = 0;
    const step = 40; // sample for performance
    let sampled = 0;
    for (let i = 3; i < data.length; i += 4 * step) {
      sampled++;
      if (data[i] < 40) cleared++;
    }
    return sampled ? cleared / sampled : 0;
  }

  function maybeFinish() {
    if (revealed) return;
    if (checkRevealPercent() > 0.5) {
      revealed = true;
      canvas.style.transition = "opacity .6s ease";
      canvas.style.opacity = "0";
      const rect = card.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      showToast("💗 there it is");
      setTimeout(() => {
        canvas.style.pointerEvents = "none";
      }, 600);
    }
  }

  function start(e) {
    scratching = true;
    const p = getPos(e);
    scratchAt(p.x, p.y);
  }
  function move(e) {
    if (!scratching) return;
    e.preventDefault();
    const p = getPos(e);
    scratchAt(p.x, p.y);
    maybeFinish();
  }
  function end() {
    scratching = false;
  }

  canvas.addEventListener("mousedown", start);
  canvas.addEventListener("mousemove", move);
  window.addEventListener("mouseup", end);
  canvas.addEventListener("touchstart", start, { passive: true });
  canvas.addEventListener("touchmove", move, { passive: false });
  canvas.addEventListener("touchend", end);
});

/* ============================================================
   REPLAY BUTTON
   ============================================================ */
safeRun("replay button", () => {
  document.getElementById("replayBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("here we go again ✦");
  });
});

/* ============================================================
   TOAST
   ============================================================ */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ============================================================
   BURST CONFETTI (click anywhere celebratory moments)
   ============================================================ */
function spawnBurst(x, y) {
  const colors = ["#e8b4a0", "#d4af7a", "#c9967a", "#f4d9d0", "#ffffff"];
  for (let i = 0; i < 26; i++) {
    const dot = document.createElement("div");
    const angle = (i / 26) * 360;
    const dist = 50 + Math.random() * 120;
    const tx = Math.cos((angle * Math.PI) / 180) * dist;
    const ty = Math.sin((angle * Math.PI) / 180) * dist;
    dot.style.cssText = `
      position:fixed; left:${x}px; top:${y}px; width:6px; height:6px;
      border-radius:50%; background:${colors[i % colors.length]};
      pointer-events:none; z-index:80;
    `;
    document.body.appendChild(dot);
    const dur = 900 + Math.random() * 500;
    dot.animate(
      [
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 },
      ],
      { duration: dur, easing: "cubic-bezier(.22,.68,0,1.01)" },
    );
    setTimeout(() => dot.remove(), dur);
  }
}

/* ============================================================
   AMBIENT PETAL CANVAS
   ============================================================ */
safeRun("petal canvas", () => {
  const canvas = document.getElementById("petal-canvas");
  const ctx = canvas.getContext("2d");
  let W,
    H,
    petals = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function themeColors() {
    const light = document.body.getAttribute("data-theme") === "light";
    return light
      ? ["#c9967a", "#e8b4a0", "#6b2737", "#d4af7a", "#ff6fa5", "#9b6bd6"]
      : ["#e8b4a0", "#c9967a", "#d4af7a", "#f4d9d0", "#ff8fb3", "#c9a8f5"];
  }

  function Petal() {
    this.reset();
  }
  Petal.prototype.reset = function (fromTop) {
    this.x = Math.random() * W;
    this.y = fromTop ? -20 : Math.random() * H;
    this.r = 3 + Math.random() * 4.5;
    this.rot = Math.random() * Math.PI * 2;
    this.drot = (Math.random() - 0.5) * 0.04;
    this.speed = 0.35 + Math.random() * 0.9;
    this.drift = (Math.random() - 0.5) * 0.5;
    this.sway = Math.random() * Math.PI * 2;
    this.swaySpeed = 0.008 + Math.random() * 0.014;
    this.alpha = 0.12 + Math.random() * 0.35;
    this.isEmoji = Math.random() < 0.4;
    if (this.isEmoji) {
      this.emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      this.size = 14 + Math.random() * 16;
      this.alpha = 0.35 + Math.random() * 0.45;
    } else {
      const cols = themeColors();
      this.color = cols[Math.floor(Math.random() * cols.length)];
    }
  };
  Petal.prototype.draw = function () {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    ctx.globalAlpha = this.alpha;
    if (this.isEmoji) {
      ctx.font = `${this.size}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(this.emoji, 0, 0);
    } else {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, this.r * 0.55, this.r, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };
  Petal.prototype.update = function () {
    this.sway += this.swaySpeed;
    this.x += this.drift + Math.sin(this.sway) * 0.4;
    this.y += this.speed;
    this.rot += this.drot;
    if (this.y > H + 20) this.reset(true);
  };

  const COUNT = window.innerWidth < 600 ? 26 : 46;
  for (let i = 0; i < COUNT; i++) petals.push(new Petal());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    petals.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(loop);
  }
  loop();

  // refresh colors when theme toggles
  document.getElementById("themeToggle").addEventListener("click", () => {
    petals.forEach((p) => {
      if (p.isEmoji) return;
      const cols = themeColors();
      p.color = cols[Math.floor(Math.random() * cols.length)];
    });
  });
});

/* ============================================================
   DOUBLE-TAP ANYWHERE FOR A LITTLE BURST OF LOVE
   ============================================================ */
safeRun("double-tap burst", () => {
  document.addEventListener("dblclick", (e) => {
    spawnBurst(e.clientX, e.clientY);
  });
});
