// CRA NEW YEAR 2027

// Meia-noite de 1 de janeiro no relógio de cada pessoa (mês 0 = janeiro)
const targetDate = new Date(2027, 0, 1, 0, 0, 0).getTime();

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

// Voz gravada (ficheiro na mesma pasta do index.html)
const voiceFile = new Audio("felicitacao.mp3");

function playGreeting() {
  if (!soundOn) return;

  // Toque de sino
  setTimeout(() => {
    if (!canPlay()) return;
    const t = audio.currentTime;
    [1047, 1319, 1568, 2093].forEach((f, i) =>
      note(f, t + i * 0.18, 0.9, 0.25),
    );
  }, 200);

  // Voz profissional; se o ficheiro não existir, usa a voz do aparelho
  setTimeout(() => {
    if (!soundOn) return;
    voiceFile.currentTime = 0;
    voiceFile.play().catch(speakGreeting);
  }, 1200);
}

function speakGreeting() {
  if (!soundOn || !("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(
    "Feliz Ano Novo 2027! Que este novo ano lhe traga muita saúde, paz, felicidade e grandes conquistas. São os votos de Chigozie Rafael Agú e da CRA Global Technologies.",
  );
  voice.lang = "pt-PT";
  const portuguese = speechSynthesis
    .getVoices()
    .find((v) => v.lang.replace("_", "-").startsWith("pt"));
  if (portuguese) voice.voice = portuguese;
  voice.rate = 0.85;
  speechSynthesis.speak(voice);
}

function revealMessage() {
  const surprise = document.getElementById("surprise");
  const greeting = document.getElementById("greeting");

  // Antes da meia-noite, a mensagem diz que 2027 está a chegar
  if (Date.now() < targetDate) {
    greeting.textContent =
      "2027 está a chegar! Que o novo ano seja repleto de saúde, paz, felicidade, oportunidades e grandes conquistas.";
  } else {
    greeting.textContent =
      "Sejam todos bem-vindos a 2027! Que este novo ano seja repleto de saúde, paz, felicidade, oportunidades e grandes conquistas.";
  }

  surprise.classList.remove("hidden");
  surprise.scrollIntoView({ behavior: "smooth", block: "start" });
  document.body.classList.add("new-year");
  startCelebration();
  playGreeting();
}

// CRA SOM (criado pelo próprio navegador, sem ficheiros nem direitos de autor)

let audio = null;
let soundOn = true;
let musicTimer = null;

function initAudio() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!audio) audio = new AudioCtx();
  if (audio.state === "suspended") audio.resume();
}

function canPlay() {
  return soundOn && audio && audio.state === "running" && !document.hidden;
}

function note(freq, start, duration, volume) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start(start);
  osc.stop(start + duration);
}

function playDrum(freqStart, freqEnd, start, duration, volume) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.setValueAtTime(freqStart, start);
  osc.frequency.exponentialRampToValueAtTime(freqEnd, start + duration);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start(start);
  osc.stop(start + duration);
}

function playShaker(start, volume) {
  const length = Math.floor(audio.sampleRate * 0.06);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();
  filter.type = "highpass";
  filter.frequency.value = 6000;
  gain.gain.value = volume;
  source.buffer = buffer;
  source.connect(filter).connect(gain).connect(audio.destination);
  source.start(start);
}

// Ritmo original ao estilo amapiano (112 batidas por minuto)
const beat = 60 / 112;
let loopEnd = 0;

function playMelody() {
  if (!canPlay() || audio.currentTime < loopEnd - 0.3) return;
  const t = audio.currentTime + 0.05;
  loopEnd = t + 16 * beat;

  const chords = [
    [220, 261.6, 329.6, 392], // Lá menor
    [174.6, 220, 261.6, 329.6], // Fá maior
    [261.6, 329.6, 392, 493.9], // Dó maior
    [196, 246.9, 293.7, 392], // Sol maior
  ];
  const roots = [55, 43.7, 65.4, 49];

  chords.forEach((chord, bar) => {
    const start = t + bar * 4 * beat;

    // Piano
    [0, 1.5, 2.75].forEach((b) => {
      chord.forEach((f) => note(f, start + b * beat, 0.5, 0.045));
    });

    // Bumbo e shaker
    for (let i = 0; i < 4; i++) playDrum(130, 45, start + i * beat, 0.18, 0.3);
    for (let i = 0; i < 16; i++) {
      playShaker(start + i * (beat / 4), i % 4 === 2 ? 0.14 : 0.06);
    }

    // "Log drum", o baixo típico do amapiano
    [0.75, 1.75, 2.5, 3.25, 3.75].forEach((b, i) => {
      const f = roots[bar] * (i % 2 ? 3 : 2);
      playDrum(f * 1.6, f, start + b * beat, 0.28, 0.35);
    });
  });
}

function playBoom() {
  if (!canPlay()) return;
  const length = Math.floor(audio.sampleRate * 0.8);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3);
  }
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();
  filter.type = "lowpass";
  filter.frequency.value = 500 + Math.random() * 900;
  gain.gain.value = 0.35;
  source.buffer = buffer;
  source.connect(filter).connect(gain).connect(audio.destination);
  source.start();
}

function startMusic() {
  playMelody();
  if (!musicTimer) musicTimer = setInterval(playMelody, 250);
}

// CRA EFEITOS: estrelas, foguetes, fogo de artifício e confetes

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const colors = [
  "#FFD700",
  "#FFFFFF",
  "#FFA500",
  "#FF69B4",
  "#00E5FF",
  "#7CFC00",
];

