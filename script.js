// SOUND
let engineSound = new Audio("engine.mp3");
let crashSound = new Audio("crash.mp3");

engineSound.loop = true;
engineSound.volume = 0.4;
document.addEventListener("click", () => {
  engineSound.play();
}, { once: true });
// ===== SETUP =====
let car = document.getElementById("car");
let gameArea = document.getElementById("gameArea");
let scoreDisplay = document.getElementById("score");

let position = gameArea.offsetWidth / 2 - 25;
let score = 0;
let gameOver = false;

car.style.left = position + "px";

// ===== CONTROLS =====
document.getElementById("leftBtn").onclick = () => {
  if (position > 0) {
    position -= 20;
    car.style.left = position + "px";
  }
};

document.getElementById("rightBtn").onclick = () => {
  if (position < gameArea.offsetWidth - 50) {
    position += 20;
    car.style.left = position + "px";
  }
};

// =====nhiENEMY =====
let enemy = document.createElement("div");
enemy.classList.add("enemy");
enemy.style.left = Math.random() * (gameArea.offsetWidth - 50) + "px";
gameArea.appendChild(enemy);

// ===== GAME LOOP =====
function gameLoop() {
  if (gameOver) return;

  let top = enemy.offsetTop + 5;
  enemy.style.top = top + "px";

  // collision
  if (top > gameArea.offsetHeight - 100 &&
      Math.abs(enemy.offsetLeft - position) < 50) {
    gameOver = true;
    alert("Game Over! Score: " + score);
    location.reload();
  }

  // reset enemy
  if (top > gameArea.offsetHeight) {
    enemy.style.top = "-100px";
    enemy.style.left = Math.random() * (gameArea.offsetWidth - 50) + "px";
    score++;
    scoreDisplay.innerText = "Score: " + score;
  }

  requestAnimationFrame(gameLoop);
}

gameLoop();
enemies.forEach(enemy => {
  let top = enemy.offsetTop + 5;
  enemy.style.top = top + "px";
lines.forEach(line => {
  let top = line.offsetTop + 5;
  if (top > gameArea.offsetHeight) top = 0;
  line.style.top = top + "px";
});
  if (
    top > gameArea.offsetHeight - 100 &&
    Math.abs(enemy.offsetLeft - position) < 50
  ) {
    gameOver = true;
    alert("Game Over! Score: " + score);
    location.reload();
  }

  if (top > gameArea.offsetHeight) {
    enemy.style.top = "-100px";
    enemy.style.left = Math.random() * (gameArea.offsetWidth - 50) + "px";
    score++;
    scoreDisplay.innerText = "Score: " + score;
  }
});
let lines = [];

for (let i = 0; i < 5; i++) {
  let line = document.createElement("div");
  line.classList.add("line");
  line.style.top = (i * 100) + "px";
  gameArea.appendChild(line);
  lines.push(line);
}

crashSound.play();