// BORROW MAGNET GARDENS - Phase 30: Final Polish and Delivery

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const PLAY_AREA = {
  x: 56,
  y: 64,
  width: 848,
  height: 424,
  radius: 16,
};

const DECOR_FLOWERS = [
  { x: 26, y: 34, color: "#ff8a80" },
  { x: 932, y: 38, color: "#ffd54f" },
  { x: 28, y: 510, color: "#80d8ff" },
  { x: 930, y: 506, color: "#ff80ab" },
  { x: 26, y: 260, color: "#ffd54f" },
  { x: 934, y: 280, color: "#ff8a80" },
];

const DECOR_BUSHES = [
  { x: 24, y: 140, r: 16 },
  { x: 26, y: 390, r: 18 },
  { x: 934, y: 155, r: 17 },
  { x: 932, y: 400, r: 16 },
  { x: 180, y: 516, r: 15 },
  { x: 780, y: 516, r: 15 },
];

const SOIL_SPECKS = [
  { x: 140, y: 120, r: 2.2 },
  { x: 270, y: 180, r: 1.8 },
  { x: 420, y: 110, r: 2.5 },
  { x: 590, y: 160, r: 2.0 },
  { x: 740, y: 130, r: 2.3 },
  { x: 190, y: 310, r: 2.1 },
  { x: 350, y: 260, r: 1.7 },
  { x: 520, y: 330, r: 2.4 },
  { x: 680, y: 290, r: 1.9 },
  { x: 810, y: 360, r: 2.2 },
  { x: 260, y: 420, r: 2.0 },
  { x: 620, y: 430, r: 2.3 },
];

const LEVEL_LAYOUTS = {
  0: {
    name: "Tutorial Garden",
    maxBorrowPoints: 99,
    seeds: [
      { id: "A", x: 180, y: 276, radius: 14, color: "#ffd54f" },
    ],
    plots: [
      { id: "A", x: 790, y: 276, radius: 28, color: "#ffd54f" },
    ],
    magnets: [
      { id: "M1", x: 320, y: 276, polarity: "attract", strength: 260, range: 220 },
      { id: "M2", x: 560, y: 276, polarity: "repel", strength: 260, range: 280 },
    ],
    blockers: [],
  },
  1: {
    name: "Sprout Courtyard",
    maxBorrowPoints: 6,
    seeds: [
      { id: "A", x: 135, y: 155, radius: 14, color: "#ffd54f" },
      { id: "B", x: 135, y: 276, radius: 14, color: "#80d8ff" },
      { id: "C", x: 135, y: 397, radius: 14, color: "#ff8a80" },
    ],
    plots: [
      { id: "A", x: 825, y: 155, radius: 26, color: "#ffd54f" },
      { id: "B", x: 825, y: 276, radius: 26, color: "#80d8ff" },
      { id: "C", x: 825, y: 397, radius: 26, color: "#ff8a80" },
    ],
    magnets: [
      { id: "M1", x: 360, y: 190, polarity: "attract", strength: 220, range: 145 },
      { id: "M2", x: 580, y: 360, polarity: "repel", strength: 220, range: 145 },
    ],
    blockers: [],
  },
  2: {
    name: "Iron Greenhouse",
    maxBorrowPoints: 4,
    seeds: [
      { id: "A", x: 135, y: 135, radius: 14, color: "#ffd54f" },
      { id: "B", x: 135, y: 230, radius: 14, color: "#80d8ff" },
      { id: "C", x: 135, y: 325, radius: 14, color: "#ff8a80" },
      { id: "D", x: 135, y: 420, radius: 14, color: "#b388ff" },
    ],
    plots: [
      { id: "A", x: 825, y: 420, radius: 25, color: "#ffd54f" },
      { id: "B", x: 825, y: 135, radius: 25, color: "#80d8ff" },
      { id: "C", x: 825, y: 325, radius: 25, color: "#ff8a80" },
      { id: "D", x: 825, y: 230, radius: 25, color: "#b388ff" },
    ],
    magnets: [
      { id: "M1", x: 340, y: 165, polarity: "attract", strength: 240, range: 150 },
      { id: "M2", x: 520, y: 280, polarity: "repel", strength: 240, range: 150 },
      { id: "M3", x: 640, y: 165, polarity: "attract", strength: 240, range: 150 },
      { id: "M4", x: 640, y: 390, polarity: "repel", strength: 240, range: 150 },
    ],
    blockers: [
      { x: 430, y: 150, width: 22, height: 84, vy: 85, minY: 95, maxY: 365 },
      { x: 695, y: 310, width: 22, height: 84, vy: -95, minY: 95, maxY: 365 },
    ],
  },
};

const startScreen = document.getElementById("startScreen");
const instructionsModal = document.getElementById("instructionsModal");
const playBtn = document.getElementById("playBtn");
const instructionsBtn = document.getElementById("instructionsBtn");
const closeInstructionsBtn = document.getElementById("closeInstructionsBtn");
const soundBtn = document.getElementById("soundBtn");
const tutorialBtn = document.getElementById("tutorialBtn");
const level1Btn = document.getElementById("level1Btn");
const level2Btn = document.getElementById("level2Btn");
const levelCompleteScreen = document.getElementById("levelCompleteScreen");
const completeTitle = document.getElementById("completeTitle");
const completeScore = document.getElementById("completeScore");
const unlockNotice = document.getElementById("unlockNotice");
const nextLevelBtn = document.getElementById("nextLevelBtn");
const menuBtn = document.getElementById("menuBtn");
const gameHud = document.getElementById("gameHud");
const hudLevel = document.getElementById("hudLevel");
const hudSeeds = document.getElementById("hudSeeds");
const hudBorrows = document.getElementById("hudBorrows");
const hudSelected = document.getElementById("hudSelected");
const hudBorrowed = document.getElementById("hudBorrowed");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const loseScreen = document.getElementById("loseScreen");
const retryBtn = document.getElementById("retryBtn");
const loseMenuBtn = document.getElementById("loseMenuBtn");
const tutorialGuide = document.getElementById("tutorialGuide");
const tutorialText = document.getElementById("tutorialText");
const tutBackBtn = document.getElementById("tutBackBtn");
const tutNextBtn = document.getElementById("tutNextBtn");
const tutorialCompleteScreen = document.getElementById("tutorialCompleteScreen");
const replayTutorialBtn = document.getElementById("replayTutorialBtn");
const startLevel1Btn = document.getElementById("startLevel1Btn");
const tutMenuBtn = document.getElementById("tutMenuBtn");
const controlsBtn = document.getElementById("controlsBtn");
const controlsModal = document.getElementById("controlsModal");
const closeControlsBtn = document.getElementById("closeControlsBtn");

