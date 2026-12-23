// BORROW MAGNET GARDENS - Phase 2: Game Start Screen

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const startScreen = document.getElementById("startScreen");
const instructionsModal = document.getElementById("instructionsModal");
const playBtn = document.getElementById("playBtn");
const instructionsBtn = document.getElementById("instructionsBtn");
const closeInstructionsBtn = document.getElementById("closeInstructionsBtn");
const soundBtn = document.getElementById("soundBtn");
const level1Btn = document.getElementById("level1Btn");
const level2Btn = document.getElementById("level2Btn");

const gameState = {
  screen: "start", // "start" | "playing"
  selectedLevel: 1,
  unlockedLevel: 1, // Level 2 is locked initially
  soundEnabled: true,
};

let audioCtx = null;

/**
 * Play a short UI click sound when sound is enabled.
 */
function playClickSound() {
  if (!gameState.soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.08);
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

/**
 * Update Level Selection UI based on unlockedLevel and selectedLevel.
 */
function updateLevelButtons() {
  level1Btn.classList.toggle("active", gameState.selectedLevel === 1);

  const level2Unlocked = gameState.unlockedLevel >= 2;
  level2Btn.disabled = !level2Unlocked;
  level2Btn.setAttribute("aria-disabled", String(!level2Unlocked));
  level2Btn.classList.toggle("locked", !level2Unlocked);
  level2Btn.classList.toggle("active", level2Unlocked && gameState.selectedLevel === 2);
}

level1Btn.addEventListener("click", () => {
  gameState.selectedLevel = 1;
  updateLevelButtons();
  playClickSound();
});

level2Btn.addEventListener("click", () => {
  if (gameState.unlockedLevel < 2) return;
  gameState.selectedLevel = 2;
  updateLevelButtons();
  playClickSound();
});

playBtn.addEventListener("click", () => {
  playClickSound();
  gameState.screen = "playing";
  startScreen.classList.add("hidden");
});

instructionsBtn.addEventListener("click", () => {
  playClickSound();
  instructionsModal.classList.remove("hidden");
});

closeInstructionsBtn.addEventListener("click", () => {
  playClickSound();
  instructionsModal.classList.add("hidden");
});

soundBtn.addEventListener("click", () => {
  gameState.soundEnabled = !gameState.soundEnabled;
  soundBtn.textContent = gameState.soundEnabled ? "Sound: ON" : "Sound: OFF";
  soundBtn.setAttribute("aria-pressed", String(gameState.soundEnabled));
  if (gameState.soundEnabled) {
    playClickSound();
  }
});

/**
 * Draw the garden grid background.
 */
function drawBackground() {
  ctx.fillStyle = "#16261c";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(129, 199, 132, 0.08)";
  ctx.lineWidth = 1;
  const gridSize = 40;

  for (let x = 0; x <= canvas.width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  for (let y = 0; y <= canvas.height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

/**
 * Render the active screen on the canvas.
 */
function render() {
  drawBackground();

  if (gameState.screen === "playing") {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#a5d6a7";
    ctx.font = "bold 28px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    ctx.fillText(`Level ${gameState.selectedLevel} Ready`, canvas.width / 2, canvas.height / 2);
  }
}

function gameLoop() {
  render();
  requestAnimationFrame(gameLoop);
}

updateLevelButtons();
requestAnimationFrame(gameLoop);
