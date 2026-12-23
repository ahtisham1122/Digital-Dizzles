/* Email address scramble-decode on hover, applied to every .sh-email-cta link
   on the page (footer, and the extra one on the contact page). Targets the
   class rather than an #email-cta id because the footer is now a shared
   partial and can't assume it's the only email link on a given page. */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  var CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@._";

  document.querySelectorAll(".sh-email-cta").forEach(function (emailEl) {
    var EMAIL = emailEl.textContent.trim();
    var timer = null;
    emailEl.addEventListener("mouseenter", function () {
      if (timer) clearInterval(timer);
      var step = 0;
      timer = setInterval(function () {
        step += 2;
        emailEl.textContent = EMAIL.split("").map(function (ch, i) {
          return i < step ? ch : CHARS[Math.floor(Math.random() * CHARS.length)];
        }).join("");
        if (step >= EMAIL.length) {
          clearInterval(timer);
          emailEl.textContent = EMAIL;
        }
      }, 28);
    });
  });
})();