const gameState = {
  screen: "start", // "start" | "playing"
  selectedLevel: 1,
  unlockedLevel: 1, // Level 2 is locked initially
  soundEnabled: true,
  seeds: [],
  plots: [],
  magnets: [],
  blockers: [],
  plantedCount: 0,
  borrowedProperty: null, // { sourceId, polarity, strength, range }
  selectedObject: null, // { type: "magnet" | "seed", id }
  hoveredObject: null,  // { type: "magnet" | "seed", id }
  statusMessage: "",
  statusTimer: 0,
  borrowPoints: 6,
  maxBorrowPoints: 6,
  score: 0,
  effects: [], // { x, y, radius, maxRadius, color, alpha }
  tutorialStep: 0, // 0 = inactive, 1..7 = active tutorial steps
  tutorialSubStep: 0, // 0 = blue magnet, 1 = red magnet in step 2
};

let audioCtx = null;
let musicInterval = null;

function ensureAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.1, type = "sine", volume = 0.07) {
  if (!gameState.soundEnabled) return;
  try {
    const ctxAudio = ensureAudioCtx();
    const osc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctxAudio.currentTime);
    gain.gain.setValueAtTime(volume, ctxAudio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctxAudio.destination);
    osc.start();
    osc.stop(ctxAudio.currentTime + duration);
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

/**
 * Play a short UI click sound when sound is enabled.
 */
function playClickSound() {
  playTone(520, 0.08, "sine", 0.07);
}

function playBorrowSound() {
  playTone(440, 0.1, "triangle", 0.08);
  setTimeout(() => playTone(660, 0.12, "triangle", 0.07), 55);
}

function playTransferSound() {
  playTone(587, 0.1, "sine", 0.08);
  setTimeout(() => playTone(880, 0.14, "sine", 0.08), 65);
}

function playPlantSound() {
  playTone(523, 0.12, "sine", 0.09);
  setTimeout(() => playTone(659, 0.14, "sine", 0.09), 70);
  setTimeout(() => playTone(784, 0.18, "sine", 0.09), 140);
}

function playWinSound() {
  [523, 659, 784, 1046].forEach((f, i) => {
    setTimeout(() => playTone(f, 0.22, "triangle", 0.09), i * 95);
  });
}

function startGardenMusic() {
  if (!gameState.soundEnabled || musicInterval) return;
  const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63];
  let step = 0;
  musicInterval = setInterval(() => {
    if (!gameState.soundEnabled || gameState.screen === "start") return;
    playTone(notes[step % notes.length], 0.45, "sine", 0.025);
    step++;
  }, 650);
}

function stopGardenMusic() {
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
}

function spawnRippleEffect(x, y, color = "#a5d6a7", maxRadius = 48) {
  gameState.effects.push({ x, y, radius: 10, maxRadius, color, alpha: 0.9 });
}

/**
 * Update Level Selection UI based on unlockedLevel and selectedLevel.
 */
function updateLevelButtons() {
  tutorialBtn.classList.toggle("active", gameState.selectedLevel === 0);
  level1Btn.classList.toggle("active", gameState.selectedLevel === 1);

  const level2Unlocked = gameState.unlockedLevel >= 2;
  level2Btn.disabled = !level2Unlocked;
  level2Btn.setAttribute("aria-disabled", String(!level2Unlocked));
  level2Btn.classList.toggle("locked", !level2Unlocked);
  level2Btn.classList.toggle("active", level2Unlocked && gameState.selectedLevel === 2);
  const level2Num = level2Btn.querySelector(".level-num");
  if (level2Num) {
    level2Num.textContent = level2Unlocked ? "Level 2" : "Level 2 🔒";
  }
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

/**
 * Create a seed object with unique identity, color, and movement physics.
 */
function createSeed(template) {
  return {
    id: template.id,
    x: template.x,
    y: template.y,
    vx: 0,
    vy: 0,
    radius: template.radius,
    color: template.color,
    planted: false,
  };
}

/**
 * Create a destination plot object.
 */
function createPlot(template) {
  return {
    id: template.id,
    x: template.x,
    y: template.y,
    radius: template.radius,
    color: template.color,
    filled: false,
  };
}

/**
 * Create a magnet object with attraction/repulsion properties.
 */
function createMagnet(template) {
  return {
    id: template.id,
    x: template.x,
    y: template.y,
    radius: 18,
    basePolarity: template.polarity,
    polarity: template.polarity, // "attract" | "repel" | null (when borrowed)
    strength: template.strength,
    range: template.range,
    borrowedOut: false,
    borrowedFromId: null,
  };
}

/**
 * Initialize active level objects.
 */
function initLevel(levelNum) {
  const layout = LEVEL_LAYOUTS[levelNum] || LEVEL_LAYOUTS[1];
  gameState.seeds = layout.seeds.map(createSeed);
  gameState.plots = layout.plots.map(createPlot);
  gameState.magnets = layout.magnets.map(createMagnet);
  gameState.blockers = (layout.blockers || []).map((b) => ({ ...b }));
  gameState.plantedCount = 0;
  gameState.borrowedProperty = null;
  gameState.selectedObject = null;
  gameState.hoveredObject = null;
  gameState.statusMessage = "";
  gameState.statusTimer = 0;
  gameState.maxBorrowPoints = layout.maxBorrowPoints || 6;
  gameState.borrowPoints = gameState.maxBorrowPoints;
  gameState.effects = [];
  gameHud.classList.remove("hidden");
  pauseBtn.textContent = "Pause";
  startGardenMusic();

  if (levelNum === 0) {
    gameState.tutorialStep = 1;
    gameState.tutorialSubStep = 0;
    updateTutorialUI();
  } else {
    gameState.tutorialStep = 0;
    tutorialGuide.classList.add("hidden");
  }
  canvas.focus();
}

tutorialBtn.addEventListener("click", () => {
  gameState.selectedLevel = 0;
  updateLevelButtons();
  playClickSound();
});

playBtn.addEventListener("click", () => {
  playClickSound();
  initLevel(gameState.selectedLevel);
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
    startGardenMusic();
  } else {
    stopGardenMusic();
  }
});

nextLevelBtn.addEventListener("click", () => {
  playClickSound();
  levelCompleteScreen.classList.add("hidden");
  gameState.selectedLevel = 2;
  updateLevelButtons();
  initLevel(2);
  gameState.screen = "playing";
});

menuBtn.addEventListener("click", () => {
  playClickSound();
  levelCompleteScreen.classList.add("hidden");
  gameHud.classList.add("hidden");
  tutorialGuide.classList.add("hidden");
  gameState.screen = "start";
  startScreen.classList.remove("hidden");
});

