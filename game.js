// BORROW MAGNET GARDENS - Phase 1: Project Setup

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GAME_TITLE = "BORROW MAGNET GARDENS";

/**
 * Draw a subtle garden grid background for the 2D environment.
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
 * Render the Phase 1 setup screen.
 */
function render() {
  drawBackground();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = "#a5d6a7";
  ctx.font = "bold 36px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
  ctx.fillText(GAME_TITLE, canvas.width / 2, canvas.height / 2 - 18);

  ctx.fillStyle = "#81c784";
  ctx.font = "16px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
  ctx.fillText("Phase 1: Project Setup Complete", canvas.width / 2, canvas.height / 2 + 24);
}

/**
 * Main game loop.
 */
function gameLoop() {
  render();
  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
