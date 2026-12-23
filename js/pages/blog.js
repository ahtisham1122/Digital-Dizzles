/* Blog page: card-to-reader transition. */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var blogGrid = document.getElementById("blog-grid");
  if (blogGrid) {
    var reader = document.getElementById("reader");
    var rMeta = document.getElementById("reader-meta");
    var rTitle = document.getElementById("reader-title");
    var rBody = document.getElementById("reader-body");
    document.getElementById("reader-close").addEventListener("click", function () {
      reader.hidden = true;
    });
    blogGrid.querySelectorAll(".sh-post-card").forEach(function (card) {
      card.addEventListener("click", function () {
        rMeta.textContent =
          card.getAttribute("data-tag") + " · " + card.getAttribute("data-date") + " · " + card.getAttribute("data-read") + " read";
        rTitle.textContent = card.getAttribute("data-title");
        rBody.innerHTML = "";
        var tpl = card.querySelector("template");
        if (tpl) rBody.appendChild(tpl.content.cloneNode(true));
        reader.hidden = false;
        reader.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      });
    });
  }
})();
