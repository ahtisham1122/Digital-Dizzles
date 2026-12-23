// Shows every type of video, or only one: work.html#short-form
const heading = document.querySelector(".page-head h1");
const intro = document.querySelector(".page-head p");
const filterLinks = document.querySelectorAll(".filters a");
const workList = document.querySelector("#work-list");

function videoTile(video) {
  return `
    <button class="video-tile" type="button" data-video="${video.video}" aria-label="Play ${video.title}">
      ${mediaHTML(video)}
      <b>${video.title}</b>
    </button>`;
}

function showWork() {
  const chosen = types[location.hash.slice(1)] ? location.hash.slice(1) : "";
  const ids = chosen ? [chosen] : Object.keys(types);

  heading.textContent = chosen ? types[chosen].name : "Our work";
  intro.textContent = chosen ? `${types[chosen].text}. Click a video to watch it with sound.` : "Click any video to watch it with sound.";
  document.title = `${chosen ? types[chosen].name : "Work"} | Digital Dizzles`;
  filterLinks.forEach((link) => {
    const isCurrent = chosen ? link.hash === "#" + chosen : !link.hash;
    if (isCurrent) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  workList.innerHTML = ids.map((id) => {
    const list = videos.filter((video) => video.type === id);
    if (!list.length) return "";
    return `
      <section class="section work-type">
        ${chosen ? "" : `<h2>${types[id].name}</h2>`}
        <div class="video-grid${types[id].wide ? " wide" : ""}">${list.map(videoTile).join("")}</div>
      </section>`;
  }).join("");
  setupPreviews(workList);
}
addEventListener("hashchange", showWork);
showWork();


// ----- Click a video: it plays with sound in a pop-up -----
const player = document.querySelector(".player");
const playerVideo = player.querySelector("video");

workList.addEventListener("click", (event) => {
  const tile = event.target.closest(".video-tile");
  if (!tile) return;
  playerVideo.src = tile.dataset.video;
  player.showModal();
  playerVideo.play().catch(() => {});
});
player.querySelector("button").addEventListener("click", () => player.close());
player.addEventListener("click", (event) => {
  if (event.target === player) player.close(); // click outside the video
});
// Esc also closes it. Stop the video and its download when it closes.
player.addEventListener("close", () => {
  playerVideo.pause();
  playerVideo.removeAttribute("src");
  playerVideo.load();
});