pauseBtn.addEventListener("click", () => {
  playClickSound();
  pauseBtn.blur();
  canvas.focus();
  if (gameState.screen === "playing") {
    gameState.screen = "paused";
    pauseBtn.textContent = "Resume";
    setStatusMessage("Game Paused", 999);
  } else if (gameState.screen === "paused") {
    gameState.screen = "playing";
    pauseBtn.textContent = "Pause";
    setStatusMessage("Game Resumed", 1.2);
  }
});

restartBtn.addEventListener("click", () => {
  playClickSound();
  restartBtn.blur();
  loseScreen.classList.add("hidden");
  initLevel(gameState.selectedLevel);
  gameState.screen = "playing";
  setStatusMessage("Level Restarted", 1.5);
});

retryBtn.addEventListener("click", () => {
  playClickSound();
  loseScreen.classList.add("hidden");
  initLevel(gameState.selectedLevel);
  gameState.screen = "playing";
});

loseMenuBtn.addEventListener("click", () => {
  playClickSound();
  loseScreen.classList.add("hidden");
  gameHud.classList.add("hidden");
  tutorialGuide.classList.add("hidden");
  gameState.screen = "start";
  startScreen.classList.remove("hidden");
});

function updateTutorialUI() {
  if (gameState.selectedLevel !== 0 || gameState.tutorialStep === 0) {
    tutorialGuide.classList.add("hidden");
    return;
  }
  tutorialGuide.classList.remove("hidden");
  tutBackBtn.classList.add("hidden");
  tutNextBtn.classList.add("hidden");

  const s = gameState.tutorialStep;
  if (s === 1) {
    tutorialText.textContent =
      "Welcome to Borrow Magnet Gardens! Learn how to control magnetic properties and guide seeds into matching plots.";
    tutNextBtn.classList.remove("hidden");
  } else if (s === 2) {
    tutBackBtn.classList.remove("hidden");
    tutNextBtn.classList.remove("hidden");
    if (gameState.tutorialSubStep === 0) {
      tutorialText.textContent = "Blue magnet attracts seeds. It pulls seeds towards it.";
    } else {
      tutorialText.textContent = "Red magnet repels seeds. It pushes seeds away.";
    }
  } else if (s === 3) {
    tutorialText.textContent = "Click the blue magnet to select it.";
  } else if (s === 4) {
    tutorialText.textContent =
      "You have selected the attraction property. Press Enter or use the existing confirmation control to borrow it.";
  } else if (s === 5) {
    tutorialText.textContent =
      "Click the highlighted object to transfer the borrowed attraction property.";
  } else if (s === 6) {
    tutorialText.textContent =
      "Now use the magnetic property to guide seed A towards its matching yellow destination plot.";
  }
}

tutNextBtn.addEventListener("click", () => {
  playClickSound();
  if (gameState.tutorialStep === 1) {
    gameState.tutorialStep = 2;
    gameState.tutorialSubStep = 0;
  } else if (gameState.tutorialStep === 2) {
    if (gameState.tutorialSubStep === 0) {
      gameState.tutorialSubStep = 1;
    } else {
      gameState.tutorialStep = 3;
      gameState.selectedObject = null;
    }
  }
  updateTutorialUI();
});

tutBackBtn.addEventListener("click", () => {
  playClickSound();
  if (gameState.tutorialStep === 2) {
    if (gameState.tutorialSubStep === 1) {
      gameState.tutorialSubStep = 0;
    } else {
      gameState.tutorialStep = 1;
    }
  }
  updateTutorialUI();
});

replayTutorialBtn.addEventListener("click", () => {
  playClickSound();
  tutorialCompleteScreen.classList.add("hidden");
  gameState.selectedLevel = 0;
  initLevel(0);
  gameState.screen = "playing";
});

startLevel1Btn.addEventListener("click", () => {
  playClickSound();
  tutorialCompleteScreen.classList.add("hidden");
  gameState.selectedLevel = 1;
  updateLevelButtons();
  initLevel(1);
  gameState.screen = "playing";
});

tutMenuBtn.addEventListener("click", () => {
  playClickSound();
  tutorialCompleteScreen.classList.add("hidden");
  gameHud.classList.add("hidden");
  tutorialGuide.classList.add("hidden");
  gameState.screen = "start";
  startScreen.classList.remove("hidden");
});

controlsBtn.addEventListener("click", () => {
  playClickSound();
  controlsModal.classList.remove("hidden");
});

closeControlsBtn.addEventListener("click", () => {
  playClickSound();
  controlsModal.classList.add("hidden");
});

/**
 * Draw a rounded rectangle path.
 */
function drawRoundedRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Draw decorative flower.
 */
