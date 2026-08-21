const questions = [
  {
    text: "What's your favorite thing about me?",
    answers: [
      ["My personality 💕", 25],
      ["My smile 😊", 20],
      ["Everything about you 🥰", 30]
    ]
  },
  {
    text: "Would you choose me again?",
    answers: [
      ["Of course! 💗", 30],
      ["Always! 💖", 35],
      ["Without a doubt! 💞", 35]
    ]
  },
  {
    text: "How special am I to you?",
    answers: [
      ["Very special 💕", 25],
      ["Super special 🥹", 30],
      ["You're one of a kind! 💘", 35]
    ]
  }
];

let currentQuestion = 0;
let score = 0;
let lovePercent = 50;

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function showQR() {
  showScreen("qr");

  const url = window.location.href;
  document.getElementById("urlLabel").textContent =
    url.startsWith("file:")
      ? "Host this site online to create a scannable link."
      : url;

  const qrImage = document.getElementById("qrImage");
  qrImage.removeAttribute("src");

  if (!url.startsWith("file:")) {
    new QRCode(qrImage.parentElement, {
      text: url,
      width: 240,
      height: 240,
      colorDark: "#75133b",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
  } else {
    // Demo QR until the site has an online URL.
    new QRCode(qrImage.parentElement, {
      text: "https://example.com/love-test",
      width: 240,
      height: 240,
      colorDark: "#75133b",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
  }
}

function startTest() {
  currentQuestion = 0;
  score = 0;
  showScreen("love");
  updateLove(50);
}

function updateLove(value) {
  lovePercent = Number(value);
  document.getElementById("loveValue").textContent = lovePercent + "%";
  const angle = -90 + (lovePercent * 1.8);
  document.getElementById("needle").style.transform = `rotate(${angle}deg)`;
}

function nextQuestion() {
  showScreen("questions");
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("questionText").textContent = q.text;
  document.getElementById("questionCount").textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;
  document.getElementById("progressBar").style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  const answers = document.getElementById("answers");
  answers.innerHTML = "";

  q.answers.forEach(([text, points]) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = text;
    button.onclick = () => chooseAnswer(points);
    answers.appendChild(button);
  });
}

function chooseAnswer(points) {
  score += points;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    const final = Math.min(100, Math.round((lovePercent + score) / 2 + 20));
    document.getElementById("finalScore").textContent = final + "%";
    showScreen("result");
  }
}

function openGift() {
  document.querySelector(".gift").textContent = "🎀💝";
  document.getElementById("giftHint").style.display = "none";
  document.getElementById("surprise").classList.remove("hidden");
  burstHearts();
}

function burstHearts() {
  const symbols = ["💗", "💕", "💖", "💘", "✨"];

  for (let i = 0; i < 24; i++) {
    const el = document.createElement("div");
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.position = "fixed";
    el.style.left = (50 + (Math.random() * 60 - 30)) + "%";
    el.style.top = "50%";
    el.style.fontSize = (16 + Math.random() * 18) + "px";
    el.style.pointerEvents = "none";
    el.style.zIndex = "100";
    el.style.transition = "transform 1.2s ease, opacity 1.2s ease";
    document.body.appendChild(el);

    requestAnimationFrame(() => {
      el.style.transform =
        `translate(${Math.random() * 260 - 130}px, ${-100 - Math.random() * 300}px) rotate(${Math.random() * 180 - 90}deg)`;
      el.style.opacity = "0";
    });

    setTimeout(() => el.remove(), 1300);
  }
}

function restart() {
  document.getElementById("surprise").classList.add("hidden");
  document.querySelector(".gift").textContent = "🎁";
  document.getElementById("giftHint").style.display = "block";
  startTest();
}
