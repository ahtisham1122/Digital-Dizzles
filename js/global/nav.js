/* Global nav: menu overlay open/close (clip-path wipe + body scroll lock,
   Menu/Close label + hamburger-to-X icon). The marquee hover strips are
   now static markup baked directly into partials/navbar.html at author
   time (not built here at runtime) so there is no JS string-building step
   left for a host asset minifier to mangle. */
(function () {
  "use strict";

  var toggle = document.querySelector(".sh-nav-toggle");
  var overlay = document.getElementById("sh-nav-overlay");
  if (!toggle || !overlay) return;

  var toggleLabel = toggle.querySelector(".sh-nav-toggle-label");
  var links = Array.prototype.slice.call(overlay.querySelectorAll(".sh-nav-overlay-link"));

  var open = false;
  var scrollY = 0;

  function setOpen(next) {
    if (open === next) return;
    open = next;
    overlay.classList.toggle("open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    overlay.setAttribute("aria-hidden", String(!open));
    toggleLabel.textContent = open ? "Close" : "Menu";
    document.documentElement.classList.toggle("sh-nav-locked", open);

    // Plain overflow:hidden resets the scroll position to 0 the moment it
    // is applied, which is why closing the menu used to drop the visitor
    // at the top of the page. Pinning the body at its current offset with
    // position:fixed freezes the page in place instead, then the real
    // scroll position is restored on close.
    if (open) {
      scrollY = window.scrollY || window.pageYOffset || 0;
      document.body.style.position = "fixed";
      document.body.style.top = -scrollY + "px";
      document.body.style.left = "0";
      document.body.style.right = "0";
    } else {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      window.scrollTo(0, scrollY);
    }
  }

  toggle.addEventListener("click", function () {
    setOpen(!open);
  });

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      setOpen(false);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (open && e.key === "Escape") setOpen(false);
  });
})();

/* Background music toggle. This is a plain multi-page site (full reloads,
   no SPA router), so "keeps playing across pages" is simulated: each page
   tries to autoplay on load and, via sessionStorage, resumes from roughly
   where the last page left off and stays muted if the visitor explicitly
   muted it. A real gapless handoff would need a persistent audio context
   (an SPA shell, or a service worker) — out of scope for a static site.
   Autoplay-with-sound on the very first load of a session is a browser
   policy call, not something a site can force; if it's blocked, this
   falls back to muted and the button starts it manually. */
(function () {
  "use strict";

  var btn = document.getElementById("sh-sound-toggle");
  var audio = document.getElementById("sh-bg-audio");
  if (!btn || !audio) return;

  var PLAYING_KEY = "sh-music-playing";
  var TIME_KEY = "sh-music-time";

  btn.addEventListener("click", function () {
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", function () {
    btn.classList.add("is-playing");
    btn.setAttribute("aria-pressed", "true");
    btn.setAttribute("aria-label", "Mute background music");
    sessionStorage.setItem(PLAYING_KEY, "1");
  });

  audio.addEventListener("pause", function () {
    btn.classList.remove("is-playing");
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-label", "Play background music");
    sessionStorage.setItem(PLAYING_KEY, "0");
  });

  // save playback position periodically and right before leaving the page,
  // so the next page can pick up close to where this one left off
  var lastSaved = 0;
  audio.addEventListener("timeupdate", function () {
    if (audio.currentTime - lastSaved > 2) {
      lastSaved = audio.currentTime;
      sessionStorage.setItem(TIME_KEY, String(audio.currentTime));
    }
  });
  window.addEventListener("pagehide", function () {
    sessionStorage.setItem(TIME_KEY, String(audio.currentTime));
  });

  var savedTime = parseFloat(sessionStorage.getItem(TIME_KEY));
  if (!isNaN(savedTime) && savedTime > 0) {
    audio.currentTime = savedTime;
  }

  // autoplay unless the visitor explicitly muted it on an earlier page
  if (sessionStorage.getItem(PLAYING_KEY) !== "0") {
    var p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(function () {
        // blocked by the browser's autoplay policy — leave it muted,
        // the visitor can start it with the button
      });
    }
  }
})();
