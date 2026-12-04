/* ============================================================
   SHIFAT AHMED — portfolio interactions
   1. Pinned hero: two marble statue panels slide apart on scroll
      and the featured film emerges from behind them.
   2. Nav state against the hero extent.
   3. Scroll reveals + gentle parallax.
   4. Featured video controls with a graceful missing-file state.
   All motion is skipped under prefers-reduced-motion.
   ============================================================ */

(() => {
  "use strict";

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smooth = (p, a, b) => clamp01((p - a) / (b - a));
  const ss = (p, a, b) => { const t = smooth(p, a, b); return t * t * (3 - 2 * t); };
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const root = document.documentElement;
  root.style.scrollPaddingTop = "96px";

  /* ------------------------------------------------------------
     1. Hero — one continuous cinematic sequence
        The landscape plate stays fixed; the two marble statue
        cutouts slide apart; the film emerges from behind them at
        the point where the fingertips meet.
     ------------------------------------------------------------ */
  const hero = document.querySelector(".hero");
  const sceneBase = document.getElementById("sceneBase");
  const sceneVeil = document.getElementById("sceneVeil");
  const figLeft = document.getElementById("figLeft");
  const figRight = document.getElementById("figRight");
  const showcase = document.getElementById("heroShowcase");
  const cue = document.getElementById("scrollCue");

  let heroLen = 1;
  let vh = window.innerHeight;
  let heroActive = true;
  let lastP = 0;

  const measureHero = () => {
    vh = window.innerHeight;
    heroLen = hero ? Math.max(hero.offsetHeight - vh, 1) : 1;
  };

  const paintHero = (p) => {
    lastP = p;
    const e = ss(p, 0.02, 0.72);            // shared parting progress
    const drift = 112 * e;                  // % of each figure's own width
    if (figLeft) figLeft.style.transform = `translateX(${(-drift).toFixed(3)}%)`;
    if (figRight) figRight.style.transform = `translateX(${drift.toFixed(3)}%)`;
    if (sceneBase) {
      const zoom = 1 + 0.05 * e;            // landscape breathes back gently
      sceneBase.style.transform = `scale(${zoom.toFixed(4)})`;
    }
    if (sceneVeil) sceneVeil.style.opacity = ss(p, 0.15, 0.7).toFixed(3);
    if (showcase) {
      const rise = ss(p, 0.18, 0.75);
      const opacity = easeOutCubic(rise);
      const scale = 0.66 + 0.34 * easeOutCubic(rise);
      showcase.style.opacity = opacity.toFixed(3);
      showcase.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(4)})`;
      showcase.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
    }
    if (cue) cue.style.opacity = (1 - smooth(p, 0.0, 0.12)).toFixed(3);
  };

  const resetHero = () => {
    [figLeft, figRight].forEach((el) => { if (el) el.style.transform = ""; });
    if (sceneBase) sceneBase.style.transform = "";
    if (sceneVeil) sceneVeil.style.opacity = "";
    if (showcase) {
      showcase.style.opacity = "";
      showcase.style.transform = "";
      showcase.style.pointerEvents = "";
    }
    if (cue) cue.style.opacity = "";
  };

  /* ------------------------------------------------------------
     2. Nav state
     ------------------------------------------------------------ */
  const nav = document.getElementById("nav");

  const paintNav = (scrollY) => {
    if (!nav) return;
    const pastHero = scrollY > heroLen;
    nav.classList.toggle("is-stuck", pastHero);
    nav.classList.toggle("over-dark", !pastHero && lastP > 0.45);
  };

  /* ------------------------------------------------------------
     3. Scroll reveals + gentle parallax
     ------------------------------------------------------------ */
  const revealables = document.querySelectorAll(".reveal, .reveal-media");

  const initReveals = () => {
    if (reduced.matches || !("IntersectionObserver" in window)) {
      revealables.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    revealables.forEach((el) => io.observe(el));
  };

  const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]")).map((el) => ({
    el,
    target: el.classList.contains("contact-landscape") ? el.querySelector("img") : el,
    strength: parseFloat(el.dataset.parallax) || 0.05,
  }));

  const paintParallax = () => {
    if (reduced.matches || !parallaxEls.length) return;
    const viewportMid = vh / 2;
    parallaxEls.forEach(({ el, target, strength }) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -80 || rect.top > vh + 80) return;
      const mid = rect.top + rect.height / 2;
      const progress = (mid - viewportMid) / (viewportMid + rect.height / 2);
      const shift = -progress * strength * 160;
      target.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    });
  };

  /* ------------------------------------------------------------
     4. Featured video
     ------------------------------------------------------------ */
  const initVideo = () => {
    const media = document.getElementById("featuredMedia");
    const video = document.getElementById("featuredVideo");
    const playBtn = document.getElementById("playBtn");
    const fsBtn = document.getElementById("fsBtn");
    const missing = document.getElementById("videoMissing");
    if (!media || !video) return;

    let sourceDead = false;
    const source = video.querySelector("source");
    const fail = () => {
      if (sourceDead) return;
      sourceDead = true;
      if (missing) missing.hidden = false;
      media.classList.add("is-playing");
      if (playBtn) playBtn.style.display = "none";
      if (fsBtn) fsBtn.style.display = "none";
    };
    if (source) source.addEventListener("error", fail);
    video.addEventListener("error", fail);
    if (source && video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) fail();

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (sourceDead) return;
        video.play().catch(() => {});
      });
    }
    video.addEventListener("click", () => {
      if (sourceDead) return;
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });
    video.addEventListener("play", () => media.classList.add("is-playing"));
    video.addEventListener("pause", () => media.classList.remove("is-playing"));
    video.addEventListener("ended", () => media.classList.remove("is-playing"));

    if (fsBtn) {
      fsBtn.addEventListener("click", () => {
        const target = media.requestFullscreen ? media : video;
        const req = target.requestFullscreen || target.webkitRequestFullscreen;
        if (req) req.call(target);
      });
    }
  };

  /* ------------------------------------------------------------
     5. Wire-up
     ------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initReveals();
  initVideo();

  const heroEnabled = hero && sceneBase && figLeft && figRight && showcase && !reduced.matches;

  if (heroEnabled) {
    measureHero();

    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset;
      const inHero = y <= heroLen + vh;
      if (inHero || heroActive) {
        heroActive = inHero;
        paintHero(clamp01(y / heroLen));
      }
      paintNav(y);
      paintParallax();
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => { measureHero(); onScroll(); });
    update();
  } else {
    resetHero();
    paintNav(window.scrollY || 0);
    paintParallax();
    window.addEventListener("scroll", () => paintNav(window.scrollY || 0), { passive: true });
  }
})();
