/* Grab the canvas and context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Resize canvas to fill window
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// ----- GAME STATE -----

// Ship properties
const ship = {
  x: canvas.width / 2,
  y: canvas.height - 100, // start near "Earth" at bottom
  angle: -Math.PI / 2,    // pointing up
  radius: 20,
  speed: 0,
  maxSpeed: 5,
  friction: 0.98
};

const keys = {
  left: false,
  right: false,
  up: false
};

// ----- INPUT HANDLING -----

window.addEventListener('keydown', (e) => {
  if (e.code === 'ArrowLeft') keys.left = true;
  if (e.code === 'ArrowRight') keys.right = true;
  if (e.code === 'ArrowUp') keys.up = true;
});

window.addEventListener('keyup', (e) => {
  if (e.code === 'ArrowLeft') keys.left = false;
  if (e.code === 'ArrowRight') keys.right = false;
  if (e.code === 'ArrowUp') keys.up = false;
});

// ----- UPDATE -----

function update() {
  // Rotate ship
  const rotationSpeed = 0.06;
  if (keys.left) ship.angle -= rotationSpeed;
  if (keys.right) ship.angle += rotationSpeed;

  // Thrust forward
  const thrust = 0.2;
  if (keys.up) {
    ship.speed += thrust;
    if (ship.speed > ship.maxSpeed) ship.speed = ship.maxSpeed;
  } else {
    // Apply friction when not thrusting
    ship.speed *= ship.friction;
  }

  // Update position based on angle & speed
  ship.x += Math.cos(ship.angle) * ship.speed;
  ship.y += Math.sin(ship.angle) * ship.speed;

  // Screen wrap: if ship leaves one edge, appear on opposite
  if (ship.x < 0) ship.x = canvas.width;
  if (ship.x > canvas.width) ship.x = 0;
  if (ship.y < 0) ship.y = canvas.height;
  if (ship.y > canvas.height) ship.y = 0;
}

// ----- DRAW -----

function drawShip() {
  ctx.save();
  ctx.translate(ship.x, ship.y);
  ctx.rotate(ship.angle);

  // Ship body (triangle)
  ctx.beginPath();
  ctx.moveTo(ship.radius, 0);             // nose
  ctx.lineTo(-ship.radius, ship.radius);  // rear bottom
  ctx.lineTo(-ship.radius, -ship.radius); // rear top
  ctx.closePath();
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Flame when thrusting
  if (keys.up) {
    ctx.beginPath();
    ctx.moveTo(-ship.radius, 0);
    ctx.lineTo(-ship.radius - 10, 5);
    ctx.lineTo(-ship.radius - 10, -5);
    ctx.closePath();
    ctx.fillStyle = 'orange';
    ctx.fill();
  }

  ctx.restore();
}

function drawBackground() {
  // simple starfield
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'white';
  for (let i = 0; i < 100; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    ctx.fillRect(x, y, 1, 1);
  }

  // Earth as a blue circle at bottom
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height + 200, 250, Math.PI, 2 * Math.PI);
  ctx.fillStyle = '#1e90ff';
  ctx.fill();

  // Moon as a gray circle at top
  ctx.beginPath();
  ctx.arc(canvas.width / 2, 100, 40, 0, Math.PI * 2);
  ctx.fillStyle = '#cccccc';
  ctx.fill();
}

// ----- GAME LOOP -----

function gameLoop() {
  update();

  // Clear & draw
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBackground();
  drawShip();

  requestAnimationFrame(gameLoop);
}

gameLoop();
*/