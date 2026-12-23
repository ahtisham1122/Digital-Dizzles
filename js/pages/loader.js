/* Homepage boot loader animation. Whether this runs at all is decided
   before first paint by the inline script in index.html (session-once via
   sessionStorage, skipped entirely under prefers-reduced-motion) — that
   script either leaves html.sh-loading in place for this file to animate,
   or deletes #site-loader outright before this ever loads. Either way this
   file starts by checking, so it never fights that decision.

   The progress bar's timer is just the FEEL of the render; it must not
   reach 100% before the real page (in particular the scroll-scrub hero
   video) has actually finished loading, or the reveal underneath would
   show an unfinished hero. So the simulated bar runs its normal course,
   but if the real page/video are not ready yet when it would complete, it
   parks near the end and keeps checking each frame instead of finishing —
   a safety timeout still forces completion eventually so a failed asset
   can never wedge the loader open forever. */
(function () {
  "use strict";

  var loader = document.getElementById("site-loader");
  if (!loader || !document.documentElement.classList.contains("sh-loading")) return;

  var main = document.getElementById("top");
  if (main) main.setAttribute("aria-hidden", "true");

  var ruler = document.getElementById("loaderRuler");
  for (var i = 0; i < 41; i++) ruler.appendChild(document.createElement("i"));

  var barFill = document.getElementById("loaderBarFill");
  var pctBig = document.getElementById("loaderPctBig");
  var framesEl = document.getElementById("loaderFrames");
  var estEl = document.getElementById("loaderEst");
  var playhead = document.getElementById("loaderPlayhead");

  var TOTAL_FRAMES = 2400;
  var DURATION = 6000; // ms, the progress bar's simulated fill
  var START_DELAY = 700; // ms, lets the monitor rise + HUD/content fade in first
  var FINISH_HOLD = 500; // ms pause at 100% before the screen turns off
  var FADE_OFF = 700; // ms, matches the CSS transition on #site-loader.sh-loader-off
  var HOLD_PCT = 99; // parked here if the real page/video are not ready yet
  var SAFETY_EXTRA = 4000; // ms of extra grace beyond DURATION before forcing completion regardless

  var video = document.querySelector("[data-scrub] video");
  var pageLoaded = document.readyState === "complete";
  var videoReady = !video || video.readyState >= 2; // HAVE_CURRENT_DATA
  if (!pageLoaded) window.addEventListener("load", function () { pageLoaded = true; }, { once: true });
  if (video && !videoReady) video.addEventListener("loadeddata", function () { videoReady = true; }, { once: true });

  var startTime = null;

  function easeProgress(t) {
    var eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    var stutter = Math.sin(t * 27) * 0.012 * (1 - t);
    return Math.min(1, Math.max(0, eased + stutter));
  }

  function paint(p) {
    var pct = Math.round(p * 100);
    barFill.style.width = (p * 100).toFixed(1) + "%";
    pctBig.textContent = pct + "%";
    framesEl.textContent = Math.round(p * TOTAL_FRAMES) + "/" + TOTAL_FRAMES;
    playhead.style.left = 1 + p * 97 + "%";
  }

  function finish() {
    framesEl.textContent = TOTAL_FRAMES + "/" + TOTAL_FRAMES;
    estEl.textContent = "0:00";
    setTimeout(function () {
      loader.classList.add("sh-loader-off");
      setTimeout(dismiss, FADE_OFF);
    }, FINISH_HOLD);
  }

  function dismiss() {
    document.documentElement.classList.remove("sh-loading");
    if (main) main.removeAttribute("aria-hidden");
    if (loader.parentNode) loader.parentNode.removeChild(loader);
  }

  function tick(now) {
    if (!startTime) startTime = now;
    var elapsed = now - startTime;
    var t = Math.min(1, elapsed / DURATION);

    if (t < 1) {
      paint(easeProgress(t));
      var secsLeft = Math.ceil((1 - t) * (DURATION / 1000));
      estEl.textContent = "0:" + (secsLeft < 10 ? "0" + secsLeft : secsLeft);
      requestAnimationFrame(tick);
      return;
    }

    var ready = pageLoaded && videoReady;
    var forceReady = elapsed - DURATION > SAFETY_EXTRA;

    if (ready || forceReady) {
      paint(1);
      finish();
    } else {
      paint(HOLD_PCT / 100);
      estEl.textContent = "0:00";
      requestAnimationFrame(tick);
    }
  }

  setTimeout(function () {
    requestAnimationFrame(tick);
  }, START_DELAY);
})();
