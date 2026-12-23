/* Services page: accordion slices (hover/click/keyboard to expand). */
(function () {
  "use strict";

  var slices = document.getElementById("slices");
  if (slices) {
    var all = slices.querySelectorAll(".sh-slice");
    function openSlice(el) {
      all.forEach(function (s) {
        s.classList.toggle("open", s === el);
        s.setAttribute("aria-expanded", s === el ? "true" : "false");
      });
    }
    all.forEach(function (s) {
      s.addEventListener("mouseenter", function () { openSlice(s); });
      s.addEventListener("click", function () { openSlice(s); });
      s.addEventListener("focus", function () { openSlice(s); });
      s.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSlice(s); }
      });
    });
  }
})();
