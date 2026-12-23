/* The Practice Suite: four vanilla-JS editing games sharing one root. */
(function () {
  "use strict";

  var root = document.getElementById("game-root");
  if (!root) return;

  var tabs = document.querySelectorAll(".sh-gtab");
  var current = { teardown: null };

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("on"); });
      tab.classList.add("on");
      mount(tab.getAttribute("data-game"));
    });
  });

  function mount(id) {
    if (current.teardown) current.teardown();
    current.teardown = null;
    root.innerHTML = "";
    if (id === "cut") current.teardown = cutRoom(root);
    if (id === "beat") current.teardown = beatSync(root);
    if (id === "hunt") current.teardown = frameHunt(root);
    if (id === "grade") current.teardown = shotGrader(root);
  }

  function getBest(key) {
    var b = Number(localStorage.getItem(key) || 0);
    return isNaN(b) ? 0 : b;
  }

  function hud(items) {
    return '<div class="hud">' + items.map(function (it) {
      return "<span" + (it.combo ? ' class="combo"' : "") + ">" + it.label + " <b>" + it.value + "</b></span>";
    }).join("") + "</div>";
  }

  /* ================= Cut Room ================= */
  function cutRoom(el) {
    var ROUND = 45;
    var state, rafId, timerId, keyHandler;

    function idle() {
      el.innerHTML = hud([
        { label: "Score", value: 0 }, { label: "Combo x", value: 0, combo: true },
        { label: "Time", value: ROUND + "s" }, { label: "Best", value: getBest("cutroom-best") }
      ]) +
      '<div class="sh-game-over"><p class="sh-game-hint">THE CUT ROOM</p>' +
      "<h2>Hit the cut</h2><p>The playhead sweeps the clip. Land your cut inside the orange marker. Space works too.</p>" +
      '<button class="sh-cut-btn" id="cr-start" type="button">Roll camera</button></div>';
      el.querySelector("#cr-start").addEventListener("click", start);
    }

    function start() {
      state = { score: 0, combo: 0, time: ROUND, pos: 0, dir: 1, speed: 38, zone: newZone(), cuts: [] };
      render();
      var last = performance.now();
      (function loop(now) {
        var dt = (now - last) / 1000;
        last = now;
        state.pos += state.dir * state.speed * dt;
        if (state.pos >= 100) { state.pos = 100; state.dir = -1; }
        if (state.pos <= 0) { state.pos = 0; state.dir = 1; }
        var head = el.querySelector("#cr-head");
        var track = el.querySelector("#cr-track");
        if (head && track) head.style.transform = "translateX(" + (state.pos / 100) * (track.clientWidth - 3) + "px)";
        rafId = requestAnimationFrame(loop);
      })(last);
      timerId = setInterval(function () {
        state.time -= 1;
        el.querySelector("#cr-time").textContent = state.time + "s";
        if (state.time <= 0) over();
      }, 1000);
      keyHandler = function (e) {
        if (e.code === "Space") { e.preventDefault(); cut(); }
      };
      window.addEventListener("keydown", keyHandler);
    }

    function newZone() {
      var width = 6 + Math.random() * 9;
      return { left: 6 + Math.random() * (88 - width), width: width };
    }

    function render() {
      el.innerHTML = hud([
        { label: "Score", value: '<span id="cr-score">0</span>' },
        { label: "Combo x", value: '<span id="cr-combo">0</span>', combo: true },
        { label: "Time", value: '<span id="cr-time">' + ROUND + "s</span>" },
        { label: "Best", value: getBest("cutroom-best") }
      ]) +
      '<div class="sh-game-stage"><div class="sh-game-flash" id="cr-flash" hidden></div>' +
      '<div class="sh-game-track" id="cr-track">' +
      '<div class="sh-game-frames" aria-hidden="true">' + "<i></i>".repeat(16) + "</div>" +
      '<div class="sh-game-zone" id="cr-zone"></div><div class="sh-game-head" id="cr-head"></div></div>' +
      '<div class="sh-game-controls"><button class="sh-cut-btn" id="cr-cut" type="button">CUT</button>' +
      '<p class="sh-game-hint">Perfect center pays 100 + combo. A miss costs 25 and the combo.</p></div></div>';
      paintZone();
      el.querySelector("#cr-cut").addEventListener("click", cut);
    }

    function paintZone() {
      var z = el.querySelector("#cr-zone");
      if (z) { z.style.left = state.zone.left + "%"; z.style.width = state.zone.width + "%"; }
    }

    function flash(msg) {
      var f = el.querySelector("#cr-flash");
      if (!f) return;
      f.textContent = msg;
      f.hidden = false;
      setTimeout(function () { f.hidden = true; }, 600);
    }

    function cut() {
      if (!state || state.time <= 0) return;
      var z = state.zone, p = state.pos;
      var center = z.left + z.width / 2;
      var inside = p >= z.left && p <= z.left + z.width;
      var perfect = Math.abs(p - center) <= z.width * 0.18;
      var track = el.querySelector("#cr-track");
      if (track) {
        var mark = document.createElement("div");
        mark.className = "sh-game-cutmark" + (perfect ? " perfect" : "");
        mark.style.left = p + "%";
        track.appendChild(mark);
      }
      if (perfect) {
        var g = 100 + state.combo * 10;
        state.score += g; state.combo += 1;
        state.speed = Math.min(state.speed + 2.5, 85);
        state.zone = newZone(); paintZone();
        flash("PERFECT +" + g);
      } else if (inside) {
        var g2 = 50 + state.combo * 5;
        state.score += g2; state.combo += 1;
        state.speed = Math.min(state.speed + 1.5, 85);
        state.zone = newZone(); paintZone();
        flash("CLEAN +" + g2);
      } else {
        state.score = Math.max(0, state.score - 25);
        state.combo = 0;
        flash("MISSED SPLICE -25");
      }
      el.querySelector("#cr-score").textContent = state.score;
      el.querySelector("#cr-combo").textContent = state.combo;
    }

    function over() {
      cleanup();
      var best = Math.max(getBest("cutroom-best"), state.score);
      localStorage.setItem("cutroom-best", String(best));
      var grade = state.score >= 2200 ? "Director's Cut" : state.score >= 1400 ? "Lead Editor" : state.score >= 700 ? "Assistant Editor" : "Intern with Promise";
      el.innerHTML = hud([
        { label: "Score", value: state.score }, { label: "Best", value: best }
      ]) +
      '<div class="sh-game-over"><p class="sh-game-hint">FINAL RENDER</p>' +
      "<h2>" + state.score + ' · <span class="grade">' + grade + "</span></h2>" +
      "<p>The timeline resets. The reflexes stay.</p>" +
      '<button class="sh-cut-btn" id="cr-again" type="button">Run it back</button></div>';
      el.querySelector("#cr-again").addEventListener("click", start);
    }

    function cleanup() {
      cancelAnimationFrame(rafId);
      clearInterval(timerId);
      if (keyHandler) window.removeEventListener("keydown", keyHandler);
    }

    idle();
    return cleanup;
  }

  /* ================= Beat Sync ================= */
  function beatSync(el) {
    var ROUND = 30, BEAT = 620, TRAVEL = 1900, HIT = 0.1;
    var state, spawnId, sweepId, timerId, keyHandler, noteId = 0;

    function idle() {
      el.innerHTML = hud([
        { label: "Score", value: 0 }, { label: "Combo x", value: 0, combo: true },
        { label: "Time", value: ROUND + "s" }, { label: "Best", value: getBest("beatsync-best") }
      ]) +
      '<div class="sh-game-over"><p class="sh-game-hint">BEAT SYNC</p>' +
      "<h2>Cut on the beat</h2><p>Diamonds ride the track toward the orange line. Tap CUT as each one crosses it.</p>" +
      '<button class="sh-cut-btn" id="bs-start" type="button">Drop the beat</button></div>';
      el.querySelector("#bs-start").addEventListener("click", start);
    }

    function start() {
      state = { score: 0, combo: 0, time: ROUND, notes: [] };
      el.innerHTML = hud([
        { label: "Score", value: '<span id="bs-score">0</span>' },
        { label: "Combo x", value: '<span id="bs-combo">0</span>', combo: true },
        { label: "Time", value: '<span id="bs-time">' + ROUND + "s</span>" },
        { label: "Best", value: getBest("beatsync-best") }
      ]) +
      '<div class="sh-game-stage"><div class="sh-game-flash" id="bs-flash" hidden></div>' +
      '<div class="sh-beat-track" id="bs-track"><div class="sh-beat-hit"></div></div>' +
      '<div class="sh-game-controls"><button class="sh-cut-btn" id="bs-cut" type="button">CUT</button>' +
      '<p class="sh-game-hint">Cut each diamond as it crosses the orange line. Space works too.</p></div></div>';
      el.querySelector("#bs-cut").addEventListener("click", tap);

      spawnId = setInterval(function () {
        var track = el.querySelector("#bs-track");
        if (!track) return;
        var n = document.createElement("span");
        n.className = "sh-beat-note";
        n.style.setProperty("--track-w", track.clientWidth);
        n.style.animation = "sh-note-travel " + TRAVEL + "ms linear forwards";
        track.appendChild(n);
        var note = { id: ++noteId, spawn: performance.now(), el: n };
        state.notes.push(note);
      }, BEAT);

      sweepId = setInterval(function () {
        var now = performance.now();
        var limit = TRAVEL * (1 - HIT) + 160;
        var missed = state.notes.filter(function (n) { return now - n.spawn > limit; });
        if (missed.length) {
          state.combo = 0;
          state.score = Math.max(0, state.score - 10 * missed.length);
          missed.forEach(function (n) { n.el.remove(); });
          state.notes = state.notes.filter(function (n) { return now - n.spawn <= limit; });
          sync();
        }
      }, 120);

      timerId = setInterval(function () {
        state.time -= 1;
        el.querySelector("#bs-time").textContent = state.time + "s";
        if (state.time <= 0) over();
      }, 1000);

      keyHandler = function (e) {
        if (e.code === "Space") { e.preventDefault(); tap(); }
      };
      window.addEventListener("keydown", keyHandler);
    }

    function sync() {
      el.querySelector("#bs-score").textContent = state.score;
      el.querySelector("#bs-combo").textContent = state.combo;
    }

    function flash(msg) {
      var f = el.querySelector("#bs-flash");
      if (!f) return;
      f.textContent = msg;
      f.hidden = false;
      setTimeout(function () { f.hidden = true; }, 550);
    }

    function tap() {
      if (!state || state.time <= 0) return;
      var now = performance.now();
      var hitTime = TRAVEL * (1 - HIT);
      var bestNote = null, bestDiff = Infinity;
      state.notes.forEach(function (n) {
        var diff = Math.abs(now - n.spawn - hitTime);
        if (diff < bestDiff) { bestDiff = diff; bestNote = n; }
      });
      if (!bestNote || bestDiff > 220) {
        state.score = Math.max(0, state.score - 15);
        state.combo = 0;
        flash("OFF BEAT -15");
      } else {
        bestNote.el.remove();
        state.notes = state.notes.filter(function (n) { return n.id !== bestNote.id; });
        if (bestDiff <= 75) {
          var g = 100 + state.combo * 10;
          state.score += g; state.combo += 1;
          flash("ON THE FRAME +" + g);
        } else if (bestDiff <= 150) {
          var g2 = 50 + state.combo * 5;
          state.score += g2; state.combo += 1;
          flash("CLOSE +" + g2);
        } else {
          state.score += 20;
          flash("LATE +20");
        }
      }
      sync();
    }

    function over() {
      cleanup();
      var best = Math.max(getBest("beatsync-best"), state.score);
      localStorage.setItem("beatsync-best", String(best));
      var grade = state.score >= 2600 ? "Cut to the Beat" : state.score >= 1600 ? "Rhythm Editor" : state.score >= 800 ? "Steady Hands" : "Click Track Needed";
      el.innerHTML = hud([{ label: "Score", value: state.score }, { label: "Best", value: best }]) +
      '<div class="sh-game-over"><p class="sh-game-hint">FINAL MIX</p>' +
      "<h2>" + state.score + ' · <span class="grade">' + grade + "</span></h2>" +
      "<p>Music editors are made, one beat at a time.</p>" +
      '<button class="sh-cut-btn" id="bs-again" type="button">One more bar</button></div>';
      el.querySelector("#bs-again").addEventListener("click", start);
    }

    function cleanup() {
      clearInterval(spawnId);
      clearInterval(sweepId);
      clearInterval(timerId);
      if (keyHandler) window.removeEventListener("keydown", keyHandler);
    }

    idle();
    return cleanup;
  }

  /* ================= Frame Hunt ================= */
  function frameHunt(el) {
    var ROUND = 30;
    var IMAGES = ["assets/img/work-fashion.png", "assets/img/work-skincare.png", "assets/img/work-ooh.png",
      "assets/img/work-tesla.png", "assets/img/work-event.png", "assets/img/work-sco.png"];
    var state, timerId;

    function idle() {
      el.innerHTML = hud([
        { label: "Score", value: 0 }, { label: "Bin", value: 1, combo: true },
        { label: "Time", value: ROUND + "s" }, { label: "Best", value: getBest("framehunt-best") }
      ]) +
      '<div class="sh-game-over"><p class="sh-game-hint">QC BAY</p>' +
      "<h2>Spot the wrong grade</h2><p>Every bin hides one clip with a drifted color grade. 30 seconds, sharp eyes.</p>" +
      '<button class="sh-cut-btn" id="fh-start" type="button">Open the bin</button></div>';
      el.querySelector("#fh-start").addEventListener("click", start);
    }

    function start() {
      state = { score: 0, round: 0, time: ROUND };
      renderRound();
      timerId = setInterval(function () {
        state.time -= 1;
        var t = el.querySelector("#fh-time");
        if (t) t.textContent = state.time + "s";
        if (state.time <= 0) over();
      }, 1000);
    }

    function renderRound() {
      var count = Math.min(6 + state.round * 2, 16);
      var img = IMAGES[state.round % IMAGES.length];
      var odd = Math.floor(Math.random() * count);
      var hue = Math.max(38 - state.round * 5, 8);
      var cells = "";
      for (var i = 0; i < count; i++) {
        cells += '<button class="sh-hunt-frame" data-i="' + i + '" type="button"><img alt="Frame ' + (i + 1) +
          '" src="' + img + '"' + (i === odd ? ' style="filter: hue-rotate(' + hue + 'deg)"' : "") + " /></button>";
      }
      el.innerHTML = hud([
        { label: "Score", value: '<span id="fh-score">' + state.score + "</span>" },
        { label: "Bin", value: '<span id="fh-bin">' + (state.round + 1) + "</span>", combo: true },
        { label: "Time", value: '<span id="fh-time">' + state.time + "s</span>" },
        { label: "Best", value: getBest("framehunt-best") }
      ]) +
      '<div class="sh-game-stage"><div class="sh-game-flash" id="fh-flash" hidden></div>' +
      '<div class="sh-hunt-grid">' + cells + "</div>" +
      '<div class="sh-game-controls"><p class="sh-game-hint">One frame left the grading suite wrong. Click it. It gets subtler every bin.</p></div></div>';
      el.querySelectorAll(".sh-hunt-frame").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (Number(btn.getAttribute("data-i")) === odd) {
            var g = 100 + state.round * 20;
            state.score += g;
            state.round += 1;
            flash("GRADE MATCHED +" + g);
            setTimeout(renderRound, 250);
          } else {
            state.score = Math.max(0, state.score - 50);
            el.querySelector("#fh-score").textContent = state.score;
            flash("WRONG CLIP -50");
          }
        });
      });
    }

    function flash(msg) {
      var f = el.querySelector("#fh-flash");
      if (!f) return;
      f.textContent = msg;
      f.hidden = false;
      setTimeout(function () { f.hidden = true; }, 550);
    }

    function over() {
      clearInterval(timerId);
      var best = Math.max(getBest("framehunt-best"), state.score);
      localStorage.setItem("framehunt-best", String(best));
      var grade = state.score >= 1500 ? "Colorist's Eye" : state.score >= 900 ? "Sharp Grader" : state.score >= 400 ? "Getting Warmer" : "Check the Scopes";
      el.innerHTML = hud([{ label: "Score", value: state.score }, { label: "Best", value: best }]) +
      '<div class="sh-game-over"><p class="sh-game-hint">QC REPORT</p>' +
      "<h2>" + state.score + ' · <span class="grade">' + grade + "</span></h2>" +
      "<p>One mis-graded shot ruins a reel. You caught " + state.round + ".</p>" +
      '<button class="sh-cut-btn" id="fh-again" type="button">New bin</button></div>';
      el.querySelector("#fh-again").addEventListener("click", start);
    }

    idle();
    return function () { clearInterval(timerId); };
  }

  /* ================= Shot Grader ================= */
  function shotGrader(el) {
    var SHOTS = ["assets/img/work-fashion.png", "assets/img/work-ooh.png", "assets/img/work-event.png"];
    var state;

    function newTarget() {
      return {
        hue: Math.round(-35 + Math.random() * 70),
        sat: Math.round((0.6 + Math.random() * 1.0) * 100) / 100,
        bright: Math.round((0.7 + Math.random() * 0.6) * 100) / 100
      };
    }

    function start() {
      state = { shot: 0, scores: [], targets: SHOTS.map(newTarget), hue: 0, sat: 1, bright: 1, printed: false };
      render();
    }

    function filterOf(t) {
      return "hue-rotate(" + t.hue + "deg) saturate(" + t.sat + ") brightness(" + t.bright + ")";
    }

    function render() {
      if (state.scores.length >= SHOTS.length) return overScreen();
      var t = state.targets[state.shot];
      var img = SHOTS[state.shot];
      var last = state.scores.length ? state.scores[state.scores.length - 1] + "%" : "...";
      var avg = state.scores.length ? Math.round(state.scores.reduce(function (a, b) { return a + b; }, 0) / state.scores.length) : 0;
      el.innerHTML = hud([
        { label: "Shot", value: (state.shot + 1) + "/" + SHOTS.length },
        { label: "Last", value: last, combo: true },
        { label: "Average", value: avg + "%" }
      ]) +
      '<div class="sh-game-stage"><div class="sh-grade-monitors">' +
      '<div class="sh-grade-mon"><span class="tag">Client approved</span><img alt="Reference grade" src="' + img + '" style="filter: ' + filterOf(t) + '" /></div>' +
      '<div class="sh-grade-mon"><span class="tag">Your grade</span><img id="sg-mine" alt="Your grade" src="' + img + '" /></div></div>' +
      '<div class="sh-grade-sliders">' +
      '<div><label for="sg-hue">Temperature</label><input id="sg-hue" type="range" min="-35" max="35" step="1" value="' + state.hue + '" /></div>' +
      '<div><label for="sg-sat">Saturation</label><input id="sg-sat" type="range" min="0.6" max="1.6" step="0.02" value="' + state.sat + '" /></div>' +
      '<div><label for="sg-bright">Exposure</label><input id="sg-bright" type="range" min="0.7" max="1.3" step="0.02" value="' + state.bright + '" /></div></div>' +
      '<div class="sh-game-controls"><button class="sh-cut-btn" id="sg-btn" type="button">' + (state.printed ? "Next shot" : "Print grade") + "</button>" +
      '<p class="sh-game-hint" id="sg-hint">' + (state.printed ? "Match: " + last + ". The client saw it." : "Match the approved monitor by eye, then print.") + "</p></div></div>";

      var mine = el.querySelector("#sg-mine");
      function paint() {
        mine.style.filter = filterOf({ hue: state.hue, sat: state.sat, bright: state.bright });
      }
      paint();
      el.querySelector("#sg-hue").addEventListener("input", function (e) { state.hue = Number(e.target.value); paint(); });
      el.querySelector("#sg-sat").addEventListener("input", function (e) { state.sat = Number(e.target.value); paint(); });
      el.querySelector("#sg-bright").addEventListener("input", function (e) { state.bright = Number(e.target.value); paint(); });
      el.querySelector("#sg-btn").addEventListener("click", function () {
        if (!state.printed) {
          var dHue = Math.abs(state.hue - t.hue) / 70;
          var dSat = Math.abs(state.sat - t.sat) / 1.0;
          var dBright = Math.abs(state.bright - t.bright) / 0.6;
          var closeness = Math.max(0, 1 - (dHue * 0.5 + dSat * 0.25 + dBright * 0.25));
          state.scores.push(Math.round(closeness * 100));
          state.printed = true;
        } else {
          state.printed = false;
          state.shot += 1;
          state.hue = 0; state.sat = 1; state.bright = 1;
        }
        render();
      });
    }

    function overScreen() {
      var avg = Math.round(state.scores.reduce(function (a, b) { return a + b; }, 0) / state.scores.length);
      var grade = avg >= 90 ? "Reference Monitor" : avg >= 75 ? "Trusted Eye" : avg >= 55 ? "Almost Balanced" : "Recalibrate";
      el.innerHTML = hud([{ label: "Average", value: avg + "%" }]) +
      '<div class="sh-game-over"><p class="sh-game-hint">CLIENT REVIEW</p>' +
      "<h2>" + avg + '% · <span class="grade">' + grade + "</span></h2>" +
      "<p>Matching a reference grade by eye is the colorist's party trick.</p>" +
      '<button class="sh-cut-btn" id="sg-again" type="button">New session</button></div>';
      el.querySelector("#sg-again").addEventListener("click", start);
    }

    start();
    return null;
  }

  mount("cut");
})();
