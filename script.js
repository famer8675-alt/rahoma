// 1. أنيميشن ظهور الأقسام تدريجياً أثناء النزول في الصفحة
const reveals = document.querySelectorAll(".reveal");
function checkReveal() {
  const trigger = window.innerHeight * 0.88;
  reveals.forEach((sec) => {
    const top = sec.getBoundingClientRect().top;
    if (top < trigger) {
      sec.classList.add("active");
    }
  });
}
window.addEventListener("scroll", checkReveal);
checkReveal();

// 2. كروت عهود الحب التفاعلية
const vowCards = document.querySelectorAll(".vow-card");
const vowDisplay = document.getElementById("vow-display");

vowCards.forEach((card) => {
  card.addEventListener("click", () => {
    vowDisplay.textContent = card.dataset.vow;
    vowDisplay.classList.remove("hidden");
    spawnHearts(14);
  });
});

// 3. كلام عشق من القلب
const loveQuotes = [
  "بعشقك يا رحمة.. وإنتي أجمل حاجة حصلتلي في حياتي كلها ❤️",
  "نفسي ييجي اليوم اللي يجمعنا بيت واحد ونقفل بابنا على فرحتنا وحبنا 🏡",
  "كل ما أبص لملامحك بحمد ربنا إنه رزقني بيكي إنتي بالذات 👑",
  "إنتي مش حبيبتي بس، إنتي بنتي وصحبتي وشريكة عمري كله 💖",
  "بحبك حب لو اتوزع على الدنيا كلها يكفيها ويزيد ❤️‍🔥"
];

let loveIdx = 0;
document.getElementById("next-love-btn").addEventListener("click", () => {
  loveIdx = (loveIdx + 1) % loveQuotes.length;
  document.getElementById("love-quote-box").textContent = `"${loveQuotes[loveIdx]}"`;
  spawnHearts(12);
});

// 4. دعوات الشفاء
const healingPrayers = [
  "اللهم اشفِ رحمة شفاءً لا يغادر سقماً، وألبسها ثوب الصحة والعافية واحفظها لقلبي 🤍",
  "يا رب إن رحمة أغلى ما أملك، فاشفها وعافها وارفع عنها كل تعب وألم يا أرحم الراحمين 🤲",
  "اللهم ردّ إليها عافيتها وابتسامتها في أقرب وقت، واجعل كل ألم مرت بيه في ميزان حسناتها ✨",
  "اللهم احفظها بعينك التي لا تنام وبارك في عمرها وصحتها واجمعني بيها على خير ❤️"
];

let prayerIdx = 0;
document.getElementById("next-prayer-btn").addEventListener("click", () => {
  prayerIdx = (prayerIdx + 1) % healingPrayers.length;
  document.getElementById("prayer-box").textContent = `"${healingPrayers[prayerIdx]}"`;
  spawnHearts(10, true);
});

// 5. زرار القلوب وزرار الموافقة النهائية
document.getElementById("heart-shower-btn").addEventListener("click", () => {
  spawnHearts(25);
});

document.getElementById("accept-forever-btn").addEventListener("click", () => {
  document.getElementById("forever-celebration").classList.remove("hidden");
  spawnHearts(45);
});

// 6. خلفية قلوب ونجوم رومانسية متحركة
const canvas = document.getElementById("romance-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

for (let i = 0; i < 60; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.2 + 0.7,
    dy: -(Math.random() * 0.4 + 0.1),
    alpha: Math.random() * 0.65 + 0.2,
    icon: null
  });
}

function spawnHearts(count, whiteOnly = false) {
  const icons = whiteOnly ? ["🤍", "✨", "🤲"] : ["❤️", "💖", "👑", "✨"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: canvas.height + 15,
      r: Math.random() * 9 + 13,
      dy: -(Math.random() * 2.2 + 1.2),
      alpha: 1,
      icon: icons[Math.floor(Math.random() * icons.length)]
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, idx) => {
    p.y += p.dy;
    if (p.icon) {
      ctx.font = `${p.r}px Arial`;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillText(p.icon, p.x, p.y);
      ctx.globalAlpha = 1;
      p.alpha -= 0.0045;
      if (p.alpha <= 0) particles.splice(idx, 1);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(253, 164, 175, ${p.alpha})`;
      ctx.fill();
      if (p.y < 0) p.y = canvas.height;
    }
  });
  requestAnimationFrame(animate);
}
animate();

// 7. موسيقى رومانسية هادية بالـ Web Audio API
let audioCtx = null;
let isPlaying = false;
let padInterval = null;
const musicBtn = document.getElementById("music-toggle");

function playRomanticChord() {
  if (!audioCtx || !isPlaying) return;
  const freqs = [261.63, 329.63, 392.0, 493.88]; // Cmaj7 ناعم ودافئ
  freqs.forEach((f) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = f;

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.025, audioCtx.currentTime + 1.5);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 4.5);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 4.6);
  });
}

musicBtn.addEventListener("click", () => {
  if (!isPlaying) {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    isPlaying = true;
    musicBtn.textContent = "⏸️ إيقاف";
    playRomanticChord();
    padInterval = setInterval(playRomanticChord, 4200);
  } else {
    isPlaying = false;
    clearInterval(padInterval);
    musicBtn.textContent = "🎵 موسيقى";
  }
});