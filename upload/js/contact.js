// Puts the form answers into a WhatsApp message and opens WhatsApp

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // the browser has already checked the required fields

  const answers = new FormData(form);
  const message = [
    `Name: ${answers.get("name")}`,
    `Contact: ${answers.get("contact")}`,
    `Needs: ${answers.getAll("service").join(", ") || "Not sure yet"}`,
    "",
    answers.get("message")
  ].join("\n");

  // Opening in the same tab works on every phone and is never blocked as a pop-up
  location.href = "https://wa.me/923700885172?text=" + encodeURIComponent(message);
});
