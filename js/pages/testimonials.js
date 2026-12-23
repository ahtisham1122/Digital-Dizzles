/* Testimonials page: hover-to-play video cards. */
(function () {
  "use strict";

  var vtGrid = document.getElementById("vt-grid");
  if (vtGrid) {
    vtGrid.querySelectorAll(".sh-vt").forEach(function (card) {
      var video = card.querySelector("video");
      function play() {
        var p = video.play();
        if (p && p.then) p.then(function () { card.classList.add("playing"); }).catch(function () {});
      }
      function stop() {
        video.pause();
        video.currentTime = 0;
        card.classList.remove("playing");
      }
      card.addEventListener("mouseenter", play);
      card.addEventListener("mouseleave", stop);
      card.addEventListener("click", function () {
        if (card.classList.contains("playing")) stop();
        else play();
      });
    });
  }
})();
