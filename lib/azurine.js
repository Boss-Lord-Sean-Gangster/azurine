// All page behaviour: the scroll-driven canvas film, product cards, nav states,
// reveals, counters, testimonials carousel, bag and forms.
// initAzurine() runs once on mount (components/Experience.jsx) and returns a cleanup.
import gsap from "gsap";
import Lenis from "lenis";

/** Film timings, in seconds of the 24fps film. Edit these to re-pin the cards. */
export const FILM = { frames: 366, fps: 24 };

export function initAzurine() {
  let dead = false, raf = 0;
  const offs = [], observers = [], timers = [];
  const on = (el, ev, fn, opt) => { if (!el) return; el.addEventListener(ev, fn, opt); offs.push(() => el.removeEventListener(ev, fn, opt)); };
  const track = o => (observers.push(o), o);
  const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };


  const FRAMES = FILM.frames, FPS = FILM.fps, src = i => "/frames/f" + String(i + 1).padStart(3, "0") + ".webp";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const G = gsap;
  const canvas = document.getElementById("film"), ctx = canvas.getContext("2d");
  const stage = document.getElementById("stage");
  const imgs = new Array(FRAMES); let loaded = 0;

  // ---------- smooth scroll ----------
  const lenis = !reduced ? new Lenis({ lerp: 0.085, smoothWheel: true }) : null;
  const go = (y, d) => lenis ? lenis.scrollTo(y, { duration: d || 1.6 }) : scrollTo({ top: typeof y === "number" ? y : y.offsetTop, behavior: reduced ? "auto" : "smooth" });
  document.querySelectorAll('a[href^="#"]').forEach(a => on(a, "click", e => {
    const id = a.getAttribute("href").slice(1); const el = id === "top" ? 0 : document.getElementById(id);
    if (el === null) return; e.preventDefault(); go(el === 0 ? 0 : el);
  }));

  // ---------- frames ----------
  function size(){
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr); canvas.height = Math.round(canvas.clientHeight * dpr);
    drawn = -1;
  }
  function nearest(i){
    if (imgs[i] && imgs[i].complete && imgs[i].naturalWidth) return imgs[i];
    for (let d = 1; d < FRAMES; d++){
      const a = imgs[i - d], b = imgs[i + d];
      if (a && a.complete && a.naturalWidth) return a;
      if (b && b.complete && b.naturalWidth) return b;
    }
    return null;
  }
  let drawn = -1;
  function draw(i){
    const im = nearest(i); if (!im) return;
    if (drawn === i && im === imgs[i]) return;
    const cw = canvas.width, ch = canvas.height, iw = im.naturalWidth, ih = im.naturalHeight;
    const s = Math.max(cw / iw, ch / ih), w = iw * s, h = ih * s;
    const fx = cw < ch ? 0.6 : 0.5; // portrait: keep the jewellery (right of centre) in view
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    ctx.drawImage(im, (cw - w) * fx, (ch - h) / 2, w, h);
    drawn = im === imgs[i] ? i : -1;
  }
  // load order: every 8th frame first (fast coarse scrub), then fill in
  const order = []; const seen = new Set();
  [8, 4, 2, 1].forEach(step => { for (let i = 0; i < FRAMES; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); } });
  const lb = document.getElementById("lb"), lp = document.getElementById("lp"), loader = document.getElementById("loader");
  const firstPass = Math.ceil(FRAMES / 8); let opened = false;
  function openUp(){
    if (opened) return; opened = true; loader.classList.add("done"); intro();
  }
  let qi = 0, inflight = 0;
  function pump(){
    while (!dead && inflight < 6 && qi < order.length){
      const i = order[qi++]; const im = new Image(); im.decoding = "async"; inflight++;
      im.onload = im.onerror = () => {
        inflight--; loaded++;
        if (!opened){ const k = Math.min(1, loaded / firstPass); lb.style.transform = "scaleX(" + k + ")"; lp.textContent = "Surfacing · " + Math.round(k * 100) + "%"; if (loaded >= firstPass) openUp(); }
        if (i === 0) draw(0);
        pump();
      };
      im.src = src(i); imgs[i] = im;
    }
  }
  pump(); later(openUp, 9000);

  // ---------- timeline (seconds in the film) ----------
  const T = { hero: [0, 2.3], cards: [[3.7, 7.25], [8.7, 11.2], [11.75, 15.25]], idx: [3.2, 15.25], stmt: [14.6, 15.25] };
  const cards = [...document.querySelectorAll(".card")], idxItems = [...document.querySelectorAll(".index .it")];
  const hero = document.getElementById("hero"), heroLines = hero.querySelectorAll(".ln span"), heroFoot = hero.querySelector(".foot"), cue = hero.querySelector(".scrollcue");
  const index = document.getElementById("index"), ifill = document.getElementById("ifill"), stmt = document.getElementById("stmt"), nav = document.getElementById("nav");
  const mobile = () => innerWidth <= 900;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);

  function intro(){
    if (!G || reduced) return;
    G.fromTo(heroLines, { yPercent: 110 }, { yPercent: 0, duration: 1.4, ease: "expo.out", stagger: .12, delay: .15 });
    G.fromTo([heroFoot, cue], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: .7 });
  }

  // card in/out amount for time t: 0 hidden, 1 docked
  function amount(t, [a, b]){
    const fin = 0.55, fout = 0.45;
    if (t < a || t > b) return 0;
    if (t < a + fin) return ease((t - a) / fin);
    if (t > b - fout && b < 15.2) return ease((b - t) / fout);
    return 1;
  }

  const lightSecs = [document.getElementById("set"), document.getElementById("moments")];
  const storyImg = document.getElementById("storyimg");
  let cur = 0;
  function frame(time){
    if (dead) return;
    if (lenis) lenis.raf(time);
    const r = stage.getBoundingClientRect();
    const span = stage.offsetHeight - innerHeight;
    const p = clamp(-r.top / span, 0, 1);
    const target = p * (FRAMES - 1);
    cur += (target - cur) * (reduced ? 1 : 0.16);
    if (Math.abs(target - cur) < 0.01) cur = target;
    const fi = Math.round(cur); draw(fi);
    const t = cur / FPS;

    // hero
    const hk = clamp((t - T.hero[1] + 0.9) / 0.9, 0, 1);
    hero.style.opacity = 1 - hk; hero.style.transform = "translateY(" + (-hk * 40) + "px)";
    // index
    index.classList.toggle("on", t > T.idx[0] && t < T.stmt[0] + 0.1);
    ifill.style.transform = "scaleY(" + clamp((t - T.cards[0][0]) / (T.cards[2][1] - T.cards[0][0]), 0, 1) + ")";
    // cards
    let active = -1;
    cards.forEach((c, i) => {
      let k = amount(t, T.cards[i]);
      if (i === 2) k *= 1 - clamp((t - T.stmt[0]) / 0.3, 0, 1);
      if (k > .5) active = i;
      c.style.transform = mobile() ? "translateY(" + ((1 - k) * 105) + "%)" : "translateX(" + ((k - 1) * 102) + "%)";
      c.style.visibility = k <= 0 ? "hidden" : "visible";
    });
    idxItems.forEach((li, i) => li.classList.toggle("on", i === active));
    // statement over the last frames
    const sk = clamp((t - T.stmt[0]) / 0.5, 0, 1);
    stmt.style.opacity = sk; stmt.style.transform = "scale(" + (1.06 - sk * 0.06) + ")";
    canvas.style.filter = sk > 0 ? "brightness(" + (1 - sk * 0.45) + ")" : "";
    // nav colour over cream
    const stageEnd = stage.getBoundingClientRect().bottom;
    const onLight = lightSecs.some(el => { const b = el.getBoundingClientRect(); return b.top < 40 && b.bottom > 40; });
    nav.classList.toggle("light", onLight);
    nav.classList.toggle("solid", !onLight && stageEnd <= 40);
    nav.classList.toggle("oncard", !mobile() && active >= 0 && stageEnd > 40);
    // story parallax
    if (storyImg && !reduced){ const b = storyImg.parentElement.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight){ const k = (b.top + b.height/2 - innerHeight/2) / innerHeight; storyImg.style.transform = "translateY(" + (-8 + k * 10).toFixed(2) + "%)"; } }
    raf = requestAnimationFrame(frame);
  }
  on(window, "resize", size); size(); raf = requestAnimationFrame(frame);

  // ---------- reveals ----------
  const io = track(new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.remove("pre"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" }));
  document.querySelectorAll(".reveal.pre").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 0.12 + "s"; io.observe(el); });

  // ---------- bag ----------
  let bag = 0; const bagn = document.getElementById("bagn"), toast = document.getElementById("toast"), toastt = document.getElementById("toastt"); let tt;
  function say(msg){ toastt.textContent = msg; toast.classList.add("on"); clearTimeout(tt); tt = later(() => toast.classList.remove("on"), 2400); }
  document.querySelectorAll("button.add[data-name]").forEach(b => on(b, "click", () => {
    bag += +(b.dataset.count || 1); bagn.textContent = bag; b.classList.add("added"); b.textContent = "ADDED";
    say(b.dataset.name + " added to your bag");
    later(() => { b.classList.remove("added"); b.textContent = b.dataset.count ? "ADD THE SET" : "ADD TO BAG"; }, 1800);
  }));
  on(document.getElementById("bagbtn"), "click", () => say(bag ? bag + (bag === 1 ? " piece" : " pieces") + " in your bag" : "Your bag is empty"));


  // ---------- counters ----------
  const cio = track(new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, fmt = n => n.toLocaleString("en-IN");
    if (reduced || !G){ el.textContent = fmt(to); return; }
    const o = { v: 0 }; G.to(o, { v: to, duration: 2, ease: "power2.out", onUpdate: () => el.textContent = fmt(Math.round(o.v)) });
  }), { threshold: .6 }));
  document.querySelectorAll("[data-count]").forEach(el => cio.observe(el));
  // steps line
  const steps = document.getElementById("steps");
  track(new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting){ steps.classList.add("lit"); o.disconnect(); } }), { threshold: .3 })).observe(steps);

  // ---------- testimonials ----------
  const qs = [...document.querySelectorAll(".q")], dots = [...document.querySelectorAll("#qdots i")], qimg = document.getElementById("qimg"), qpiece = document.getElementById("qpiece");
  const qmeta = [["/img/hand.webp","Night Swim Ring"],["/img/ear2.webp","Undertow Drops"],["/img/pendant.webp","Low Tide Pendant"],["/img/gaze.webp","The full set"]];
  let qi2 = 0, qtimer; timers.push(() => clearInterval(qtimer));
  function showQ(n){
    qi2 = (n + qs.length) % qs.length;
    qs.forEach((q, i) => q.classList.toggle("on", i === qi2)); dots.forEach((d, i) => d.classList.toggle("on", i === qi2));
    if (G && !reduced){ G.fromTo(qimg, { opacity: .2, scale: 1.04 }, { opacity: 1, scale: 1, duration: .9, ease: "power2.out" }); }
    qimg.src = qmeta[qi2][0]; qpiece.textContent = qmeta[qi2][1];
    clearInterval(qtimer); if (!reduced) qtimer = setInterval(() => showQ(qi2 + 1), 7000);
  }
  on(document.getElementById("qprev"), "click", () => showQ(qi2 - 1));
  on(document.getElementById("qnext"), "click", () => showQ(qi2 + 1));
  showQ(0);

  // ---------- newsletter + top ----------
  on(document.getElementById("nform"), "submit", e => {
    e.preventDefault(); const m = document.getElementById("nmail"), ok = document.getElementById("nok");
    if (!/^\S+@\S+\.\S+$/.test(m.value)){ ok.textContent = "That email doesn't look right. Check it and try again."; return; }
    ok.textContent = "You're on the list. The next letter arrives with the spring stones."; m.value = ""; say("Subscribed to letters");
  });
  on(document.getElementById("totop"), "click", () => go(0, 2.4));

  // ---------- viewing form ----------
  on(document.getElementById("vform"), "submit", e => {
    e.preventDefault();
    const n = document.getElementById("vname"), m = document.getElementById("vmail"), ok = document.getElementById("vok");
    if (!n.value.trim() || !/^\S+@\S+\.\S+$/.test(m.value)){ ok.hidden = false; ok.textContent = "Add your name and a valid email so we can confirm the time."; return; }
    ok.hidden = false; ok.textContent = "Thank you, " + n.value.trim().split(" ")[0] + ". We'll confirm your viewing by email within a day.";
    e.target.querySelector("button").textContent = "REQUESTED";
  });

  return () => {
    dead = true; cancelAnimationFrame(raf);
    offs.forEach(f => f()); observers.forEach(o => o.disconnect());
    timers.forEach(t => typeof t === "function" ? t() : clearTimeout(t));
    if (lenis) lenis.destroy();
    gsap.globalTimeline.getChildren().forEach(t => t.kill());
  };
}
