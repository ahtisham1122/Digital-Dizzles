/* Scroll-scrub hero: one continuous video plays as the visitor scrolls
   through the whole hero. Each beat's copy is given its own window of the
   overall scroll: it rises up from below into a settled, held position as
   its window opens, then eases up and out as the next beat's window
   begins. This mirrors the reference build's per-chapter sticky-pin
   layout (text physically enters from the bottom in normal document
   flow, holds, then is pushed away) but drives it continuously from
   scroll progress instead of separate sticky chapters, since here all
   four beats share one pinned video rather than four scene layers.
   The hero opens clean (video, no text) until the video itself reaches
   INTRO_TIME (the lens has opened) — converted to a scroll fraction once
   the video's real duration is known. Falls back to a static
   poster-backed layout per beat when prefers-reduced-motion is set (see
   home-hero.css). */
(function () {
  "use strict";

  var INTRO_TIME = 3.6;      // seconds into the video before any text shows (the lens opens around here)
  var REVEAL_FRACTION = 0.3; // fraction of each beat's own window spent rising in — bigger = more tied to scroll, less snappy
  var EXIT_FRACTION = 0.3;   // fraction of each beat's own window spent easing out
  var RISE_DISTANCE = 120;   // px the text travels while rising in / easing out — real distance, not a small nudge

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var journey = document.querySelector("[data-scrub]");
  if (!journey) return;

  var video = journey.querySelector("video");
  var veil = journey.querySelector(".scrub-veil");
  var beats = Array.prototype.slice.call(journey.querySelectorAll(".scrub-beat"));
  if (!video || beats.length === 0) return;

  var parts = beats.map(function (b) {
    return { beat: b, copy: b.querySelector(".scrub-copy"), label: b.querySelector(".scrub-label") };
  });

  function paintBeats(progress, introZone) {
    var n = parts.length;
    var usable = 1 - introZone;
    var leadBeat = null;
    var leadOpacity = -1;

    parts.forEach(function (part, i) {
      var start = introZone + (i / n) * usable;
      var end = introZone + ((i + 1) / n) * usable;
      var range = end - start;
      var enterEnd = start + range * REVEAL_FRACTION;
      var exitStart = end - range * EXIT_FRACTION;

      var opacity, y;
      if (progress <= start) {
        opacity = 0;
        y = RISE_DISTANCE;
      } else if (progress < enterEnd) {
        var tIn = (progress - start) / (enterEnd - start);
        opacity = tIn;
        y = RISE_DISTANCE * (1 - tIn);
      } else if (progress <= exitStart) {
        opacity = 1;
        y = 0;
      } else if (progress < end) {
        var tOut = (progress - exitStart) / (end - exitStart);
        opacity = 1 - tOut;
        y = -RISE_DISTANCE * tOut;
      } else {
        opacity = 0;
        y = -RISE_DISTANCE;
      }

      var transform = "translateY(" + y.toFixed(2) + "px)";
      if (part.copy) {
        part.copy.style.opacity = opacity;
        part.copy.style.transform = transform;
      }
      if (part.label) {
        part.label.style.opacity = opacity;
        part.label.style.transform = transform;
      }
      part.beat.style.pointerEvents = opacity > 0.5 ? "auto" : "none";

      if (opacity > leadOpacity) {
        leadOpacity = opacity;
        leadBeat = part.beat;
      }
    });

    if (veil && leadBeat) veil.classList.toggle("right", leadBeat.classList.contains("right"));
  }

  if (reduced) return; // posters only, no video fetch; all beats shown via the reduced-motion CSS fallback

  var isMobile = window.matchMedia("(max-width: 720px)").matches;
  var src = isMobile
    ? video.getAttribute("data-mobile") || video.getAttribute("data-desktop")
    : video.getAttribute("data-desktop");

  var source = document.createElement("source");
  source.src = src;
  source.type = "video/mp4";
  video.appendChild(source);
  video.load();

  var duration = 0;
  var seeking = false;
  var pendingTime = -1;

  video.addEventListener("loadedmetadata", function () {
    duration = video.duration || 0;
    onScroll();
  });

  video.addEventListener("seeked", function () {
    seeking = false;
    if (pendingTime >= 0) {
      var t = pendingTime;
      pendingTime = -1;
      requestSeek(t);
    }
  });

  function requestSeek(t) {
    if (seeking) {
      pendingTime = t;
      return;
    }
    if (Math.abs((video.currentTime || 0) - t) < 0.02) return;
    seeking = true;
    try {
      video.currentTime = t;
    } catch (e) {
      seeking = false;
    }
  }

  var raf = 0;
  function onScroll() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      if (!duration) return;
      var rect = journey.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      if (total <= 0) return;
      var progress = Math.min(Math.max(-rect.top / total, 0), 1);
      requestSeek(progress * Math.max(duration - 0.05, 0));
      var introZone = Math.min(0.9, INTRO_TIME / Math.max(duration - 0.05, 0.01));
      paintBeats(progress, introZone);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // iOS gesture priming: a first touch nudges the video so seeking is allowed.
  var primed = false;
  function prime() {
    if (primed) return;
    primed = true;
    if (video.readyState >= 1) {
      var p = video.play();
      if (p && p.then) p.then(function () { video.pause(); }).catch(function () {});
    }
    window.removeEventListener("touchstart", prime);
  }
  window.addEventListener("touchstart", prime, { passive: true });
})();
