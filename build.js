/* Stitches partials/navbar.html and partials/footer.html into every page's
   <!-- include:X --> ... <!-- /include:X --> markers, in place.

   Run this after editing partials/navbar.html or partials/footer.html:
     node build.js

   Pages keep working as plain static HTML either way — this script just
   keeps the nav/footer copies in every page in sync with the partials so
   you never have to hand-edit the same markup 8 times. A page with no
   markers for a given partial (game.html has no footer markers) is left
   alone for that partial. */
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PARTIALS = {
  navbar: fs.readFileSync(path.join(ROOT, "partials/navbar.html"), "utf8").replace(/\s+$/, ""),
  footer: fs.readFileSync(path.join(ROOT, "partials/footer.html"), "utf8").replace(/\s+$/, ""),
};

const pages = fs.readdirSync(ROOT).filter(function (f) { return f.endsWith(".html"); });

var changedCount = 0;
pages.forEach(function (file) {
  var full = path.join(ROOT, file);
  var html = fs.readFileSync(full, "utf8");
  var changed = false;

  Object.keys(PARTIALS).forEach(function (name) {
    var re = new RegExp("<!-- include:" + name + " -->[\\s\\S]*?<!-- /include:" + name + " -->", "g");
    var replacement = "<!-- include:" + name + " -->\n" + PARTIALS[name] + "\n  <!-- /include:" + name + " -->";
    if (re.test(html)) {
      var next = html.replace(re, replacement);
      if (next !== html) changed = true;
      html = next;
    }
  });

  if (changed) {
    fs.writeFileSync(full, html);
    console.log("updated", file);
    changedCount++;
  }
});

console.log(changedCount + " file(s) updated.");
