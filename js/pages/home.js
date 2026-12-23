/* Home page: work deck auto-slider, gravity pills (Matter.js), experience
   playhead, FAQ accordion. (FAQ logic moved here from the old shared.js —
   the #faq element only ever existed on this page.) */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- work deck: continuous looping slider with left/right buttons ----
  var rail = document.getElementById("deck-rail");
  var deck = document.getElementById("deck");
  var deckPrev = document.getElementById("deck-prev");
  var deckNext = document.getElementById("deck-next");
  if (rail && deck) {
    var originalCards = Array.prototype.slice.call(deck.children);
    originalCards.forEach(function (card) {
      var clone = card.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      Array.prototype.forEach.call(clone.querySelectorAll("a, button, [tabindex]"), function (el) {
        el.setAttribute("tabindex", "-1");
      });
      deck.appendChild(clone);
    });

    var gapPx = function () {
      var g = getComputedStyle(deck).columnGap || getComputedStyle(deck).gap;
      return parseFloat(g) || 0;
    };
    var cardStep = function () {
      return originalCards[0].getBoundingClientRect().width + gapPx();
    };

    var setWidth = 0;
    var measure = function () {
      var gap = gapPx();
      setWidth = originalCards.reduce(function (sum, card) {
        return sum + card.getBoundingClientRect().width + gap;
      }, 0);
    };
    measure();
    window.addEventListener("resize", measure);

    var pos = 0;
    var paused = false;
    var speed = 36; // px per second

    var render = function () {
      deck.style.transform = "translateX(" + -pos + "px)";
    };

    var jump = function (dir) {
      pos += dir * cardStep();
      pos = ((pos % setWidth) + setWidth) % setWidth;
      render();
    };

    if (deckNext) deckNext.addEventListener("click", function () { jump(1); });
    if (deckPrev) deckPrev.addEventListener("click", function () { jump(-1); });
    rail.addEventListener("mouseenter", function () { paused = true; });
    rail.addEventListener("mouseleave", function () { paused = false; });
    rail.addEventListener("focusin", function () { paused = true; });
    rail.addEventListener("focusout", function () { paused = false; });

    if (!reduced) {
      var lastTime = null;
      var frame = function (now) {
        if (lastTime === null) lastTime = now;
        var dt = (now - lastTime) / 1000;
        lastTime = now;
        if (!paused) {
          pos += speed * dt;
          if (pos >= setWidth) pos -= setWidth;
          render();
        }
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }
  }

  // ---- logo strips: orange row revealed in a circle around the cursor ----
  Array.prototype.forEach.call(document.querySelectorAll(".sh-logos"), function (logos) {
    logos.addEventListener("pointermove", function (e) {
      var rect = logos.getBoundingClientRect();
      logos.style.setProperty("--sh-logos-x", (e.clientX - rect.left) + "px");
      logos.style.setProperty("--sh-logos-y", (e.clientY - rect.top) + "px");
      logos.classList.add("sh-logos-active");
    });
    logos.addEventListener("pointerleave", function () {
      logos.classList.remove("sh-logos-active");
    });
  });

  // ---- gravity pills ----
  var panel = document.getElementById("gravity");
  if (panel) {
    var services = [
      ["Video Editing", "bone"], ["Color Grading", "bone"], ["Sound Design", "bone"],
      ["Motion Design", "bone"], ["AI Videos", "bone"], ["UGC Videos", "bone"],
      ["Event Highlights", "bone"], ["Product Ads", "bone"], ["Cinematic Trailers", "bone"],
      ["Premiere Pro", "bone"], ["After Effects", "bone"], ["DaVinci Resolve", "bone"],
      ["Higgsfield", "bone"], ["Claude", "bone"], ["Notion", "bone"],
      ["Google Drive", "bone"], ["Upwork", "bone"],
      ["SCO", "ink"], ["Ishtudio", "ink"], ["Digital Dizzles", "ink"],
      ["GDSC", "ink"], ["Marlas Fashions", "ink"], ["JCB", "ink"],
      ["Cisco", "ink"], ["Wally", "ink"], ["4PXP", "ink"],
      ["HOS", "ink"], ["FN TV", "ink"], ["Virtual University", "ink"],
      ["One World Relief", "ink"], ["YouTubers", "ink"], ["Content Creators", "ink"]
    ];

    for (var si = services.length - 1; si > 0; si--) {
      var sj = Math.floor(Math.random() * (si + 1));
      var tmp = services[si]; services[si] = services[sj]; services[sj] = tmp;
    }

    var pills = services.map(function (s, i) {
      var el = document.createElement("span");
      el.className = "sh-pill " + s[1];
      el.textContent = s[0];
      var col = i % 6, row = Math.floor(i / 6);
      el.style.transform =
        "translate(" + (8 + col * 16) + "%, " + (82 - row * 16) + "%) rotate(" + (((i % 7) - 3) * 6) + "deg)";
      panel.appendChild(el);
      return el;
    });

    if (!reduced && window.Matter) {
      var started = false;
      var io = new IntersectionObserver(function (entries) {
        var hit = entries.some(function (e) { return e.isIntersecting; });
        if (!hit || started) return;
        started = true;
        io.disconnect();
        startPhysics();
      }, { threshold: 0.25 });
      io.observe(panel);
    }

    function startPhysics() {
      var M = window.Matter;
      var rect = panel.getBoundingClientRect();
      var W = rect.width, H = rect.height;
      var engine = M.Engine.create({ gravity: { x: 0, y: 1.15, scale: 0.001 } });
      var wall = 200;
      M.Composite.add(engine.world, [
        M.Bodies.rectangle(W / 2, H + wall / 2, W + wall * 2, wall, { isStatic: true }),
        M.Bodies.rectangle(-wall / 2, H / 2, wall, H * 3, { isStatic: true }),
        M.Bodies.rectangle(W + wall / 2, H / 2, wall, H * 3, { isStatic: true })
      ]);
      var bodies = pills.map(function (el, i) {
        var w = el.offsetWidth || 120, h = el.offsetHeight || 40;
        var x = (W / (pills.length + 1)) * (i + 1);
        var y = -80 - (i % 5) * 90;
        return M.Bodies.rectangle(x, y, w, h, {
          chamfer: { radius: h / 2 }, restitution: 0.35, friction: 0.4,
          angle: ((i % 7) - 3) * 0.12
        });
      });
      M.Composite.add(engine.world, bodies);

      var mouse = M.Mouse.create(panel);
      var mc = M.MouseConstraint.create(engine, {
        mouse: mouse, constraint: { stiffness: 0.12, render: { visible: false } }
      });
      M.Composite.add(engine.world, mc);
      if (mouse.mousewheel) {
        mouse.element.removeEventListener("wheel", mouse.mousewheel);
      }

      var runner = M.Runner.create();
      M.Runner.run(runner, engine);

      (function paint() {
        bodies.forEach(function (b, i) {
          var el = pills[i];
          var w = el.offsetWidth, h = el.offsetHeight;
          el.style.transform =
            "translate(" + (b.position.x - w / 2) + "px, " + (b.position.y - h / 2) + "px) rotate(" + b.angle + "rad)";
        });
        requestAnimationFrame(paint);
      })();
    }
  }

  // ---- experience playhead ----
  var track = document.getElementById("xp-track");
  var head = document.getElementById("xp-playhead");
  if (track && head && !reduced) {
    var raf2 = 0;
    var onScroll2 = function () {
      cancelAnimationFrame(raf2);
      raf2 = requestAnimationFrame(function () {
        var rect = track.getBoundingClientRect();
        var vh = window.innerHeight;
        var start = vh * 0.8;
        var end = vh * 0.1 - rect.height;
        var p = Math.min(Math.max((rect.top - start) / (end - start), 0), 1);
        head.style.transform = "translateX(" + (p * (track.clientWidth - 2)) + "px)";
      });
    };
    window.addEventListener("scroll", onScroll2, { passive: true });
    window.addEventListener("resize", onScroll2);
    onScroll2();
  }

  // ---- FAQ bubbles ----
  var faq = document.getElementById("faq");
  if (faq) {
    var bubbles = faq.querySelectorAll(".sh-bubble");
    bubbles.forEach(function (b) {
      var btn = b.querySelector("button");
      if (!btn) return;
      btn.addEventListener("click", function () {
        var isOpen = b.classList.contains("open");
        bubbles.forEach(function (o) { o.classList.remove("open"); });
        if (!isOpen) b.classList.add("open");
      });
    });
  }
})();
