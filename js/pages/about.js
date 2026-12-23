/* About page: pinned story scrollytelling (GSAP + ScrollTrigger).
   Desktop (>=900px) only, and only when motion is allowed — see the
   .story-static CSS fallback for the reduced-motion / mobile case, which
   this script deliberately leaves untouched (no pin, no transform). */
(function () {
  "use strict";

  var storyEl = document.getElementById("storyScroll");
  if (!storyEl || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    storyEl.classList.add("story-static");
    return;
  }

  var stage = document.getElementById("storyStage");
  var track = document.getElementById("storyTrack");
  var hint = document.getElementById("storyHint");
  var progressFill = document.getElementById("storyProgressFill");
  var cards = Array.prototype.slice.call(track.querySelectorAll(".story-card"));
  var stills = Array.prototype.slice.call(stage.querySelectorAll(".story-still"));
  var tabs = Array.prototype.slice.call(stage.querySelectorAll(".story-tab"));
  var count = cards.length;

  function setActive(i) {
    stills.forEach(function (el, j) { el.classList.toggle("on", j === i); });
    cards.forEach(function (el, j) { el.classList.toggle("on", j === i); });
    tabs.forEach(function (b, j) { b.classList.toggle("on", j === i); });
  }

  tabs.forEach(function (b, i) {
    b.addEventListener("click", function () {
      var st = ScrollTrigger.getById("storyPin");
      if (!st) return;
      // land in the middle of that card's own dedicated scroll slot
      var y = st.start + ((i + 0.5) / count) * (st.end - st.start);
      window.scrollTo({ top: y, behavior: "smooth" });
    });
  });

  ScrollTrigger.matchMedia({
    "(min-width: 900px)": function () {
      var activeIndex = 0;
      setActive(0);
      hint.classList.add("show");

      ScrollTrigger.create({
        id: "storyPin",
        // trigger === pin target (#storyStage itself), the standard GSAP
        // pattern. Previously trigger was .story (a wrapper with its own
        // explicit CSS height) while a *different*, nested element
        // (#storyStage) got pinned — two independently authored distances
        // (the wrapper's CSS height vs. GSAP's own pin-spacer math) that
        // had to coincidentally agree, and didn't: after the last card,
        // there was still leftover scroll inside that CSS height with
        // nothing driving it, which read as dead space + a frozen/blank
        // panel. With trigger === pin, GSAP's spacer IS the only distance
        // that exists — nothing to fall out of sync with.
        trigger: stage,
        start: "top top",
        // exactly 5 dedicated viewport-height slots, one per card. Function
        // form so it's recalculated on resize instead of baked in once.
        end: function () { return "+=" + (window.innerHeight * count); },
        pin: true,
        pinSpacing: true,
        scrub: true,
        onUpdate: function (self) {
          if (self.progress > 0.01) hint.classList.remove("show");
          progressFill.style.width = (self.progress * 100) + "%";

          var idx = Math.min(count - 1, Math.floor(self.progress * count));
          if (idx === activeIndex) return;
          activeIndex = idx;
          setActive(idx);
        }
      });
    }
  });

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();

/* About page: hero collage (floating headline, parallax, drag, sticker upload). */
(function () {
  "use strict";

  var hero = document.getElementById("ahHero");
  if (!hero) return;

  var addBtn = document.getElementById("ahAdd");
  var fileInput = document.getElementById("ahFile");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- SPLIT HEADLINE INTO FLOATING LETTERS ---------- */
  /* walks text nodes so the orange .accent span is preserved */
  (function splitTitle() {
    var title = document.querySelector(".ah-title");
    if (!title) return;
    var i = 0;
    function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === Node.TEXT_NODE) {
          var frag = document.createDocumentFragment();
          Array.prototype.forEach.call(child.textContent, function (ch) {
            if (ch === " ") {
              frag.appendChild(document.createTextNode(" "));
              return;
            }
            var s = document.createElement("span");
            s.className = "ltr";
            s.style.setProperty("--i", i++);
            s.textContent = ch;
            frag.appendChild(s);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          split(child); // recurse into .accent
        }
      });
    }
    split(title);
  })();

  /* ---------- MOUSE PARALLAX (gentler than v1: max ~22px drift) ---------- */
  if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    var mx = 0, my = 0, tx = 0, ty = 0;
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
    });
    (function loop() {
      tx += (mx - tx) * 0.06;
      ty += (my - ty) * 0.06;
      document.querySelectorAll(".ah-item").forEach(function (el) {
        if (el.dataset.dragging) return;
        var d = parseFloat(el.dataset.depth || 0.5);
        el.style.translate = (-tx * 22 * d) + "px " + (-ty * 16 * d) + "px";
      });
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- DRAGGABLE ITEMS ---------- */
  function makeDraggable(el) {
    var startX, startY, origLeft, origTop;
    el.addEventListener("pointerdown", function (e) {
      if (e.target.classList.contains("peel")) return;
      el.dataset.dragging = "1";
      el.setPointerCapture(e.pointerId);
      var r = el.getBoundingClientRect();
      var hr = hero.getBoundingClientRect();
      el.style.left = (r.left - hr.left) + "px";
      el.style.top = (r.top - hr.top) + "px";
      el.style.right = "auto"; el.style.bottom = "auto";
      el.style.translate = "0 0";
      el.style.zIndex = 40;
      startX = e.clientX; startY = e.clientY;
      origLeft = parseFloat(el.style.left);
      origTop = parseFloat(el.style.top);
    });
    el.addEventListener("pointermove", function (e) {
      if (!el.dataset.dragging) return;
      el.style.left = origLeft + (e.clientX - startX) + "px";
      el.style.top = origTop + (e.clientY - startY) + "px";
    });
    el.addEventListener("pointerup", function () { delete el.dataset.dragging; });
    el.addEventListener("pointercancel", function () { delete el.dataset.dragging; });
  }
  document.querySelectorAll(".ah-item").forEach(makeDraggable);

  /* ---------- ADD YOUR STICKER (popup: drag-and-drop or select) ---------- */
  var modal = document.getElementById("ahModal");
  var modalClose = document.getElementById("ahModalClose");
  var modalBackdrop = document.getElementById("ahModalBackdrop");
  var dropzone = document.getElementById("ahDropzone");
  var selectBtn = document.getElementById("ahSelectBtn");

  function openModal() { modal.hidden = false; }
  function closeModal() { modal.hidden = true; dropzone.classList.remove("drag"); }

  addBtn.addEventListener("click", openModal);
  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  selectBtn.addEventListener("click", function () { fileInput.click(); });

  ["dragenter", "dragover"].forEach(function (evt) {
    dropzone.addEventListener(evt, function (e) {
      e.preventDefault();
      dropzone.classList.add("drag");
    });
  });
  ["dragleave", "dragend"].forEach(function (evt) {
    dropzone.addEventListener(evt, function () { dropzone.classList.remove("drag"); });
  });
  dropzone.addEventListener("drop", function (e) {
    e.preventDefault();
    dropzone.classList.remove("drag");
    var file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) placeSticker(file);
  });

  /* stickers spawn ONLY in the clear bands so they never bury the headline */
  var spawnZones = [
    { left: [8, 60], top: [8, 20] },   // top band
    { left: [8, 60], top: [68, 80] }   // bottom band
  ];

  function placeSticker(file) {
    if (!file.type.startsWith("image/")) return;
    if (file.size > 8 * 1024 * 1024) { alert("Max 8MB image, editor rules."); return; }

    var url = URL.createObjectURL(file);
    var zone = spawnZones[Math.floor(Math.random() * spawnZones.length)];
    var left = zone.left[0] + Math.random() * (zone.left[1] - zone.left[0]);
    var top = zone.top[0] + Math.random() * (zone.top[1] - zone.top[0]);
    var rot = (Math.random() * 10 - 5).toFixed(1);

    var item = document.createElement("div");
    item.className = "ah-item pop";
    item.dataset.depth = (0.6 + Math.random() * 0.4).toFixed(2);
    item.style.left = left + "%";
    item.style.top = top + "%";
    item.style.rotate = rot + "deg";
    item.innerHTML =
      '<div class="ah-sticker">' +
        '<img src="' + url + '" alt="Visitor sticker">' +
        '<span class="peel" title="Remove">×</span>' +
      "</div>";

    item.querySelector(".peel").addEventListener("click", function (e) {
      e.stopPropagation();
      URL.revokeObjectURL(url);
      item.remove();
    });

    hero.appendChild(item);
    makeDraggable(item);
    closeModal();
  }

  fileInput.addEventListener("change", function () {
    var file = fileInput.files[0];
    if (file) placeSticker(file);
    fileInput.value = "";
  });
})();
