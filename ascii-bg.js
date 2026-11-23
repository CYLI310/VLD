/* =====================================================================
   ascii-bg.js — the drifting ASCII background
   ---------------------------------------------------------------------
   Draws a slow field of ASCII characters on a canvas pinned behind the
   page. It is decorative only: the canvas sits at z-index -1, is marked
   aria-hidden, and never receives clicks, so it cannot affect reading
   or interaction. If anything here fails the page is simply plain.

   Tuning knobs are in CONFIG right below. Set OPACITY lower for a
   fainter wash, or higher if you want it more obvious.
   ===================================================================== */
(function () {
  "use strict";

  var CONFIG = {
    OPACITY: 0.5,     // overall strength of the whole layer (0 = off, 1 = full)
    CELL: 17,         // pixel size of one character cell
    SPEED: 0.00016,   // how fast the field drifts
    FPS: 24           // frames per second (kept low on purpose — it is a background)
  };

  // Light characters first, heavy last. The field picks by "height".
  // Cells below THRESHOLD are left blank, which is what stops the layer
  // turning into a solid grid of dots and lets shapes read as characters.
  var RAMP = ".:-=+*o#%@";
  var THRESHOLD = 0.52;

  if (typeof document === "undefined") return;

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var canvas = document.createElement("canvas");
  canvas.id = "ascii-bg";
  canvas.setAttribute("aria-hidden", "true");
  var ctx = canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;   // no canvas support: leave the page plain

  function mount() {
    if (document.body) document.body.appendChild(canvas);
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);

  var cols = 0, rows = 0, dpr = 1;

  function readInk() {
    // Borrow the page's own muted colour so the layer follows light/dark mode.
    var v = getComputedStyle(document.documentElement).getPropertyValue("--muted");
    return (v && v.trim()) || "#8a8a8a";
  }
  var ink = readInk();

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = window.innerWidth, h = window.innerHeight;
    if (!w || !h) return;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    cols = Math.ceil(w / CONFIG.CELL) + 1;
    rows = Math.ceil(h / CONFIG.CELL) + 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = CONFIG.CELL + "px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.textBaseline = "top";
    ink = readInk();
  }

  /* Domain-warped sine waves: each sample point is nudged by another wave
     before being measured, which bends the straight bands into drifting
     contours. Cheap to compute and it never repeats on a tidy grid. */
  function field(x, y, t) {
    var px = x * 0.17 + t * 0.55;
    var py = y * 0.23 - t * 0.32;
    var wx = px + Math.sin(py * 0.7 + t * 0.9) * 1.3;
    var wy = py + Math.cos(px * 0.6 - t * 0.7) * 1.3;
    var v = (
      Math.sin(wx) * 0.6 +
      Math.sin(wy * 1.3) * 0.5 +
      Math.sin((wx + wy) * 0.45 + t * 0.4) * 0.45
    ) / 1.55;
    return (v + 1) / 2;   // → 0..1
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = ink;
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var v = field(x, y, t);
        if (v < THRESHOLD) continue;                       // leave it empty
        var k = (v - THRESHOLD) / (1 - THRESHOLD);          // 0..1 within the band
        var ch = RAMP.charAt(Math.min(RAMP.length - 1, Math.floor(k * RAMP.length)));
        ctx.globalAlpha = 0.12 + k * 0.62;                  // denser glyphs sit stronger
        ctx.fillText(ch, x * CONFIG.CELL, y * CONFIG.CELL);
      }
    }
    ctx.globalAlpha = 1;
  }

  var last = 0, frameGap = 1000 / CONFIG.FPS, running = true;

  function loop(now) {
    if (!running) return;
    if (now - last >= frameGap) {
      last = now;
      draw(now * CONFIG.SPEED);
    }
    window.requestAnimationFrame(loop);
  }

  function start() {
    resize();
    if (reduce) { draw(0); return; }   // one still frame, no motion
    running = true;
    window.requestAnimationFrame(loop);
  }

  window.addEventListener("resize", function () {
    resize();
    if (reduce) draw(0);
  }, { passive: true });

  // Stop burning cycles when the tab is in the background.
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      running = false;
    } else if (!reduce) {
      running = true;
      last = 0;
      window.requestAnimationFrame(loop);
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
