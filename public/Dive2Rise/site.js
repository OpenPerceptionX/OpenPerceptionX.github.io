(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ICON_PLAY = '<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 16 16"><path d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z"/></svg>';

  // lazy video sources: <video data-src>
  const load = (v) => { if (v.dataset.src && !v.src) { v.src = v.dataset.src; v.load(); } };

  // reveal on scroll
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -12% 0px" });
  $$(".rv").forEach((el) => io.observe(el));

  // autoplay videos marked .auto while visible
  const vio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { load(v); if (!reduce && !v.dataset.paused) v.play().catch(() => {}); }
    else v.pause();
  }), { threshold: 0.35 });
  $$("video.auto").forEach((v) => vio.observe(v));

  // hero: "Mirrored" tag while the montage plays its mirrored part (data-mirror = start in s, to the end)
  const hv = $(".hero-bg video"), htag = $("#heroTag");
  if (hv && htag && hv.dataset.mirror) {
    const from = parseFloat(hv.dataset.mirror);
    const show = (t) => htag.classList.toggle("on", t >= from - 0.02);
    if ("requestVideoFrameCallback" in hv) {
      const cb = (_, m) => { show(m.mediaTime); hv.requestVideoFrameCallback(cb); };
      hv.requestVideoFrameCallback(cb);
    } else hv.addEventListener("timeupdate", () => show(hv.currentTime));
  }

  // play/pause buttons next to a video
  $$(".vbtn").forEach((b) => {
    const v = b.parentElement.querySelector("video");
    const sync = () => { b.innerHTML = v.paused ? ICON_PLAY : ICON_PAUSE; b.setAttribute("aria-label", v.paused ? "Play the video" : "Pause the video"); };
    v.addEventListener("play", sync); v.addEventListener("pause", sync); sync();
    b.addEventListener("click", () => { if (v.paused) { delete v.dataset.paused; load(v); v.play(); } else { v.dataset.paused = 1; v.pause(); } });
  });

  // nav: explore menu; transparent over the hero
  const btn = $("#exploreBtn"), menu = $("#exploreMenu");
  btn.addEventListener("click", (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute("aria-expanded", !menu.hidden); });
  document.addEventListener("click", () => { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); });
  const nav = $(".nav");
  const navTop = () => nav.classList.toggle("top", scrollY < 40);
  addEventListener("scroll", navTop, { passive: true }); navTop();

  // highlights carousel: one card plays at a time, pager shows progress, auto-advance
  const track = $("#hlTrack");
  if (track) {
    const cards = $$(".hcard", track), pager = $("#hlPager"), pbtn = $("#hlPlay");
    let cur = 0, auto = !reduce, visible = false;
    cards.forEach((_, i) => {
      const d = document.createElement("button");
      d.type = "button"; d.className = "dot"; d.innerHTML = "<i></i>";
      d.setAttribute("aria-label", `Highlight ${i + 1} of ${cards.length}`);
      d.addEventListener("click", () => go(i, true));
      pager.appendChild(d);
    });
    const dots = $$(".dot", pager);
    const vids = cards.map((c) => $("video", c));
    function go(i, scroll) {
      cur = (i + cards.length) % cards.length;
      dots.forEach((d, k) => { d.classList.toggle("on", k === cur); d.style.setProperty("--p", 0); });
      vids.forEach((v, k) => { if (k !== cur) v.pause(); });
      const v = vids[cur]; load(v); v.currentTime = 0;
      if (visible && auto) v.play().catch(() => {});
      if (scroll) track.scrollTo({ left: cards[cur].offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: reduce ? "auto" : "smooth" });
    }
    vids.forEach((v, k) => {
      v.addEventListener("timeupdate", () => { if (k === cur && v.duration) dots[k].style.setProperty("--p", v.currentTime / v.duration); });
      v.addEventListener("ended", () => { if (k === cur && auto) go(cur + 1, true); });
    });
    let st;
    track.addEventListener("scroll", () => {
      clearTimeout(st);
      st = setTimeout(() => {
        const x = track.scrollLeft + track.clientWidth / 2;
        const i = cards.reduce((b, c, k) => Math.abs(c.offsetLeft + c.clientWidth / 2 - x) < Math.abs(cards[b].offsetLeft + cards[b].clientWidth / 2 - x) ? k : b, 0);
        if (i !== cur) go(i, false);
      }, 120);
    }, { passive: true });
    const syncBtn = () => { pbtn.innerHTML = auto ? ICON_PAUSE : ICON_PLAY; pbtn.setAttribute("aria-label", auto ? "Pause highlights" : "Play highlights"); };
    pbtn.addEventListener("click", () => { auto = !auto; syncBtn(); auto ? vids[cur].play() : vids[cur].pause(); });
    syncBtn();
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { load(vids[cur]); if (auto) vids[cur].play().catch(() => {}); } else vids[cur].pause();
    }, { threshold: 0.3 }).observe(track);
    go(0, false);
  }

  // gallery arrows
  const gal = $("#gal");
  if (gal) {
    const [prev, next] = $$("#galArrows .arrow");
    const step = () => gal.querySelector(".gcard").clientWidth + 20;
    const sync = () => { prev.disabled = gal.scrollLeft < 8; next.disabled = gal.scrollLeft + gal.clientWidth > gal.scrollWidth - 8; };
    prev.addEventListener("click", () => gal.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => gal.scrollBy({ left: step(), behavior: "smooth" }));
    gal.addEventListener("scroll", sync, { passive: true }); addEventListener("resize", sync); sync();
  }

  // web demo: iframe on demand
  const start = $("#demoStart");
  if (start) {
    const box = $("#demoBox");
    start.addEventListener("click", () => {
      // module scripts, fetch and WebAssembly do not run from file://
      if (location.protocol === "file:") { $("#demoMsg").hidden = false; start.hidden = true; return; }
      const f = document.createElement("iframe");
      f.src = box.dataset.demo; f.title = "K1 goalkeeper web demo"; f.allow = "fullscreen";
      const stop = document.createElement("button");
      stop.className = "demo-stop"; stop.type = "button"; stop.textContent = "Stop";
      stop.addEventListener("click", () => { f.remove(); stop.remove(); start.hidden = false; });
      box.append(f, stop); start.hidden = true;
    });
  }

  // video summary: attach the source once it comes near the screen
  const vsum = $(".vsum video");
  if (vsum) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { load(vsum); o.disconnect(); } }, { rootMargin: "400px 0px" }).observe(vsum);

  // film dialog
  const film = $("#film"), filmV = $("#filmV");
  $$("[data-film]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault(); load(filmV); film.showModal(); filmV.currentTime = 0; filmV.play().catch(() => {});
  }));
  $("#filmX").addEventListener("click", () => film.close());
  film.addEventListener("close", () => filmV.pause());
  film.addEventListener("click", (e) => { if (e.target === film) film.close(); });

  // copy bibtex
  const cb = $("#copyBib");
  cb.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("#bib").textContent); cb.textContent = "Copied"; } catch { cb.textContent = "Select and copy"; }
    setTimeout(() => (cb.textContent = "Copy BibTeX"), 1800);
  });
})();
