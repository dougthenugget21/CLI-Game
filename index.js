// STEP 1: Get the canvas and 2D drawing context

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');



// STEP 2: Make the canvas fill the browser window
function resizeCanvas () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// STEP 11: Mouse position for ship control
let mouseX = canvas.width / 4;
let mouseY = canvas.height / 2;

let bullets = [];

function shootBullet () {
    bullets.push({
        x: ship.x + ship.width / 2,
        y: ship.y,
        speed: 8,
        width: 6,
        height: 3
    });
}

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;

    mouseX = Math.max(40, Math.min(canvas.width - 40, mouseX));
    mouseY = Math.max(40, Math.min(canvas.height - 40, mouseY));
});

canvas.addEventListener('click', (e) => {
    if (gameState === 'intro') {
        gameState = 'playing';
    } else {
        shootBullet();
    }
});

// STEP 3: Define the ship's position and size & Ship follows mouse
const ship = {
    get x() { return mouseX; },
    get y() { return mouseY; },
    width: 40,
    height: 40
};

// STEP 4: Draw the ship as a triangle pointing RIGHT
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

// STEP 5: Draw Earth as a big circle on the left side
function drawEarth() {
    // Center of Earth is off to the left, so we see just the right edge
    const centerX = -200;
    const centerY = canvas.height / 2;
    const radius = 260;

    ctx.beginPath();
// Draw the right half of the circle (top to bottom)
    ctx.arc(centerX, centerY, radius, -Math.PI / 2, Math.PI / 2);
    ctx.fillStyle = '#1E90FF';
    ctx.fill();
}

function drawBullets() {
    ctx.fillStyle = 'yellow';
    for (let bullet of bullets) {
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    }
}

// STEP 6: For now, just draw a black background so we see something
function drawBackground() {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawEarth();
    drawBullets();
    drawShip();
}



// STEP 9: Draw the intro mission briefing
function drawIntroText() {
    ctx.shadowColor = '#00FF41';
    ctx.shadowBlur = 8;

    ctx.fillStyle = '#00FF41';
    ctx.font = 'bold 22px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const lines = [
        'The last transport is ready to leave for the Moon,',
        'but we need you to clear the way, Commander.',
        '',
        'Use UP/DOWN arrows to move',
        'Press ENTER or SPACE to launch!'
    ];

    let y = canvas.height / 3
    for (let line of lines) {
        ctx.fillText(line, canvas.width / 2, y);
        y+= 32;
    }

    ctx.shadowBlur = 0;
}

// STEP 10: Game loop - keeps redrawing forever at 60fps
let gameState = 'intro';

function gameLoop() {
    // Update bullets (move right)
    for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].x += bullets[i].speed;

        // Remove bullets off right edge
        if (bullets[i].x > canvas.width) {
            bullets.splice(i, 1);
        }
    }

    drawBackground();

    if (gameState === 'intro') {
        drawIntroText();
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();