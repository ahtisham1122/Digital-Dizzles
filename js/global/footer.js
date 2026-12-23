/* Footer interaction: timeline ruler ticks, eyes that track the cursor
   (or drift on their own on touch devices) and blink on a random interval.
   Skips all motion under prefers-reduced-motion, leaving the eyes static. */
(function () {
  "use strict";

  var ruler = document.getElementById("ftrRuler");
  if (!ruler) return;

  for (var i = 0; i < 80; i++) ruler.appendChild(document.createElement("i"));

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var topBtn = document.getElementById("ftrTop");
  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }

  if (reduced) return;

  var eyes = document.getElementById("ftrEyes");
  var label = document.getElementById("ftrEyesLabel");
  var defaultLabel = label ? label.textContent : "";
  var irises = document.querySelectorAll(".sh-ftr-iris");
  var maxMove = 9;

  document.addEventListener("mousemove", function (e) {
    irises.forEach(function (iris) {
      var eye = iris.parentElement.getBoundingClientRect();
      var cx = eye.left + eye.width / 2;
      var cy = eye.top + eye.height / 2;
      var dx = e.clientX - cx;
      var dy = e.clientY - cy;
      var dist = Math.hypot(dx, dy) || 1;
      var f = Math.min(1, dist / 220);
      var x = (dx / dist) * maxMove * f;
      var y = (dy / dist) * maxMove * f;
      iris.style.transform = "translate(calc(-50% + " + x + "px), calc(-50% + " + y + "px))";
    });
  });

  function blink() {
    eyes.classList.add("blink");
    setTimeout(function () { eyes.classList.remove("blink"); }, 140);
    setTimeout(blink, 2200 + Math.random() * 3200);
  }
  setTimeout(blink, 1800);

  eyes.addEventListener("mouseenter", function () {
    label.textContent = "OK, now book the call ↓";
  });
  eyes.addEventListener("mouseleave", function () {
    label.textContent = defaultLabel;
  });

  if (!window.matchMedia("(pointer:fine)").matches) {
    var a = 0;
    setInterval(function () {
      a += 1.4;
      irises.forEach(function (iris) {
        var x = Math.sin(a) * 7;
        var y = Math.cos(a * 0.7) * 4;
        iris.style.transform = "translate(calc(-50% + " + x + "px), calc(-50% + " + y + "px))";
      });
    }, 60);
  }
})();
