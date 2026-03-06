const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Game state
let gameState = 'intro';        
let earthAlpha = 1.0;           
let earthX = -200;              

// Game variables
let score = 0;
let gameTime = 60;              
let lastSecond = 60;            
let gameOver = false;           // Mission failed (crash)
let missionComplete = false;    // Timer finished

// Ship (with radius for collision)
let ship = {
  x: 200,
  y: 300,
  width: 40,
  height: 40,
  radius: 20
};

// Game objects
let stars = [];
let bullets = [];
let asteroids = [];
let asteroidSpawnTimer = 0;

// Keys
const keys = {
  up: false, down: false, left: false, right: false
};

// Collision detection function
function checkCollision(obj1, obj2) {
  const dx = obj1.x - obj2.x;
  const dy = obj1.y - obj2.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  return distance < obj1.radius + obj2.radius;
}

// Input
window.addEventListener('keydown', (e) => {
  switch(e.code) {
    case 'ArrowUp': keys.up = true; break;
    case 'ArrowDown': keys.down = true; break;
    case 'ArrowLeft': keys.left = true; break;
    case 'ArrowRight': keys.right = true; break;
    case 'Space':
      e.preventDefault();
      if (gameState === 'intro') {
        gameState = 'playing';
        createStars();
        gameTime = 60;
        score = 0;
        gameOver = false;
        missionComplete = false;
        ship.x = canvas.width / 4;
        ship.y = canvas.height / 2;
      } else if (gameState === 'playing' && !gameOver && !missionComplete) {
        shootBullet();
      }
      break;
  }
});

window.addEventListener('keyup', (e) => {
  switch(e.code) {
    case 'ArrowUp': keys.up = false; break;
    case 'ArrowDown': keys.down = false; break;
    case 'ArrowLeft': keys.left = false; break;
    case 'ArrowRight': keys.right = false; break;
  }
});

// Shooting
function shootBullet() {
  if (gameState === 'playing' && !gameOver && !missionComplete) {
    bullets.push({
      x: ship.x + ship.width / 2,
      y: ship.y,
      speed: 8,
      width: 6,
      height: 3,
      radius: 3
    });
  }
}

// Stars
function createStars() {
  stars = [];
  for (let i = 0; i < 100; i++) {
    stars.push({
      x: Math.random() * canvas.width * 2,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 2 + 0.5
    });
  }
}

// Asteroids
function spawnAsteroid() {
  asteroids.push({
    x: canvas.width + 50,
    y: Math.random() * (canvas.height - 100) + 50,
    radius: 20 + Math.random() * 20,
    speed: 2 + Math.random() * 3,
    points: 10
  });
}

// Score display
function drawScore() {
  ctx.shadowColor = '#00ff41';
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#00ff41';
  ctx.font = 'bold 24px "Courier New", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(`SCORE: ${score}`, 20, 20);
  ctx.shadowBlur = 0;
}

// Timer display
function drawTimer() {
  const displayTime = Math.floor(gameTime);
  ctx.shadowColor = '#ff4444';
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#ff4444';
  ctx.font = 'bold 24px "Courier New", monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillText(`TIME: ${displayTime.toString().padStart(2, '0')}s`, canvas.width - 20, 20);
  ctx.shadowBlur = 0;
}

// Mission Failed screen
function drawMissionFailed() {
  ctx.fillStyle = 'rgba(0,0,0,0.9)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  ctx.shadowColor = 'red';
  ctx.shadowBlur = 15;
  ctx.fillStyle = 'red';
  ctx.font = 'bold 48px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MISSION FAILED', canvas.width / 2, canvas.height / 2);
  
  ctx.fillStyle = 'white';
  ctx.font = 'bold 28px "Courier New", monospace';
  ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 60);
  ctx.fillText('Refresh to try again', canvas.width / 2, canvas.height / 2 + 110);
  ctx.shadowBlur = 0;
}

// Mission Complete screen
function drawMissionComplete() {
  ctx.fillStyle = 'rgba(0,0,0,0.9)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  ctx.shadowColor = '#ffd700';
  ctx.shadowBlur = 15;
  ctx.fillStyle = '#ffd700';
  ctx.font = 'bold 48px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MISSION COMPLETE', canvas.width / 2, canvas.height / 2);
  
  ctx.fillStyle = 'white';
  ctx.font = 'bold 28px "Courier New", monospace';
  ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 60);
  ctx.shadowBlur = 0;
}

