// ==========================
// عدل بيانات العميل من هنا
// ==========================

const config = {
  name: "أحمد",

  message: `كل سنة وإنت طيب وبخير.

  يا رب تكون السنة الجديدة من عمرك
  مليانة بالفرحة والنجاح وتحقيق الأحلام.

  وتفضل دايمًا مبسوط وسط الناس اللي بتحبك.

  عيد ميلاد سعيد! ❤️`
};

// ==========================

const $ = id => document.getElementById(id);

$("personName").textContent = config.name;
$("birthdayMessage").textContent = config.message;
$("birthdayMessage").style.whiteSpace = "pre-line";

document.title = "عيد ميلاد سعيد - " + config.name;

const music = $("music");

function openGift() {
  $("welcome").classList.add("hidden");
  $("birthday").classList.remove("hidden");

  celebrate();

  music.play().then(() => {
    $("musicBtn").textContent = "Ⅱ";
  }).catch(() => {
    $("musicBtn").textContent = "♫";
  });
}

function showSection(id) {
  ["message", "gallery", "surprise"].forEach(section => {
    $(section).classList.add("hidden");
  });

  $(id).classList.remove("hidden");

  $(id).scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  if (id === "surprise") {
    celebrate();
  }
}

function toggleMusic() {
  if (music.paused) {
    music.play().then(() => {
      $("musicBtn").textContent = "Ⅱ";
    }).catch(() => {
      alert("تأكد إن ملف music.mp3 موجود");
    });
  } else {
    music.pause();
    $("musicBtn").textContent = "♫";
  }
}

// البالونات

const colors = [
  "#ff69b4",
  "#ffd56b",
  "#a879ff",
  "#ff85c1",
  "#70caff"
];

for (let i = 0; i < 18; i++) {
  const balloon = document.createElement("div");

  balloon.className = "balloon";
  balloon.style.left = Math.random() * 95 + "%";
  balloon.style.background =
    colors[Math.floor(Math.random() * colors.length)];

  balloon.style.animationDuration =
    (10 + Math.random() * 12) + "s";

  balloon.style.animationDelay =
    (-Math.random() * 20) + "s";

  $("balloons").appendChild(balloon);
}

// الكونفيتي

const canvas = $("confetti");
const ctx = canvas.getContext("2d");

let particles = [];
let animation;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

function celebrate() {
  cancelAnimationFrame(animation);

  particles = [];

  for (let i = 0; i < 180; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -Math.random() * canvas.height,
      size: 4 + Math.random() * 7,
      speed: 2 + Math.random() * 5,
      drift: Math.random() * 2 - 1,
      color: colors[
        Math.floor(Math.random() * colors.length)
      ]
    });
  }

  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.y += p.speed;
    p.x += p.drift;

    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
  });

  particles = particles.filter(
    p => p.y < canvas.height + 20
  );

  if (particles.length) {
    animation = requestAnimationFrame(animateConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}
