// Yaadein workshop configuration
// Add your Google Form URL below before publishing.
const GOOGLE_FORM_URL = "ADD_YOUR_GOOGLE_FORM_URL_HERE";

// Countdown targets the start of the workshop (10:00 AM, India Standard Time).
const workshopDate = new Date("2026-12-27T10:00:00+05:30").getTime();

function updateCountdown() {
  const now = Date.now();
  const distance = workshopDate - now;
  const ids = ["days", "hours", "minutes", "seconds"];
  if (distance <= 0) {
    ids.forEach(id => document.getElementById(id).textContent = "00");
    return;
  }
  const values = [
    Math.floor(distance / (1000 * 60 * 60 * 24)),
    Math.floor((distance / (1000 * 60 * 60)) % 24),
    Math.floor((distance / (1000 * 60)) % 60),
    Math.floor((distance / 1000) % 60)
  ];
  ids.forEach((id, i) => {
    document.getElementById(id).textContent = String(values[i]).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Soft, lightweight snowfall. Respects reduced-motion preferences.
const snowLayer = document.querySelector(".snow-layer");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (let i = 0; i < 32; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.5 ? "✦" : "•";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${5 + Math.random() * 9}px`;
    flake.style.animationDuration = `${9 + Math.random() * 15}s`;
    flake.style.animationDelay = `${-Math.random() * 20}s`;
    snowLayer.appendChild(flake);
  }
}

// Registration link: replace the placeholder with the published Google Form URL.
// Every element with .js-register-link (header, hero, register section) opens the form.
const registerLinks = document.querySelectorAll(".js-register-link");
const formLink = document.getElementById("form-link");
const formNote = document.getElementById("form-note");
if (GOOGLE_FORM_URL.startsWith("https://")) {
  registerLinks.forEach(link => { link.href = GOOGLE_FORM_URL; });
  formNote.textContent = "After submitting the form, follow the organiser's payment instructions.";
} else {
  // No form yet: header/hero buttons scroll to the registration steps instead.
  registerLinks.forEach(link => {
    if (link === formLink) return;
    link.removeAttribute("target");
    link.href = "#register";
  });
  formLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("The registration form link will be available soon. Please contact the organiser for registration.");
  });
}
