/* Custom viewfinder cursor (fine-pointer, motion-safe devices only). */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cursor = document.getElementById("sh-cursor");
  if (!cursor || !window.matchMedia("(pointer: fine)").matches || reduced) return;

  var x = -100, y = -100, tx = x, ty = y;
  cursor.style.opacity = "0";
  window.addEventListener("mousemove", function (e) {
    tx = e.clientX; ty = e.clientY;
    cursor.style.opacity = "1";
  }, { passive: true });
  window.addEventListener("mouseover", function (e) {
    var t = e.target;
    var interactive = t && t.closest ? t.closest("a, button, [role='button']") : null;
    cursor.classList.toggle("is-active", Boolean(interactive));
  }, { passive: true });
  (function loop() {
    x += (tx - x) * 0.22;
    y += (ty - y) * 0.22;
    cursor.style.translate = x + "px " + y + "px";
    requestAnimationFrame(loop);
  })();
})();
