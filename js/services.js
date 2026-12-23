// Computers: the big picture changes to the service in the middle of the screen
const servicePicture = document.querySelector(".service-picture img");

const serviceObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const image = entry.target.querySelector("img");
    servicePicture.src = image.src;
    servicePicture.alt = image.alt;
  });
}, { rootMargin: "-50% 0px -50% 0px" }); // a line across the middle of the screen

document.querySelectorAll(".service-item").forEach((item) => serviceObserver.observe(item));
