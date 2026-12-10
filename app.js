/* ============ CONFIGURACION ============
   Música de fondo: suena en bucle desde que ella toca el candado, sin pausarse mientras navega.
   youtubeId: ID del video de YouTube (lo que va después de youtu.be/ o de v= en el link).
   musicFile: alternativa más segura, un archivo propio (assets/audio/cancion.mp3). Si hay youtubeId, se usa YouTube.
   Si no hay ninguno, no suena nada y el botón de sonido no aparece. */
const CONFIG = {
  youtubeId: "WBXncmnxmAg",
  musicFile: "assets/audio/cancion.mp3",
  volume: 0.6
};

(function () {
  "use strict";
  var EDIT = new URLSearchParams(location.search).has("edit");
  if (EDIT) document.body.classList.add("edit");

  var chapters = Array.prototype.slice.call(document.querySelectorAll(".chapter"));
  var bar = document.getElementById("bar");
  var nextBtn = document.getElementById("nextBtn");
  var toast = document.getElementById("toast");
  var ci = -1, lines = [], li = 0, blocked = false, autoNext = false, toastTimer = null;
  var batsFound = 0, totalBats = document.querySelectorAll(".bat").length;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- fotos: si no existe el archivo, se oculta (o se marca en modo ?edit) ---------- */
  document.querySelectorAll(".polaroid").forEach(function (fig) {
    var img = fig.querySelector("img");
    if (!img) return;
    function miss() { fig.classList.add("missing"); if (!EDIT) fig.hidden = true; refreshGalleries(); }
    img.addEventListener("error", miss);
    if (img.complete && img.naturalWidth === 0) miss();
  });
  function refreshGalleries() {
    document.querySelectorAll(".gallery").forEach(function (g) {
      var vis = Array.prototype.some.call(g.querySelectorAll(".polaroid"), function (p) { return !p.hidden; });
      g.classList.toggle("empty", !vis && !EDIT);
      if (!vis && !EDIT) g.hidden = true;
    });
  }

  /* ---------- música de fondo ---------- */
  var soundBtn = document.getElementById("soundBtn");
  var bgm = null, yt = null, ytReady = false, wantPlay = false, musicOn = false, muted = false;
  var hasMusic = !!(CONFIG.youtubeId || CONFIG.musicFile);

  function applyMute() {
    soundBtn.classList.toggle("off", muted);
    try {
      if (bgm) bgm.muted = muted;
      if (yt && ytReady) { if (muted) yt.mute(); else yt.unMute(); }
    } catch (e) {}
  }
  function fadeIn(el) {
    if (reduced) { el.volume = CONFIG.volume; return; }
    var v = 0; el.volume = 0;
    var t = setInterval(function () { v += 0.04; if (v >= CONFIG.volume) { v = CONFIG.volume; clearInterval(t); } el.volume = v; }, 120);
  }

  if (CONFIG.youtubeId) {
    // el reproductor se prepara al cargar la página; así "play" se llama directo dentro del toque de ella
    window.onYouTubeIframeAPIReady = function () {
      try {
        yt = new YT.Player("ytHost", {
          height: "2", width: "2", videoId: CONFIG.youtubeId,
          playerVars: { loop: 1, playlist: CONFIG.youtubeId, controls: 0, playsinline: 1, rel: 0, modestbranding: 1 },
          events: {
            onReady: function (e) {
              ytReady = true; e.target.setVolume(Math.round(CONFIG.volume * 100)); applyMute();
              if (wantPlay) e.target.playVideo();
            },
            onStateChange: function (e) { if (e.data === 0) { e.target.seekTo(0); e.target.playVideo(); } },
            onError: function () { soundBtn.hidden = true; }
          }
        });
      } catch (err) { soundBtn.hidden = true; }
    };
    var tag = document.createElement("script"); tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
    soundBtn.hidden = false;
  } else if (CONFIG.musicFile) {
    bgm = new Audio(); bgm.loop = true; bgm.preload = "auto";
    bgm.addEventListener("error", function () { soundBtn.hidden = true; });
    bgm.src = CONFIG.musicFile;
    soundBtn.hidden = false;
  }

  function startMusic() {
    if (!hasMusic || musicOn) return; musicOn = true; wantPlay = true;
    try {
      if (CONFIG.youtubeId) { if (yt && ytReady) yt.playVideo(); }
      else if (bgm) { var p = bgm.play(); fadeIn(bgm); if (p && p.catch) p.catch(function () { soundBtn.hidden = true; }); }
    } catch (e) {}
  }
  soundBtn.addEventListener("click", function () { muted = !muted; applyMute(); });

  /* ---------- navegación ---------- */
  function go(i) {
    if (i >= chapters.length) return;
    chapters.forEach(function (c) { c.classList.remove("is-current"); });
    ci = i;
    var c = chapters[ci];
    c.classList.add("is-current");
    document.body.classList.toggle("paper", c.dataset.theme === "paper");
    lines = Array.prototype.slice.call(c.querySelectorAll(".ln"));
    li = 0; blocked = false;
    window.scrollTo({ top: 0, behavior: "auto" });
    var isCover = c.hasAttribute("data-cover");
    bar.hidden = isCover;
    if (c.hasAttribute("data-final") && batsFound >= totalBats && totalBats > 0) {
      c.querySelector(".bats-note").hidden = false;
    }
    if (!isCover) setTimeout(reveal, reduced ? 0 : 450);
    updateBtn();
  }

  function remaining() {
    for (var k = li; k < lines.length; k++) if (!lines[k].hidden) return true;
    return false;
  }

  function reveal() {
    while (li < lines.length && lines[li].hidden) li++;
    if (li >= lines.length) { updateBtn(); return; }
    var el = lines[li++];
    el.classList.add("show");
    autoNext = el.hasAttribute("data-auto");
    if (el.hasAttribute("data-gate")) blocked = true;
    if (autoNext) setTimeout(reveal, reduced ? 0 : 2000);
    setTimeout(function () {
      var r = el.getBoundingClientRect();
      if (r.bottom > window.innerHeight - 120) {
        window.scrollBy({ top: r.bottom - window.innerHeight + 140, behavior: reduced ? "auto" : "smooth" });
      }
    }, 60);
    updateBtn();
  }

  function updateBtn() {
    var c = chapters[ci];
    if (!c || c.hasAttribute("data-cover")) return;
    var more = remaining();
    var last = ci === chapters.length - 1;
    if (autoNext) { bar.hidden = true; return; }
    if (blocked) { nextBtn.disabled = true; nextBtn.textContent = "..."; bar.hidden = false; return; }
    nextBtn.disabled = false;
    if (more) { nextBtn.textContent = "Continuar"; bar.hidden = false; }
    else if (!last) { nextBtn.textContent = "Siguiente página"; bar.hidden = false; }
    else { bar.hidden = true; }
  }

  function release() { blocked = false; updateBtn(); }

  nextBtn.addEventListener("click", function () {
    if (blocked) return;
    if (remaining()) reveal(); else go(ci + 1);
  });
  document.getElementById("openBtn").addEventListener("click", function () { startMusic(); go(1); });
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && ci > 0 && e.target === document.body) { e.preventDefault(); nextBtn.click(); }
  });

  /* ---------- interacciones ---------- */
  // cap 1: elegir
  var choice = document.querySelector(".choice");
  choice.querySelectorAll(".choice-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      if (choice.classList.contains("done")) return;
      b.classList.add("picked");
      choice.classList.add("done");
      choice.querySelector(".choice-reply").hidden = false;
      release();
      setTimeout(reveal, reduced ? 0 : 900);
    });
  });

  // foto con blur
  document.querySelectorAll(".polaroid.reveal").forEach(function (f) {
    f.addEventListener("click", function () {
      f.classList.remove("blurred");
      var cap = f.querySelector("figcaption");
      if (cap) cap.textContent = "17 de octubre";
    });
  });

  // cartas
  document.querySelectorAll(".dream").forEach(function (d) {
    d.addEventListener("click", function () { d.classList.toggle("flipped"); });
  });

  // checklist
  document.querySelectorAll(".checklist button").forEach(function (b) {
    b.addEventListener("click", function () { b.classList.toggle("done"); });
  });

  // murciélagos
  document.querySelectorAll(".bat").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!b.classList.contains("found")) { b.classList.add("found"); batsFound++; }
      say(b.dataset.msg);
    });
  });
  function say(msg) {
    toast.textContent = msg; toast.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("on"); }, 3200);
  }

  // corazón: vuelve al inicio de todo
  document.getElementById("heartBtn").addEventListener("click", function () {
    document.querySelectorAll(".ln.show").forEach(function (l) { l.classList.remove("show"); });
    choice.classList.remove("done");
    choice.querySelectorAll(".choice-btn").forEach(function (b) { b.classList.remove("picked"); });
    choice.querySelector(".choice-reply").hidden = true;
    candleBox.classList.remove("out");
    document.querySelectorAll(".dream").forEach(function (d) { d.classList.remove("flipped"); });
    document.querySelectorAll(".checklist button").forEach(function (b) { b.classList.remove("done"); });
    document.querySelectorAll(".polaroid.reveal").forEach(function (f) {
      f.classList.add("blurred");
      var cap = f.querySelector("figcaption"); if (cap) cap.textContent = "toca la foto";
    });
    document.querySelectorAll(".bat").forEach(function (b) { b.classList.remove("found"); });
    document.querySelector(".bats-note").hidden = true;
    batsFound = 0; autoNext = false; blocked = false;
    go(0);
  });

  // vela
  var candleBox = document.querySelector(".candle-box");
  document.querySelector(".blow").addEventListener("click", function () {
    candleBox.classList.add("out");
    sparkle();
    release();
    setTimeout(reveal, reduced ? 0 : 1100);
  });

  /* ---------- destellos ---------- */
  var canvas = document.getElementById("sparks"), ctx = canvas.getContext("2d"), parts = [], raf = null;
  function fit() { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; }
  fit(); addEventListener("resize", fit);
  function sparkle() {
    if (reduced) return;
    var colors = ["#ff5fa8", "#ffb3d6", "#b9a3ff", "#fff1b8"];
    var r = candleBox.getBoundingClientRect();
    var ox = (r.left + r.width / 2) * devicePixelRatio, oy = (r.top + 30) * devicePixelRatio;
    for (var k = 0; k < 90; k++) {
      var ang = Math.random() * Math.PI * 2, sp = (1 + Math.random() * 5) * devicePixelRatio;
      parts.push({ x: ox, y: oy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 2 * devicePixelRatio, life: 60 + Math.random() * 50,
        c: colors[k % colors.length], s: (2 + Math.random() * 3) * devicePixelRatio });
    }
    if (!raf) loop();
  }
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts = parts.filter(function (p) { return p.life > 0; });
    parts.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.07 * devicePixelRatio; p.life--;
      ctx.globalAlpha = Math.max(p.life / 60, 0); ctx.fillStyle = p.c;
      ctx.fillRect(p.x, p.y, p.s, p.s);
    });
    ctx.globalAlpha = 1;
    raf = parts.length ? requestAnimationFrame(loop) : null;
    if (!parts.length) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  // modo edición: ?edit&c=3 salta al capítulo y muestra todo
  var q = new URLSearchParams(location.search);
  if (q.has("c")) {
    go(parseInt(q.get("c"), 10));
    if (q.has("all")) { lines.forEach(function (l) { if (!l.hidden) l.classList.add("show"); }); li = lines.length; blocked = false; updateBtn(); }
  }
})();
