let score = 0;
let lives = 5;
let timeLeft = 30;
let combo = 0;

const emojis = ["😄", "🔥", "🎉", "🍕", "🚀", "😎"];
const rareEmoji = "💎";

const scoreEl = document.getElementById("score");

const gameInfo = document.createElement("div");
gameInfo.innerHTML = `
  <p>⏳ Time: <span id="time">${timeLeft}</span></p>
  <p>❤️ Lives: <span id="lives">${lives}</span></p>
  <p>🔥 Combo: <span id="combo">${combo}</span></p>
`;
document.body.insertBefore(gameInfo, document.getElementById("playArea"));

function spawnEmoji() {
  if (timeLeft <= 0) return;

  const emoji = document.createElement("div");
  emoji.classList.add("emoji");

  const isRare = Math.random() < 0.1;
  emoji.innerText = isRare ? rareEmoji : emojis[Math.floor(Math.random() * emojis.length)];

  emoji.style.left = Math.random() * (window.innerWidth - 50) + "px";

  emoji.onclick = () => {
    let points = isRare ? 10 : 1;

    combo++;
    score += points * combo;

    updateUI();
    createParticles(emoji);
    playSound();

    emoji.remove();
  };

  document.getElementById("playArea").appendChild(emoji);

  setTimeout(() => {
    if (emoji.parentNode) {
      emoji.remove();
      lives--;
      combo = 0;
      updateUI();
      shakeScreen();

      if (lives <= 0) endGame();
    }
  }, 2500);
}

function updateUI() {
  scoreEl.innerText = score;
  document.getElementById("lives").innerText = lives;
  document.getElementById("combo").innerText = combo;
}

function gameLoop() {
  const interval = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(interval);
      endGame();
      return;
    }

    timeLeft--;
    document.getElementById("time").innerText = timeLeft;

    spawnEmoji();
  }, 800);
}

function endGame() {
  alert("🎉 Game Over! Your score: " + score);
  location.reload();
}

// 🎵 simple click sound
function playSound() {
  const audio = new Audio("https://www.soundjay.com/buttons/sounds/button-16.mp3");
  audio.play();
}

// 💥 particles effect
function createParticles(element) {
  for (let i = 0; i < 5; i++) {
    const particle = document.createElement("div");
    particle.innerText = "✨";
    particle.style.position = "absolute";
    particle.style.left = element.style.left;
    particle.style.top = element.offsetTop + "px";
    particle.style.fontSize = "20px";

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 1000);
  }
}

// 📳 screen shake
function shakeScreen() {
  document.body.style.transition = "0.1s";
  document.body.style.transform = "translateX(5px)";
  setTimeout(() => {
    document.body.style.transform = "translateX(-5px)";
  }, 50);
  setTimeout(() => {
    document.body.style.transform = "translateX(0)";
  }, 100);
}

// start game
gameLoop();