let stars = [];
let rockets = [];
let particles = [];
let confetti = [];
let celebrating = false;

const pick = () => colors[Math.floor(Math.random() * colors.length)];

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  stars = Array.from({ length: 70 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    phase: Math.random() * Math.PI * 2,
  }));
}

function launchRocket() {
  rockets.push({
    x: window.innerWidth * (0.1 + Math.random() * 0.8),
    y: window.innerHeight,
    targetY: window.innerHeight * (0.12 + Math.random() * 0.4),
    color: pick(),
  });
}

function explode(x, y, color) {
  const total = calm ? 30 : 80;
  for (let i = 0; i < total; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4.5 + 0.5;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 100,
      color,
    });
  }
  playBoom();
}

function dropConfetti() {
  const total = calm ? 30 : 120;
  for (let i = 0; i < total; i++) {
    confetti.push({
      x: Math.random() * window.innerWidth,
      y: -Math.random() * window.innerHeight,
      vy: 1.5 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      color: pick(),
    });
  }
}

function dot(x, y, radius, color, alpha) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function animate(time) {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  stars.forEach((s) => {
    dot(s.x, s.y, 1.2, "#FFFFFF", 0.25 + 0.25 * Math.sin(time / 600 + s.phase));
  });

  if (celebrating && Math.random() < (calm ? 0.01 : 0.035)) launchRocket();

  rockets = rockets.filter((r) => {
    r.y -= 9;
    dot(r.x, r.y, 2.5, r.color, 1);
    dot(r.x, r.y + 10, 1.5, r.color, 0.4);
    if (r.y > r.targetY) return true;
    explode(r.x, r.y, r.color);
    return false;
  });

  particles = particles.filter((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.985;
    p.vy = p.vy * 0.985 + 0.045;
    p.life -= 1.2;
    if (p.life <= 0) return false;
    dot(p.x, p.y, 2, p.color, p.life / 100);
    dot(p.x - p.vx * 2, p.y - p.vy * 2, 1.2, p.color, p.life / 250);
    return true;
  });

  confetti = confetti.filter((c) => {
    c.y += c.vy;
    c.x += Math.sin(time / 300 + c.phase);
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = c.color;
    ctx.fillRect(c.x, c.y, 7, 4 + 3 * Math.sin(time / 120 + c.phase));
    return c.y < window.innerHeight;
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}

function startCelebration() {
  startMusic();
  dropConfetti();
  if (celebrating) return;
  celebrating = true;
  launchRocket();
  launchRocket();
  launchRocket();
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
requestAnimationFrame(animate);

// CRA BOTÕES

document.getElementById("openBtn").addEventListener("click", () => {
  initAudio();

  // A mensagem só abre a partir da meia-noite de 31 para 1
  if (Date.now() < targetDate) {
    document.getElementById("message").textContent =
      "🔒 A sua mensagem abre à meia-noite de 31 de dezembro para 1 de janeiro!";
    return;
  }

  // Permite repetir a música ao tocar de novo
  clearInterval(musicTimer);
  musicTimer = null;
  revealMessage();
});

// Modo de teste (só no computador): Ctrl + Shift + Y
document.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "y") {
    event.preventDefault();
    initAudio();
    revealMessage();
  }
});

// Os telemóveis só permitem som depois de um toque no ecrã
document.addEventListener("pointerdown", initAudio);

const soundBtn = document.getElementById("soundBtn");
soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  if (!soundOn) voiceFile.pause();
  if (!soundOn && "speechSynthesis" in window) speechSynthesis.cancel();
  soundBtn.textContent = soundOn ? "🔊 Som ligado" : "🔇 Som desligado";
  soundBtn.setAttribute("aria-pressed", String(soundOn));
  if (audio) soundOn ? audio.resume() : audio.suspend();
});

// CRA PARTILHA

const siteUrl = "https://rafaelagu963-ops.github.io/cra-new-year-2027/";
const shareText =
  "🎆 Feliz Ano Novo 2027! Tenho uma mensagem especial para si:";

document.getElementById("shareWhatsApp").addEventListener("click", () => {
  window.open(
    "https://wa.me/?text=" + encodeURIComponent(shareText + " " + siteUrl),
    "_blank",
  );
});

document.getElementById("shareFacebook").addEventListener("click", () => {
  window.open(
    "https://www.facebook.com/sharer/sharer.php?u=" +
      encodeURIComponent(siteUrl),
    "_blank",
  );
});

document.getElementById("shareOther").addEventListener("click", async () => {
  try {
    if (navigator.share) {
      await navigator.share({
        title: "Feliz Ano Novo 2027",
        text: shareText,
        url: siteUrl,
      });
    } else {
      await navigator.clipboard.writeText(siteUrl);
      alert("Link copiado!");
    }
  } catch (error) {
    console.log("Partilha cancelada:", error);
  }
});

// Tem de ficar no fim, depois de tudo estar preparado
updateCountdown();
setInterval(updateCountdown, 1000);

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

// CRA NOTIFICAÇÕES

const notifyBtn = document.getElementById("notifyBtn");

notifyBtn.addEventListener("click", () => {
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(async (OneSignal) => {
    if (!OneSignal.Notifications.isPushSupported()) {
      alert("Este navegador não permite notificações. No iPhone, adicione primeiro o site ao ecrã principal.");
      return;
    }

    await OneSignal.User.PushSubscription.optIn();

    if (OneSignal.Notifications.permission) {
      notifyBtn.textContent = "✅ Notificações ativadas";
    } else {
      alert("As notificações não foram permitidas.");
    }
  });
});