function drawFlower(x, y, petalColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = petalColor;
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5;
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * 5, Math.sin(angle) * 5, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#fff176";
  ctx.beginPath();
  ctx.arc(0, 0, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draw decorative garden bush.
 */
function drawBush(x, y, r) {
  ctx.fillStyle = "#1b5e20";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#2e7d32";
  ctx.beginPath();
  ctx.arc(x - r * 0.25, y - r * 0.2, r * 0.7, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draw the complete single-screen garden environment:
 * grass, garden borders, soil playing area, and decorations.
 */
function drawBackground() {
  // 1. Lush grass base
  const grassGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grassGrad.addColorStop(0, "#234d2c");
  grassGrad.addColorStop(1, "#193820");
  ctx.fillStyle = grassGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle grass stripes
  ctx.fillStyle = "rgba(129, 199, 132, 0.05)";
  for (let x = 0; x < canvas.width; x += 60) {
    ctx.fillRect(x, 0, 30, canvas.height);
  }

  // 2. Outer wooden/stone garden border around the playing area
  drawRoundedRect(
    PLAY_AREA.x - 8,
    PLAY_AREA.y - 8,
    PLAY_AREA.width + 16,
    PLAY_AREA.height + 16,
    PLAY_AREA.radius + 4
  );
  ctx.fillStyle = "#5d4037";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#8d6e63";
  ctx.stroke();

  // 3. Clear soil playing area
  drawRoundedRect(
    PLAY_AREA.x,
    PLAY_AREA.y,
    PLAY_AREA.width,
    PLAY_AREA.height,
    PLAY_AREA.radius
  );
  const soilGrad = ctx.createLinearGradient(0, PLAY_AREA.y, 0, PLAY_AREA.y + PLAY_AREA.height);
  if (gameState.selectedLevel === 2) {
    soilGrad.addColorStop(0, "#263238");
    soilGrad.addColorStop(1, "#1c2529");
  } else {
    soilGrad.addColorStop(0, "#3b2a20");
    soilGrad.addColorStop(1, "#2c1e16");
  }
  ctx.fillStyle = soilGrad;
  ctx.fill();

  // Subtle garden bed grid lines inside soil
  ctx.save();
  drawRoundedRect(PLAY_AREA.x, PLAY_AREA.y, PLAY_AREA.width, PLAY_AREA.height, PLAY_AREA.radius);
  ctx.clip();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.035)";
  ctx.lineWidth = 1;
  const cell = 53;
  for (let x = PLAY_AREA.x + cell; x < PLAY_AREA.x + PLAY_AREA.width; x += cell) {
    ctx.beginPath();
    ctx.moveTo(x, PLAY_AREA.y);
    ctx.lineTo(x, PLAY_AREA.y + PLAY_AREA.height);
    ctx.stroke();
  }
  for (let y = PLAY_AREA.y + cell; y < PLAY_AREA.y + PLAY_AREA.height; y += cell) {
    ctx.beginPath();
    ctx.moveTo(PLAY_AREA.x, y);
    ctx.lineTo(PLAY_AREA.x + PLAY_AREA.width, y);
    ctx.stroke();
  }

  // Soil pebbles/specks
  ctx.fillStyle = "rgba(215, 204, 200, 0.14)";
  for (const speck of SOIL_SPECKS) {
    ctx.beginPath();
    ctx.arc(speck.x, speck.y, speck.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 4. Background decorations (bushes & flowers outside the playing area)
  for (const bush of DECOR_BUSHES) {
    drawBush(bush.x, bush.y, bush.r);
  }
  for (const flower of DECOR_FLOWERS) {
    drawFlower(flower.x, flower.y, flower.color);
  }
}

/**
 * Draw garden sections, seed starting positions, and matching destination plots.
 */
function drawLevelLayout(levelNum) {
  const layout = LEVEL_LAYOUTS[levelNum] || LEVEL_LAYOUTS[1];

  // Divide garden into 3 clear sections: Nursery (left), Magnet Field (center), Plots (right)
  const leftDividerX = PLAY_AREA.x + 150;
  const rightDividerX = PLAY_AREA.x + PLAY_AREA.width - 150;

  ctx.save();
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = "rgba(165, 214, 167, 0.25)";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(leftDividerX, PLAY_AREA.y + 12);
  ctx.lineTo(leftDividerX, PLAY_AREA.y + PLAY_AREA.height - 12);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(rightDividerX, PLAY_AREA.y + 12);
  ctx.lineTo(rightDividerX, PLAY_AREA.y + PLAY_AREA.height - 12);
  ctx.stroke();
  ctx.restore();

  // Section labels
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "600 12px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
  ctx.fillStyle = "rgba(232, 245, 233, 0.55)";
  ctx.fillText("SEED NURSERY", PLAY_AREA.x + 75, PLAY_AREA.y + 22);
  ctx.fillText("MAGNET FIELD", PLAY_AREA.x + PLAY_AREA.width / 2, PLAY_AREA.y + 22);
  ctx.fillText("DESTINATION PLOTS", PLAY_AREA.x + PLAY_AREA.width - 75, PLAY_AREA.y + 22);

  // Draw destination plots
  for (const plot of gameState.plots) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(plot.x, plot.y, plot.radius, 0, Math.PI * 2);
    ctx.fillStyle = plot.filled ? "rgba(76, 175, 80, 0.28)" : "rgba(22, 38, 28, 0.65)";
    ctx.fill();
    ctx.lineWidth = plot.filled ? 4 : 3;
    ctx.strokeStyle = plot.color;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(plot.x, plot.y, plot.radius - 7, 0, Math.PI * 2);
    ctx.setLineDash(plot.filled ? [] : [4, 4]);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = plot.filled ? "#a5d6a7" : "rgba(255, 255, 255, 0.35)";
    ctx.stroke();

    ctx.fillStyle = plot.color;
    ctx.font = "bold 13px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    ctx.fillText(plot.filled ? `${plot.id} ✓` : plot.id, plot.x, plot.y);
    ctx.restore();
  }
}

/**
 * Trigger level completion when all seeds are planted in matching plots.
 */
function checkLevelCompletion() {
  if (gameState.plots.length === 0) return;
  if (gameState.plantedCount >= gameState.plots.length) {
    if (gameState.selectedLevel === 0) {
      gameState.tutorialStep = 7;
      tutorialGuide.classList.add("hidden");
      gameState.screen = "complete";
      playWinSound();
      tutorialCompleteScreen.classList.remove("hidden");
      return;
    }
    gameState.score = gameState.plantedCount * 100 + gameState.borrowPoints * 50;
    if (gameState.selectedLevel === 1 && gameState.unlockedLevel < 2) {
      gameState.unlockedLevel = 2;
      updateLevelButtons();
    }
    completeTitle.textContent = `Level ${gameState.selectedLevel} Completed!`;
    completeScore.textContent = `Score: ${gameState.score} (Seeds: ${gameState.plantedCount} × 100 + Unused Borrows: ${gameState.borrowPoints} × 50)`;
    unlockNotice.textContent =
      gameState.selectedLevel === 1
        ? "Level 2: Iron Greenhouse Unlocked!"
        : "All Garden Levels Mastered!";
    nextLevelBtn.style.display = gameState.selectedLevel === 1 ? "inline-block" : "none";
    gameState.screen = "complete";
    playWinSound();
    levelCompleteScreen.classList.remove("hidden");
  }
}

function checkLoseCondition() {
  if (gameState.screen !== "playing") return;
  if (gameState.borrowPoints > 0 || gameState.borrowedProperty) return;
  if (gameState.plantedCount >= gameState.plots.length) return;

  const anyMoving = gameState.seeds.some(
    (s) => !s.planted && (Math.abs(s.vx) > 2 || Math.abs(s.vy) > 2)
  );
  if (!anyMoving) {
    gameState.screen = "lost";
    loseScreen.classList.remove("hidden");
  }
}

/**
 * Detect seed placement into matching garden plots.
 * Non-matching seeds are gently pushed away.
 */
function checkSeedPlotCollisions() {
  for (const seed of gameState.seeds) {
    if (seed.planted) continue;

    for (const plot of gameState.plots) {
      if (plot.filled) continue;

      const dx = seed.x - plot.x;
      const dy = seed.y - plot.y;
      const dist = Math.hypot(dx, dy);

      if (dist < plot.radius + seed.radius * 0.4) {
        if (seed.id === plot.id) {
          seed.planted = true;
          seed.x = plot.x;
          seed.y = plot.y;
          seed.vx = 0;
          seed.vy = 0;
          plot.filled = true;
          gameState.plantedCount += 1;
          setStatusMessage(`Seed ${seed.id} planted in matching Plot ${plot.id}! ✓`, 1.8);
          spawnRippleEffect(plot.x, plot.y, plot.color, 52);
          playPlantSound();
          checkLevelCompletion();
        } else {
          // Reject non-matching seed with a gentle bounce
          const nx = dist > 0.001 ? dx / dist : -1;
          const ny = dist > 0.001 ? dy / dist : 0;
          seed.x = plot.x + nx * (plot.radius + seed.radius * 0.5);
          seed.y = plot.y + ny * (plot.radius + seed.radius * 0.5);
          seed.vx = nx * 120;
          seed.vy = ny * 120;
          setStatusMessage(`Invalid: Seed ${seed.id} does not match Plot ${plot.id}!`, 1.5);
        }
      }
    }
  }
}

const MAX_SEED_SPEED = 190;

/**
 * Update seed movement physics (velocity, speed cap, damping, and play-area bounds).
 */
function updateSeeds(dt) {
  const damping = Math.pow(0.92, dt * 60);
  const minX = PLAY_AREA.x + 4;
  const maxX = PLAY_AREA.x + PLAY_AREA.width - 4;
  const minY = PLAY_AREA.y + 4;
  const maxY = PLAY_AREA.y + PLAY_AREA.height - 4;

  for (const seed of gameState.seeds) {
    if (seed.planted) continue;

    // Cap maximum speed so seeds never move uncontrollably
    const speed = Math.hypot(seed.vx, seed.vy);
    if (speed > MAX_SEED_SPEED) {
      seed.vx = (seed.vx / speed) * MAX_SEED_SPEED;
      seed.vy = (seed.vy / speed) * MAX_SEED_SPEED;
    }

    seed.x += seed.vx * dt;
    seed.y += seed.vy * dt;
    seed.vx *= damping;
    seed.vy *= damping;

    if (Math.abs(seed.vx) < 0.5) seed.vx = 0;
    if (Math.abs(seed.vy) < 0.5) seed.vy = 0;

    if (seed.x - seed.radius < minX) {
      seed.x = minX + seed.radius;
      seed.vx *= -0.5;
    } else if (seed.x + seed.radius > maxX) {
      seed.x = maxX - seed.radius;
      seed.vx *= -0.5;
    }

    if (seed.y - seed.radius < minY) {
      seed.y = minY + seed.radius;
      seed.vy *= -0.5;
    } else if (seed.y + seed.radius > maxY) {
      seed.y = maxY - seed.radius;
      seed.vy *= -0.5;
    }
  }

  resolveSeedCollisions();
  resolveBlockerCollisions();
}

/**
 * Move patrolling blockers continuously within their bounds.
 */
function updateBlockers(dt) {
  for (const b of gameState.blockers) {
    b.y += b.vy * dt;
    if (b.y <= b.minY) {
      b.y = b.minY;
      b.vy = Math.abs(b.vy);
    } else if (b.y >= b.maxY) {
      b.y = b.maxY;
      b.vy = -Math.abs(b.vy);
    }
  }
}

/**
 * Prevent unplanted seeds from passing through moving blockers.
 */
function resolveBlockerCollisions() {
  for (const seed of gameState.seeds) {
    if (seed.planted) continue;

    for (const b of gameState.blockers) {
      const closestX = Math.max(b.x, Math.min(seed.x, b.x + b.width));
      const closestY = Math.max(b.y, Math.min(seed.y, b.y + b.height));
      const dx = seed.x - closestX;
      const dy = seed.y - closestY;
      const dist = Math.hypot(dx, dy);

      if (dist < seed.radius) {
        if (dist > 0.001) {
          const nx = dx / dist;
          const ny = dy / dist;
          seed.x = closestX + nx * seed.radius;
          seed.y = closestY + ny * seed.radius;
          const dot = seed.vx * nx + seed.vy * ny;
          if (dot < 0) {
            seed.vx -= 1.6 * dot * nx;
            seed.vy -= 1.6 * dot * ny;
          }
        } else {
          seed.x = b.x - seed.radius;
          seed.vx = -Math.abs(seed.vx || 80);
        }
      }
    }
  }
}

/**
 * Draw moving blockers.
 */
function drawBlockers() {
  for (const b of gameState.blockers) {
    ctx.save();
    drawRoundedRect(b.x, b.y, b.width, b.height, 6);
    ctx.fillStyle = "#546e7a";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#cfd8dc";
    ctx.stroke();

    // Hazard stripe accent
    ctx.fillStyle = "#ffb74d";
    ctx.fillRect(b.x + 4, b.y + b.height / 2 - 3, b.width - 8, 6);
    ctx.restore();
  }
}

/**
 * Prevent unplanted seeds from overlapping each other.
 */
function resolveSeedCollisions() {
  const seeds = gameState.seeds;
  for (let i = 0; i < seeds.length; i++) {
    const a = seeds[i];
    if (a.planted) continue;

    for (let j = i + 1; j < seeds.length; j++) {
      const b = seeds[j];
      if (b.planted) continue;

      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      const minDist = a.radius + b.radius + 2;

      if (dist > 0.001 && dist < minDist) {
        const overlap = (minDist - dist) * 0.5;
        const nx = dx / dist;
        const ny = dy / dist;
        a.x -= nx * overlap;
        a.y -= ny * overlap;
        b.x += nx * overlap;
        b.y += ny * overlap;

        // Gentle elastic impulse exchange
        const relVx = a.vx - b.vx;
        const relVy = a.vy - b.vy;
        const impact = relVx * nx + relVy * ny;
        if (impact > 0) {
          a.vx -= impact * nx * 0.6;
          a.vy -= impact * ny * 0.6;
          b.vx += impact * nx * 0.6;
          b.vy += impact * ny * 0.6;
        }
      }
    }
  }
}

function setStatusMessage(msg, duration = 2.0) {
  gameState.statusMessage = msg;
  gameState.statusTimer = duration;
}

/**
 * Borrow a property from a magnet, transfer a borrowed property to another magnet,
 * or reverse/return a borrowed property back to its original magnet.
 */
function handleMagnetBorrowAction(magnet) {
  // Case 1: Player is NOT holding a borrowed property
  if (!gameState.borrowedProperty) {
    // If this magnet currently holds a transferred property from another magnet, return it
    if (magnet.borrowedFromId) {
      const source = gameState.magnets.find((m) => m.id === magnet.borrowedFromId);
      if (source) {
        source.polarity = source.basePolarity;
        source.borrowedOut = false;
      }
      magnet.polarity = magnet.basePolarity;
      magnet.borrowedFromId = null;
      playClickSound();
      return;
    }

    // Otherwise, borrow this magnet's property if it's available
    if (!magnet.borrowedOut && magnet.polarity) {
      if (gameState.borrowPoints <= 0) {
        setStatusMessage("Invalid: No borrow points remaining! Press R to restart", 2.2);
        return;
      }
      gameState.borrowPoints -= 1;
      gameState.borrowedProperty = {
        sourceId: magnet.id,
        polarity: magnet.polarity,
        strength: magnet.strength,
        range: magnet.range,
      };
      magnet.polarity = null;
      magnet.borrowedOut = true;
      spawnRippleEffect(magnet.x, magnet.y, "#ffd54f", 38);
      playBorrowSound();
      if (gameState.selectedLevel === 0 && gameState.tutorialStep === 4 && magnet.id === "M1") {
        gameState.tutorialStep = 5;
        updateTutorialUI();
      }
    }
    return;
  }

  // Case 2: Player IS holding a borrowed property
  const held = gameState.borrowedProperty;

  // Clicking the original source magnet returns the property to it
  if (magnet.id === held.sourceId) {
    magnet.polarity = held.polarity;
    magnet.borrowedOut = false;
    gameState.borrowedProperty = null;
    playClickSound();
    return;
  }

  // Transfer the borrowed property to this target magnet (if it isn't itself borrowed out)
  if (!magnet.borrowedOut) {
    // If target already had another borrowed property, return that one first
    if (magnet.borrowedFromId) {
      const prevSource = gameState.magnets.find((m) => m.id === magnet.borrowedFromId);
      if (prevSource) {
        prevSource.polarity = prevSource.basePolarity;
        prevSource.borrowedOut = false;
      }
    }
    magnet.polarity = held.polarity;
    magnet.strength = held.strength;
    magnet.range = held.range;
    magnet.borrowedFromId = held.sourceId;
    gameState.borrowedProperty = null;
    setStatusMessage(`Transferred ${held.polarity.toUpperCase()} from ${held.sourceId} → ${magnet.id}`);
    spawnRippleEffect(magnet.x, magnet.y, "#ffd54f", 42);
    playTransferSound();
    if (gameState.selectedLevel === 0 && gameState.tutorialStep === 5 && magnet.id === "M2") {
      gameState.tutorialStep = 6;
      updateTutorialUI();
    }
  } else {
    setStatusMessage("Invalid transfer: Target magnet is empty", 1.8);
  }
}

function getCanvasCoords(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (canvas.width / rect.width),
    y: (e.clientY - rect.top) * (canvas.height / rect.height),
  };
}

function findObjectAt(x, y) {
  for (const magnet of gameState.magnets) {
    if (Math.hypot(x - magnet.x, y - magnet.y) <= magnet.radius + 10) {
      return { type: "magnet", obj: magnet };
    }
  }
  for (const seed of gameState.seeds) {
    if (!seed.planted && Math.hypot(x - seed.x, y - seed.y) <= seed.radius + 8) {
      return { type: "seed", obj: seed };
    }
  }
  return null;
}

canvas.addEventListener("mousemove", (e) => {
  if (gameState.screen !== "playing") {
    canvas.style.cursor = "default";
    return;
  }
  const { x, y } = getCanvasCoords(e);
  const hit = findObjectAt(x, y);
  gameState.hoveredObject = hit ? { type: hit.type, id: hit.obj.id } : null;
  canvas.style.cursor = hit ? "pointer" : "default";
});

canvas.addEventListener("click", (e) => {
  if (gameState.screen !== "playing") return;
  canvas.focus();
  const { x, y } = getCanvasCoords(e);
  const hit = findObjectAt(x, y);

  if (!hit) {
    gameState.selectedObject = null;
    return;
  }

  // Tutorial Step 3: Require clicking M1 to select it (without borrowing yet)
  if (gameState.selectedLevel === 0 && gameState.tutorialStep === 3) {
    if (hit.type === "magnet" && hit.obj.id === "M1") {
      gameState.selectedObject = { type: "magnet", id: "M1" };
      gameState.tutorialStep = 4;
      updateTutorialUI();
      playClickSound();
    } else {
      setStatusMessage("Hint: Click the highlighted blue magnet (M1)!", 1.8);
    }
    return;
  }

  // Tutorial Step 5: Hint if player clicks wrong object instead of M2
  if (gameState.selectedLevel === 0 && gameState.tutorialStep === 5) {
    if (hit.type !== "magnet" || hit.obj.id !== "M2") {
      setStatusMessage("Hint: Click the highlighted red magnet (M2) to transfer!", 1.8);
      return;
    }
  }

  gameState.selectedObject = { type: hit.type, id: hit.obj.id };

  if (hit.type === "magnet") {
    handleMagnetBorrowAction(hit.obj);
  } else {
    if (gameState.borrowedProperty) {
      setStatusMessage("Invalid transfer: Select a magnet, not a seed", 1.8);
    }
    playClickSound();
  }
});

/**
 * Cancel an active borrowing operation and restore the source magnet.
 */
function cancelBorrowing() {
  if (!gameState.borrowedProperty) return;
  const source = gameState.magnets.find((m) => m.id === gameState.borrowedProperty.sourceId);
  if (source) {
    source.polarity = gameState.borrowedProperty.polarity;
    source.borrowedOut = false;
  }
  gameState.borrowedProperty = null;
  playClickSound();
}

/**
 * Cycle through selectable objects (magnets + unplanted seeds) using arrow keys.
 */
function moveSelection(step) {
  const items = [
    ...gameState.magnets.map((m) => ({ type: "magnet", id: m.id })),
    ...gameState.seeds.filter((s) => !s.planted).map((s) => ({ type: "seed", id: s.id })),
  ];
  if (items.length === 0) return;

  if (!gameState.selectedObject) {
    gameState.selectedObject = items[0];
    return;
  }

  const idx = items.findIndex(
    (item) =>
      item.type === gameState.selectedObject.type &&
      item.id === gameState.selectedObject.id
  );
  const nextIdx = (idx + step + items.length) % items.length;
  gameState.selectedObject = items[nextIdx];
}

window.addEventListener("keydown", (e) => {
  if (gameState.screen !== "playing" && gameState.screen !== "paused") return;

  // P toggles Pause / Resume
  if (e.key === "p" || e.key === "P") {
    e.preventDefault();
    pauseBtn.click();
    return;
  }

  // Block all other gameplay controls while paused
  if (gameState.screen === "paused") return;

  if (e.key === "m" || e.key === "M") {
    e.preventDefault();
    soundBtn.click();
    return;
  }

  if (e.key === "Escape") {
    e.preventDefault();
    if (gameState.borrowedProperty) {
      cancelBorrowing();
    } else {
      gameState.selectedObject = null;
    }
    return;
  }

  if (
    e.key === "ArrowRight" ||
    e.key === "ArrowDown" ||
    e.key === "ArrowLeft" ||
    e.key === "ArrowUp" ||
    e.key === "d" ||
    e.key === "D" ||
    e.key === "s" ||
    e.key === "S" ||
    e.key === "a" ||
    e.key === "A" ||
    e.key === "w" ||
    e.key === "W"
  ) {
    e.preventDefault();
    if (gameState.selectedObject && gameState.selectedObject.type === "magnet") {
      const magnet = gameState.magnets.find((m) => m.id === gameState.selectedObject.id);
      if (magnet) {
        const step = 18;
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") magnet.x += step;
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") magnet.x -= step;
        if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") magnet.y += step;
        if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") magnet.y -= step;
        magnet.x = Math.max(PLAY_AREA.x + 24, Math.min(PLAY_AREA.x + PLAY_AREA.width - 24, magnet.x));
        magnet.y = Math.max(PLAY_AREA.y + 24, Math.min(PLAY_AREA.y + PLAY_AREA.height - 24, magnet.y));
        return;
      }
    }
    const dir =
      e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "d" || e.key === "D" || e.key === "s" || e.key === "S"
        ? 1
        : -1;
    moveSelection(dir);
    return;
  }

  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    if (gameState.selectedObject && gameState.selectedObject.type === "magnet") {
      const magnet = gameState.magnets.find((m) => m.id === gameState.selectedObject.id);
      if (magnet) handleMagnetBorrowAction(magnet);
    }
    return;
  }

  if (e.key === "r" || e.key === "R") {
    e.preventDefault();
    initLevel(gameState.selectedLevel);
    setStatusMessage("Level restarted — Borrow points reset", 1.5);
    playClickSound();
    return;
  }

  // Number keys 1-9 select magnets directly
  if (e.key >= "1" && e.key <= "9") {
    const index = Number(e.key) - 1;
    if (index < gameState.magnets.length) {
      const magnet = gameState.magnets[index];
      gameState.selectedObject = { type: "magnet", id: magnet.id };
      if (gameState.selectedLevel === 0 && gameState.tutorialStep === 3 && magnet.id === "M1") {
        gameState.tutorialStep = 4;
        updateTutorialUI();
      }
      updateHud();
      playClickSound();
    }
  }
});

/**
 * Apply magnetic attraction/repulsion forces from active magnets to unplanted seeds.
 */
function applyMagnetForces(dt) {
  for (const magnet of gameState.magnets) {
    if (!magnet.polarity || magnet.borrowedOut) continue;

    for (const seed of gameState.seeds) {
      if (seed.planted) continue;

      const dx = magnet.x - seed.x;
      const dy = magnet.y - seed.y;
      const dist = Math.hypot(dx, dy);

      if (dist < magnet.range) {
        if (dist > 12) {
          const falloff = 1 - dist / magnet.range;
          const dir = magnet.polarity === "attract" ? 1 : -1;
          const accel = magnet.strength * falloff * dir;
          seed.vx += (dx / dist) * accel * dt;
          seed.vy += (dy / dist) * accel * dt;
        } else if (magnet.polarity === "attract") {
          // Gentle settle near magnet center to prevent slingshot jitter
          seed.vx *= 0.85;
          seed.vy *= 0.85;
        } else {
          // Repel: push outward even if very close so seeds never get stuck
          const nx = dist > 0.001 ? dx / dist : 1;
          const ny = dist > 0.001 ? dy / dist : 0;
          seed.vx -= nx * magnet.strength * dt;
          seed.vy -= ny * magnet.strength * dt;
        }
      }
    }
  }
}

/**
 * Draw all magnet objects with color-coded polarity and range indicators.
 */
function drawMagnets() {
  for (const magnet of gameState.magnets) {
    const isBorrowedOut = magnet.borrowedOut || !magnet.polarity;
    const isAttract = magnet.polarity === "attract";
    const color = isBorrowedOut ? "#78909c" : isAttract ? "#29b6f6" : "#ef5350";
    const symbol = isBorrowedOut ? "∅" : isAttract ? "+" : "−";
    const ownerTag = magnet.borrowedFromId ? ` [from ${magnet.borrowedFromId}]` : ` [${magnet.id}]`;
    const label = isBorrowedOut
      ? `${magnet.id}: BORROWED`
      : `${magnet.id}: ${isAttract ? "ATTRACT" : "REPEL"}${ownerTag}`;

    ctx.save();
    if (!isBorrowedOut) {
      // Magnetic field range ring
      ctx.beginPath();
      ctx.arc(magnet.x, magnet.y, magnet.range, 0, Math.PI * 2);
      ctx.fillStyle = isAttract ? "rgba(41, 182, 246, 0.06)" : "rgba(239, 83, 80, 0.06)";
      ctx.fill();
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = isAttract ? "rgba(41, 182, 246, 0.35)" : "rgba(239, 83, 80, 0.35)";
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Magnet body
    ctx.beginPath();
    ctx.arc(magnet.x, magnet.y, magnet.radius, 0, Math.PI * 2);
    ctx.fillStyle = isBorrowedOut ? "rgba(120, 144, 156, 0.25)" : color;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = magnet.borrowedFromId ? "#ffd54f" : "#ffffff";
    ctx.stroke();

    // Selection / hover indicator
    const isSelected =
      gameState.selectedObject &&
      gameState.selectedObject.type === "magnet" &&
      gameState.selectedObject.id === magnet.id;
    const isHovered =
      gameState.hoveredObject &&
      gameState.hoveredObject.type === "magnet" &&
      gameState.hoveredObject.id === magnet.id;

    if (isSelected || isHovered) {
      ctx.beginPath();
      ctx.arc(magnet.x, magnet.y, magnet.radius + 7, 0, Math.PI * 2);
      ctx.lineWidth = isSelected ? 3 : 2;
      ctx.strokeStyle = isSelected ? "#ffd54f" : "rgba(255, 255, 255, 0.7)";
      ctx.stroke();
    }

    // Polarity symbol
    ctx.fillStyle = isBorrowedOut ? "#cfd8dc" : "#0d1711";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 20px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    ctx.fillText(symbol, magnet.x, magnet.y + 1);

    // Property label below magnet
    ctx.fillStyle = color;
    ctx.font = "bold 11px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    ctx.fillText(label, magnet.x, magnet.y + magnet.radius + 13);
    ctx.restore();
  }
}
function drawSeeds() {
  for (const seed of gameState.seeds) {
    ctx.save();
    // Outer soft glow
    ctx.beginPath();
    ctx.arc(seed.x, seed.y, seed.radius + 5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
    ctx.fill();

    // Seed body
    ctx.beginPath();
    ctx.arc(seed.x, seed.y, seed.radius, 0, Math.PI * 2);
    ctx.fillStyle = seed.color;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#1b2e22";
    ctx.stroke();

    // Selection / hover indicator for seed
    const isSelected =
      gameState.selectedObject &&
      gameState.selectedObject.type === "seed" &&
      gameState.selectedObject.id === seed.id;
    const isHovered =
      gameState.hoveredObject &&
      gameState.hoveredObject.type === "seed" &&
      gameState.hoveredObject.id === seed.id;

    if (isSelected || isHovered) {
      ctx.beginPath();
      ctx.arc(seed.x, seed.y, seed.radius + 7, 0, Math.PI * 2);
      ctx.lineWidth = isSelected ? 2.5 : 1.5;
      ctx.strokeStyle = isSelected ? "#ffd54f" : "rgba(255, 255, 255, 0.7)";
      ctx.stroke();
    }

    // Highlight
    ctx.beginPath();
    ctx.arc(seed.x - seed.radius * 0.3, seed.y - seed.radius * 0.3, seed.radius * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    ctx.fill();

    // Identity label
    ctx.fillStyle = "#142219";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 13px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    ctx.fillText(seed.id, seed.x, seed.y + 1);
    ctx.restore();
  }
}

/**
 * Draw simple on-screen tutorial instructions for Level 1.
 */
function drawLevel1Tutorial() {
  if (gameState.selectedLevel !== 1) return;

  let tip = "Tutorial: Click a magnet (or 1-2 + Enter) to select & borrow its property. Blue (+) attracts, Red (−) repels.";
  if (gameState.borrowedProperty) {
    tip = `Tutorial: Holding ${gameState.borrowedProperty.polarity.toUpperCase()}! Click another magnet to transfer it, or press Esc to cancel.`;
  } else if (gameState.plantedCount > 0) {
    tip = `Great! ${gameState.plantedCount} / ${gameState.plots.length} seeds planted. Guide the rest into matching plots!`;
  }

  ctx.save();
  ctx.fillStyle = "rgba(13, 23, 17, 0.78)";
  drawRoundedRect(76, PLAY_AREA.y + PLAY_AREA.height - 34, PLAY_AREA.width - 40, 26, 8);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#c8e6c9";
  ctx.font = "600 12px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
  ctx.fillText(tip, canvas.width / 2, PLAY_AREA.y + PLAY_AREA.height - 21);
  ctx.restore();
}

function updateEffects(dt) {
  for (let i = gameState.effects.length - 1; i >= 0; i--) {
    const fx = gameState.effects[i];
    fx.radius += 90 * dt;
    fx.alpha -= 1.6 * dt;
    if (fx.alpha <= 0 || fx.radius >= fx.maxRadius) {
      gameState.effects.splice(i, 1);
    }
  }
}

function drawEffects() {
  for (const fx of gameState.effects) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(fx.x, fx.y, fx.radius, 0, Math.PI * 2);
    ctx.strokeStyle = fx.color;
    ctx.globalAlpha = Math.max(0, fx.alpha);
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }
}

function drawTutorialGuidance() {
  if (gameState.selectedLevel !== 0 || gameState.tutorialStep === 0) return;

  let targetId = null;
  if (gameState.tutorialStep === 2) {
    targetId = gameState.tutorialSubStep === 0 ? "M1" : "M2";
  } else if (gameState.tutorialStep === 3 || gameState.tutorialStep === 4) {
    targetId = "M1";
  } else if (gameState.tutorialStep === 5) {
    targetId = "M2";
  }

  if (!targetId) return;
  const target = gameState.magnets.find((m) => m.id === targetId);
  if (!target) return;

  const pulse = (Math.sin(performance.now() / 220) + 1) * 0.5;
  ctx.save();
  ctx.beginPath();
  ctx.arc(target.x, target.y, target.radius + 10 + pulse * 6, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffd54f";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Arrow pointing down at the target magnet
  const ay = target.y - target.radius - 26 - pulse * 6;
  ctx.fillStyle = "#ffd54f";
  ctx.beginPath();
  ctx.moveTo(target.x, ay + 14);
  ctx.lineTo(target.x - 9, ay);
  ctx.lineTo(target.x + 9, ay);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function updateHud() {
  const remainingSeeds = gameState.seeds.filter((s) => !s.planted).length;
  hudLevel.textContent = `Level ${gameState.selectedLevel}`;
  hudSeeds.textContent = `Seeds Left: ${remainingSeeds}`;
  hudBorrows.textContent = `Borrows: ${gameState.borrowPoints}/${gameState.maxBorrowPoints}`;
  hudSelected.textContent = gameState.selectedObject
    ? `Selected: ${gameState.selectedObject.id}`
    : "Selected: None";
  hudBorrowed.textContent = gameState.borrowedProperty
    ? `Held: ${gameState.borrowedProperty.polarity.toUpperCase()} (${gameState.borrowedProperty.sourceId})`
    : "Held: None";
}

/**
 * Render the active screen on the canvas.
 */
function render() {
  drawBackground();

  if (gameState.screen === "playing" || gameState.screen === "paused") {
    updateHud();
    drawLevelLayout(gameState.selectedLevel);
    drawBlockers();
    drawMagnets();
    drawSeeds();
    drawEffects();
    drawTutorialGuidance();
    drawLevel1Tutorial();

    // Transfer / validation feedback banner
    if (gameState.statusTimer > 0 && gameState.statusMessage) {
      ctx.textAlign = "center";
      ctx.font = "bold 13px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
      ctx.fillStyle = gameState.statusMessage.startsWith("Invalid") ? "#ff8a80" : "#ffd54f";
      ctx.fillText(gameState.statusMessage, canvas.width / 2, canvas.height - 20);
    }

    if (gameState.screen === "paused") {
      ctx.save();
      ctx.fillStyle = "rgba(11, 20, 15, 0.55)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#e8f5e9";
      ctx.font = "bold 36px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
      ctx.fillText("PAUSED", canvas.width / 2, canvas.height / 2);
      ctx.restore();
    }
  }
}

let lastTime = performance.now();

function gameLoop(now = performance.now()) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (gameState.screen === "playing") {
    if (gameState.statusTimer > 0) {
      gameState.statusTimer = Math.max(0, gameState.statusTimer - dt);
    }
    applyMagnetForces(dt);
    updateBlockers(dt);
    updateSeeds(dt);
    updateEffects(dt);
    checkSeedPlotCollisions();
    checkLoseCondition();
  }

  render();
  requestAnimationFrame(gameLoop);
}

updateLevelButtons();
requestAnimationFrame(gameLoop);
