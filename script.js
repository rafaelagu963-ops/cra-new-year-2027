// CRA NEW YEAR 2027

const targetDate = new Date("2027-01-01T00:00:00Z").getTime();

let celebrationStarted = false;

function updateCountdown() {
  const now = Date.now();
  const difference = targetDate - now;

  if (difference <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    document.getElementById("message").textContent = "FELIZ ANO NOVO 2027!";

    if (!celebrationStarted) {
      celebrationStarted = true;
      revealMessage();
    }

    return;
  }

  const days = Math.floor(difference / 86400000);

  const hours = Math.floor((difference / 3600000) % 24);

  const minutes = Math.floor((difference / 60000) % 60);

  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");

  document.getElementById("hours").textContent = String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent = String(minutes).padStart(
    2,
    "0",
  );

  document.getElementById("seconds").textContent = String(seconds).padStart(
    2,
    "0",
  );
}

function revealMessage() {
  const surprise = document.getElementById("surprise");

  surprise.classList.remove("hidden");

  surprise.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });

  document.body.classList.add("new-year");
  startFireworks();
}

updateCountdown();

setInterval(updateCountdown, 1000);

// CRA FIREWORKS ENGINE 2027

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let fireworksActive = false;

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);

function createFirework() {
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight * 0.6;

  const colors = ["#FFD700", "#FFFFFF", "#FFA500", "#FF69B4"];

  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 70; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1;

    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 100,
      color: color,
    });
  }
}

function animateFireworks() {
  if (!fireworksActive) return;

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  if (Math.random() < 0.06) {
    createFirework();
  }

  particles.forEach((p, index) => {
    p.x += p.vx;
    p.y += p.vy;

    p.vy += 0.035;
    p.life -= 1;

    ctx.globalAlpha = Math.max(0, p.life / 100);
    ctx.fillStyle = p.color;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();

    if (p.life <= 0) {
      particles.splice(index, 1);
    }
  });

  ctx.globalAlpha = 1;

  requestAnimationFrame(animateFireworks);
}

function startFireworks() {
  if (fireworksActive) return;

  fireworksActive = true;

  resizeCanvas();

  createFirework();
  createFirework();
  createFirework();

  animateFireworks();
}

// CRA SECRET TEST MODE 2027

document.addEventListener("keydown", function (event) {
  if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "y") {
    event.preventDefault();

    revealMessage();
  }
});
// CRA PWA REGISTRATION

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then(() => {
        console.log("CRA PWA instalado com sucesso!");
      })
      .catch((error) => {
        console.error("Erro PWA:", error);
      });
  });
}