// Drawing functions
function drawEarth() {
  ctx.save();
  ctx.globalAlpha = earthAlpha;
  const centerY = canvas.height / 2;
  const radius = 260;
  ctx.beginPath();
  ctx.arc(earthX, centerY, radius, -Math.PI / 2, Math.PI / 2);
  ctx.fillStyle = '#1e90ff';
  ctx.fill();
  ctx.restore();
}

function drawShip() {
  ctx.save();
  ctx.translate(ship.x, ship.y);
  ctx.beginPath();
  ctx.moveTo(ship.width / 2, 0);
  ctx.lineTo(-ship.width / 2, -ship.height / 2);
  ctx.lineTo(-ship.width / 2, ship.height / 2);
  ctx.closePath();
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.restore();
}

function drawBullets() {
  ctx.fillStyle = '#00ff41';
  for (let bullet of bullets) {
    ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
  }
}

function drawStars() {
  ctx.fillStyle = 'white';
  for (let star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawAsteroids() {
  ctx.fillStyle = '#654321';  // Dark brown
  for (let asteroid of asteroids) {
    ctx.beginPath();
    ctx.arc(asteroid.x, asteroid.y, asteroid.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawIntroText() {
  ctx.shadowColor = '#00ff41';
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#00ff41';
  ctx.font = 'bold 22px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const lines = [
    '"The last transport is ready to leave for the Moon,',
    'but we need you to clear the way, Commander."',
    '',
    'ARROW KEYS  to move   SPACEBAR   to shoot!',
    'Press   SPACEBAR   to launch mission!'
  ];

  let y = canvas.height / 3;
  for (let line of lines) {
    ctx.fillText(line, canvas.width / 2, y);
    y += 32;
  }
  ctx.shadowBlur = 0;
}

function drawBackground() {
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawStars();
  drawEarth();
  drawAsteroids();
  drawBullets();
  drawShip();
  if (gameState === 'playing' && !gameOver && !missionComplete) {
    drawScore();
    drawTimer();
  }
}

// Main game loop
function gameLoop() {
  if (gameState === 'playing' && !gameOver && !missionComplete) {
    // Stars scroll
    for (let i = stars.length - 1; i >= 0; i--) {
      stars[i].x -= stars[i].speed;
      if (stars[i].x < -10) {
        stars[i].x = canvas.width * 2;
        stars[i].y = Math.random() * canvas.height;
      }
    }

    // Earth fade
    earthAlpha -= 0.003;
    earthX -= 2;
    if (earthAlpha < 0) earthAlpha = 0;
    if (earthX < -600) earthX = -600;
    
    // Spawn asteroids
    asteroidSpawnTimer++;
    if (asteroidSpawnTimer > 90) {
      spawnAsteroid();
      asteroidSpawnTimer = 0;
    }
    
    // Move asteroids
    for (let i = asteroids.length - 1; i >= 0; i--) {
      asteroids[i].x -= asteroids[i].speed;
      if (asteroids[i].x + asteroids[i].radius < 0) {
        asteroids.splice(i, 1);
      }
    }
    
    // Ship movement
    const keySpeed = 4;
    if (keys.up) ship.y -= keySpeed;
    if (keys.down) ship.y += keySpeed;
    if (keys.left) ship.x -= keySpeed;
    if (keys.right) ship.x += keySpeed;
    
    // Keep ship on screen
    ship.x = Math.max(40, Math.min(canvas.width - 40, ship.x));
    ship.y = Math.max(40, Math.min(canvas.height - 40, ship.y));

    // Bullet vs Asteroid collision
    for (let b = bullets.length - 1; b >= 0; b--) {
      for (let a = asteroids.length - 1; a >= 0; a--) {
        if (checkCollision(bullets[b], asteroids[a])) {
          score += asteroids[a].points;
          asteroids.splice(a, 1);
          bullets.splice(b, 1);
          break;
        }
      }
    }

    // Ship vs Asteroid collision (MISSION FAILED!)
    for (let a = asteroids.length - 1; a >= 0; a--) {
      if (checkCollision(ship, asteroids[a])) {
        gameOver = true;
        break;
      }
    }

    // Timer countdown
    gameTime -= 1/60;
    if (gameTime <= 0) {
      missionComplete = true;  // SUCCESS!
    }
  }
  
  // Update bullets always
  for (let i = bullets.length - 1; i >= 0; i--) {
    bullets[i].x += bullets[i].speed;
    if (bullets[i].x > canvas.width) {
      bullets.splice(i, 1);
    }
  }
  
  // Draw everything
  drawBackground();
  
  if (gameState === 'intro') {
    drawIntroText();
  } else if (gameOver) {
    drawMissionFailed();
  } else if (missionComplete) {
    drawMissionComplete();
  }
  
  requestAnimationFrame(gameLoop);
}

gameLoop();
