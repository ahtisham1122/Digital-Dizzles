// Shared by every page: mobile menu, video previews and team lists.

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.textContent = open ? "Close" : "Menu";
}
menuButton.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", () => setMenu(false));

// The cover picture of a video, with its silent preview on top if it has one
function mediaHTML(item) {
  const video = item.preview
    ? `<video src="${item.preview}" muted loop playsinline preload="none"></video>`
    : "";
  return `<div class="media"><img src="${item.image}" alt="" loading="lazy">${video}</div>`;
}

function playPreview(media) {
  const video = media.querySelector("video");
  if (!video) return;
  // If the video is missing or blocked, the picture simply stays
  video.play().then(() => media.classList.add("playing")).catch(() => {});
}

function stopPreview(media) {
  const video = media.querySelector("video");
  if (!video) return;
  video.pause();
  media.classList.remove("playing");
}

// Computer: play on hover or keyboard focus. Phone: play while on screen.
function setupPreviews(container) {
  const medias = container.querySelectorAll(".media:has(video)");

  if (matchMedia("(hover: hover)").matches) {
    medias.forEach((media) => {
      const card = media.parentElement;
      card.addEventListener("mouseenter", () => playPreview(media));
      card.addEventListener("mouseleave", () => stopPreview(media));
      card.addEventListener("focus", () => playPreview(media));
      card.addEventListener("blur", () => stopPreview(media));
    });
    return;
  }

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) playPreview(entry.target);
      else stopPreview(entry.target);
    });
  }, { threshold: 0.6 });
  medias.forEach((media) => observer.observe(media));
}

// Fill a list with the team. A missing photo falls back to dummy.svg.
function showTeam(list, people) {
  list.innerHTML = people.map((person) => `
    <li>
      <img class="face" src="${person.photo}" alt="${person.name}" loading="lazy" onerror="this.onerror=null; this.src='images/team/dummy.svg'">
      <b>${person.name}</b>
      <span>${person.role}</span>
    </li>`).join("");
}
