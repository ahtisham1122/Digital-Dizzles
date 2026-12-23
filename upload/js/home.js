// ----- One card for each type of video, and the team -----
const typeCards = document.querySelector("#type-cards");

typeCards.innerHTML = Object.keys(types).map((id) => {
  const list = videos.filter((video) => video.type === id);
  if (!list.length) return "";
  return `
    <a class="type-card" href="work.html#${id}">
      ${mediaHTML(list[0])}
      <div class="type-info">
        <h3>${types[id].name}</h3>
        <p>${types[id].text}</p>
        <span>${list.length} videos</span>
      </div>
    </a>`;
}).join("");

setupPreviews(typeCards);
showTeam(document.querySelector("#home-team"), team.slice(0, 4));


// ----- Scrolling grows the D until you pass through it (computers only) -----
const hero = document.querySelector(".hero");
const heroStage = document.querySelector(".hero-stage");
const heroD = document.querySelector(".hero-d");
const fadingParts = document.querySelectorAll(".hero h1, .hero-text, .hero-button");
const canZoom = matchMedia("(min-width: 961px) and (prefers-reduced-motion: no-preference)");

function zoomHero() {
  // progress goes from 0 (top of the page) to 1 (hero finished)
  let progress = scrollY / (hero.offsetHeight - heroStage.offsetHeight);
  progress = canZoom.matches ? Math.min(Math.max(progress, 0), 1) : 0;

  const textOpacity = Math.max(1 - progress * 4, 0);

  heroD.style.transform = progress ? `scale(${1 + progress * progress * 9})` : "";
  heroD.style.opacity = Math.min((1 - progress) * 4, 1);
  fadingParts.forEach((part) => {
    part.style.opacity = textOpacity;
    part.style.visibility = textOpacity ? "" : "hidden";
  });
}

let waiting = false;
function requestZoom() {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(() => {
    waiting = false;
    zoomHero();
  });
}
addEventListener("scroll", requestZoom, { passive: true });
addEventListener("resize", requestZoom);
zoomHero();


// ----- Showreel -----
const showreel = document.querySelector(".showreel");
const showreelVideo = showreel.querySelector("video");

document.querySelector(".hero-button").addEventListener("click", () => {
  showreel.showModal();
  showreelVideo.play().catch(() => {});
});
showreel.querySelector("button").addEventListener("click", () => showreel.close());
showreel.addEventListener("click", (event) => {
  if (event.target === showreel) showreel.close(); // click outside the video
});
showreel.addEventListener("close", () => showreelVideo.pause());
