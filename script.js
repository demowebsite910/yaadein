// Yadein workshop configuration
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSftCEV4Esfkuejk-q0FUo_gCJYmnxLNozOgv7HsiPMqZmB48A/viewform";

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

// Every element with .js-register-link (header, hero, register section) opens the form.
document.querySelectorAll(".js-register-link").forEach(link => {
  link.href = GOOGLE_FORM_URL;
});
