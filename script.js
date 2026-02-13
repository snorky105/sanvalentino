// Gestione Reveal iniziale
document.getElementById("reveal").addEventListener("click", () => {
  document.querySelector(".hero").classList.add("hidden");
  document.querySelector(".secret").classList.remove("hidden");
});

// Countdown
const target = new Date("2026-02-14T20:45:00");

function updateCountdown() {
  const now = new Date();
  const diff = target - now;

  const countdownEl = document.getElementById("countdown");
  if (!countdownEl) return;

  if (diff <= 0) {
    countdownEl.innerText = "È ORA 💘";
    return;
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownEl.innerText = `⏳ ${hours}h ${minutes}m ${seconds}s`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// Sistema Cuori (Canvas)
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

function explode() {
  for (let i = 0; i < 40; i++) {
    hearts.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
      size: Math.random() * 15 + 10,
      life: 80
    });
  }
}

function drawHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach((h, i) => {
    ctx.font = `${h.size}px Arial`;
    ctx.fillText("❤️", h.x, h.y);
    h.x += h.vx;
    h.y += h.vy;
    h.life--;
    if (h.life <= 0) hearts.splice(i, 1);
  });
  requestAnimationFrame(drawHearts);
}
drawHearts();

// Funzioni per i bottoni finali
function showYes() {
  // Carica la GIF solo ora
  const img = document.getElementById("gifYes");
  img.src = img.getAttribute("data-src");

  explode();
  document.querySelector(".choices").classList.add("hidden");
  document.getElementById("finalYes").classList.remove("hidden");
}

function showObvious() {
  // Carica la GIF solo ora
  const img = document.getElementById("gifObvious");
  img.src = img.getAttribute("data-src");

  explode();
  document.querySelector(".choices").classList.add("hidden");
  document.getElementById("finalObvious").classList.remove("hidden");
}

document.getElementById("yes").addEventListener("click", showYes);
document.getElementById("obvious").addEventListener("click", showObvious);

// Ridimensiona canvas se cambia la finestra
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});