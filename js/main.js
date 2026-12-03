/* ============================================================
   SHIFAT AHMED — portfolio interactions
   Hero: two hands part on scroll; the spark becomes the film.
   ============================================================ */

(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

  /* ---------- loader ---------- */
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => loader && loader.classList.add("is-done"), prefersReduced ? 0 : 900);
  });
  setTimeout(() => loader && loader.classList.add("is-done"), 2600); // safety

  /* ---------- nav ---------- */
  const nav = document.getElementById("nav");
  const burger = document.getElementById("navBurger");
  const sheet = document.getElementById("navSheet");
  const progress = document.getElementById("scrollProgressBar");

  const onScrollNav = () => {
    nav.classList.toggle("is-solid", window.scrollY > 40);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  burger.addEventListener("click", () => {
    const open = sheet.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
  });
  sheet.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      sheet.classList.remove("is-open");
      burger.classList.remove("is-open");
    })
  );

  /* ---------- cursor ---------- */
  if (!isTouch) {
    const cursor = document.querySelector(".cursor");
    const dot = cursor.querySelector(".cursor-dot");
    const ring = cursor.querySelector(".cursor-ring");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    });
    (function loopRing() {
      rx = lerp(rx, mx, 0.16); ry = lerp(ry, my, 0.16);
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loopRing);
    })();
    document.querySelectorAll("a, button, summary, .chip").forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
    });
  }

  /* ---------- magnetic buttons ---------- */
  if (!isTouch && !prefersReduced) {
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.28;
        el.style.transform = `translate(${x}px,${y}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  /* ---------- reveals ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- counters ---------- */
  const cio = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count, suffix = el.dataset.suffix || "";
      const t0 = performance.now(), dur = 1600;
      (function tick(now) {
        const t = smooth((now - t0) / dur);
        el.textContent = Math.round(target * t) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      })(t0);
      cio.unobserve(el);
    }),
    { threshold: 0.6 }
  );
  document.querySelectorAll(".stat-num").forEach((el) => cio.observe(el));

  /* ---------- work filters ---------- */
  const chips = document.querySelectorAll(".chip");
  const cards = document.querySelectorAll(".work-card");
  chips.forEach((chip) => chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    const f = chip.dataset.filter;
    cards.forEach((card) => {
      const show = f === "all" || card.dataset.cat === f;
      card.classList.toggle("is-hidden", !show);
      if (show) { card.classList.remove("in"); void card.offsetWidth; card.classList.add("in"); }
    });
  }));

  /* ---------- showreel ---------- */
  const video = document.getElementById("showreel");
  const playBtn = document.getElementById("reelPlay");
  const missing = document.getElementById("reelMissing");
  const source = video.querySelector("source");
  source.addEventListener("error", () => {
    missing.hidden = false;
    playBtn.style.display = "none";
  });
  playBtn.addEventListener("click", () => {
    if (video.error || !source.getAttribute("src")) return;
    video.play();
  });
  video.addEventListener("play", () => video.closest(".reel-frame").classList.add("is-playing"));
  video.addEventListener("pause", () => video.closest(".reel-frame").classList.remove("is-playing"));

  /* ---------- contact form (no backend — composes an email) ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      note.textContent = "A name, a valid email and a line about the project — that’s all I need.";
      note.style.color = "#e08f6a";
      return;
    }
    const fd = new FormData(form);
    const subject = encodeURIComponent(`New project brief — ${fd.get("type")}`);
    const body = encodeURIComponent(
      `Name: ${fd.get("name")}\nEmail: ${fd.get("email")}\nProject type: ${fd.get("type")}\n\n${fd.get("message")}`
    );
    window.location.href = `mailto:hello@shifatahmed.com?subject=${subject}&body=${body}`;
    note.textContent = "Opening your mail client — or write straight to hello@shifatahmed.com";
    note.style.color = "";
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ============================================================
     HERO — the creation scene
     ============================================================ */
  const hero = document.querySelector(".hero");
  const heroArt = document.getElementById("heroArt");
  const handL = document.querySelector(".hand-left");
  const handR = document.querySelector(".hand-right");
  const veil = document.getElementById("sparkVeil");
  const copy = document.getElementById("heroCopy");
  const reel = document.getElementById("heroReel");
  const hint = document.getElementById("heroHint");
  const canvas = document.getElementById("sparkCanvas");
  const ctx = canvas.getContext("2d");

  /* image geometry — hands.jpg is 4:3; the baked spark sits at these fractions */
  const IMG = { w: 2048, h: 1536, fx: 0.5078, fy: 0.4544 };

  let W = 0, H = 0, DPR = 1, anchor = { x: 0, y: 0 }, heroP = 0;

  function measure() {
    const r = hero.querySelector(".hero-pin").getBoundingClientRect();
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = W * DPR; canvas.height = H * DPR;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    /* object-fit: cover, object-position: center 42% */
    const scale = Math.max(W / IMG.w, H / IMG.h);
    const dw = IMG.w * scale, dh = IMG.h * scale;
    const ox = (W - dw) / 2;
    const oyTop = clamp(0.42 * (H - dh), H - dh, 0);
    anchor.x = ox + IMG.fx * dw;
    anchor.y = oyTop + IMG.fy * dh;
    veil.style.left = anchor.x + "px";
    veil.style.top = anchor.y + "px";
  }

  /* ---------- particles ---------- */
  const dust = [];
  const sparks = [];
  function seedParticles() {
    dust.length = 0; sparks.length = 0;
    const n = Math.round(clamp(W * H / 22000, 40, 90));
    for (let i = 0; i < n; i++) {
      dust.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.6 + 0.4, a: Math.random() * 0.5 + 0.12,
        vy: -(Math.random() * 0.16 + 0.04), sway: Math.random() * Math.PI * 2,
        sp: Math.random() * 0.012 + 0.004, tw: Math.random() * Math.PI * 2,
      });
    }
    for (let i = 0; i < 34; i++) {
      const ang = Math.random() * Math.PI * 2, rad = Math.pow(Math.random(), 1.6) * 26;
      sparks.push({
        ox: Math.cos(ang) * rad, oy: Math.sin(ang) * rad,
        r: Math.random() * 1.4 + 0.5, tw: Math.random() * Math.PI * 2,
        ts: Math.random() * 0.06 + 0.02,
      });
    }
  }

  /* click bursts */
  let bursts = [];
  hero.addEventListener("pointerdown", (e) => {
    if (prefersReduced) return;
    for (let i = 0; i < 16; i++) {
      const ang = Math.random() * Math.PI * 2, v = Math.random() * 2.4 + 0.6;
      bursts.push({ x: e.clientX, y: e.clientY - (hero.getBoundingClientRect().top), vx: Math.cos(ang) * v, vy: Math.sin(ang) * v - 0.4, life: 1, r: Math.random() * 1.6 + 0.6 });
    }
  });

  let time = 0;
  function drawCanvas(intensity) {
    ctx.clearRect(0, 0, W, H);
    /* dust */
    for (const p of dust) {
      p.y += p.vy; p.sway += p.sp;
      p.x += Math.sin(p.sway) * 0.12;
      if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; }
      const tw = 0.6 + 0.4 * Math.sin(time * 0.04 + p.tw);
      ctx.beginPath();
      ctx.fillStyle = `rgba(232,200,132,${p.a * tw})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    /* the spark between the fingers */
    if (intensity > 0.01) {
      const flick = 0.75 + 0.25 * Math.sin(time * 0.11) + 0.08 * Math.sin(time * 0.37);
      const core = 5 + 2 * Math.sin(time * 0.09);
      const glow = ctx.createRadialGradient(anchor.x, anchor.y, 0, anchor.x, anchor.y, 120 * intensity);
      glow.addColorStop(0, `rgba(255,246,221,${0.85 * intensity * flick})`);
      glow.addColorStop(0.18, `rgba(244,212,136,${0.5 * intensity * flick})`);
      glow.addColorStop(0.5, `rgba(201,163,92,${0.16 * intensity})`);
      glow.addColorStop(1, "rgba(201,163,92,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(anchor.x - 140, anchor.y - 140, 280, 280);
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,248,230,${0.95 * intensity})`;
      ctx.arc(anchor.x, anchor.y, core * intensity, 0, Math.PI * 2); ctx.fill();
      for (const s of sparks) {
        s.tw += s.ts;
        const a = (0.4 + 0.6 * Math.abs(Math.sin(s.tw))) * intensity;
        ctx.beginPath();
        ctx.fillStyle = `rgba(244,212,136,${a})`;
        ctx.arc(anchor.x + s.ox, anchor.y + s.oy, s.r, 0, Math.PI * 2); ctx.fill();
      }
      /* rays */
      if (intensity > 0.35) {
        ctx.save();
        ctx.translate(anchor.x, anchor.y); ctx.rotate(time * 0.003);
        ctx.strokeStyle = `rgba(244,212,136,${0.3 * intensity})`;
        ctx.lineWidth = 1;
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * 12, Math.sin(ang) * 12);
          ctx.lineTo(Math.cos(ang) * (26 + 8 * Math.sin(time * 0.05 + i)), Math.sin(ang) * (26 + 8 * Math.sin(time * 0.05 + i)));
          ctx.stroke();
        }
        ctx.restore();
      }
    }
    /* bursts */
    for (const b of bursts) {
      b.x += b.vx; b.y += b.vy; b.vy += 0.02; b.life -= 0.02;
      if (b.life <= 0) continue;
      ctx.beginPath();
      ctx.fillStyle = `rgba(244,212,136,${b.life * 0.8})`;
      ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2); ctx.fill();
    }
    bursts = bursts.filter((b) => b.life > 0);
  }

  /* ---------- hero scroll choreography ---------- */
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function heroUpdate() {
    const pastHero = window.scrollY > hero.offsetHeight;
    if (pastHero) return;
    const range = hero.offsetHeight - H;
    const p = range > 0 ? clamp(window.scrollY / range, 0, 1) : 0;
    heroP = p;

    const split = smooth((p - 0.05) / 0.75);                 // hands parting
    const sepL = split * W * (W > 720 ? 0.085 : 0.12);       // left hand recedes
    const sepR = split * W * (W > 720 ? 0.05 : 0.08);        // divine hand lingers
    const veilIn = smooth((p - 0.12) / 0.3);                 // cover baked spark
    const spark = 1 - smooth((p - 0.18) / 0.42);             // canvas spark fades
    const reelIn = easeOutCubic(smooth((p - 0.3) / 0.5));    // film rises
    const copyOut = 1 - smooth((p - 0.04) / 0.26);
    const hintOut = 1 - smooth(p / 0.12);

    if (!prefersReduced) {
      handL.style.transform = `translate(calc(-50% - ${sepL}px), calc(-50% - ${split * 10}px)) rotate(${-1.4 * split}deg) scale(${1 + split * 0.06})`;
      handR.style.transform = `translate(calc(-50% + ${sepR}px), calc(-50% - ${split * 14}px)) rotate(${1.1 * split}deg) scale(${1 + split * 0.05})`;
      handL.style.opacity = 1 - smooth((p - 0.7) / 0.3) * 0.4;
      handR.style.opacity = 1 - smooth((p - 0.7) / 0.3) * 0.22;
      veil.style.opacity = veilIn;
      copy.style.opacity = copyOut;
      copy.style.transform = `translateY(${-46 * (1 - copyOut)}px)`;
      copy.style.pointerEvents = copyOut > 0.5 ? "" : "none";
      hint.style.opacity = hintOut;
      reel.style.opacity = reelIn;
      reel.style.transform = `translateY(${(1 - reelIn) * 70}px) scale(${0.72 + 0.28 * reelIn})`;
      reel.style.pointerEvents = reelIn > 0.5 ? "" : "none";
    } else {
      reel.style.opacity = 1; copy.style.opacity = 1; hint.style.opacity = 0;
      veil.style.opacity = 1;
    }

    drawCanvas(prefersReduced ? 1 : spark);
  }

  /* ---------- mouse parallax ---------- */
  let tx = 0, ty = 0, px = 0, py = 0;

  /* ---------- main loop ---------- */
  function loop() {
    time += 1;
    if (!prefersReduced) {
      /* gentle parallax on the art layers */
      px = lerp(px, tx, 0.05); py = lerp(py, ty, 0.05);
      heroArt.style.transform = `translate(${px * 14}px, ${py * 10}px)`;
    }
    heroUpdate();
    requestAnimationFrame(loop);
  }

  /* wire parallax targets */
  if (!isTouch && !prefersReduced) {
    addEventListener("mousemove", (e) => {
      tx = (e.clientX / innerWidth - 0.5) * 2;
      ty = (e.clientY / innerHeight - 0.5) * 2;
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    measure(); seedParticles(); heroUpdate();
    requestAnimationFrame(loop);
  }
  addEventListener("resize", () => { measure(); seedParticles(); }, { passive: true });

  /* letter entrance stagger */
  document.querySelectorAll(".hero-word").forEach((word, wi) => {
    word.querySelectorAll("span").forEach((s, i) => {
      s.style.animationDelay = (0.15 + wi * 0.35 + i * 0.05) + "s";
    });
  });
  document.querySelectorAll(".hero-copy .reveal").forEach((el, i) => {
    setTimeout(() => el.classList.add("in"), 900 + i * 220);
  });

  if (document.readyState === "complete") boot();
  else addEventListener("load", boot);
})();
