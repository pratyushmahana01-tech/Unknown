
const screens = document.querySelectorAll(".screen");
const music = document.getElementById("birthdayMusic");

// SCREEN NAVIGATION

function changeScreen(screenNumber) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document
        .getElementById("screen" + screenNumber)
        .classList.add("active");
}

function openSurprise() {
    music.play().catch(() => {
        console.log("Music could not start automatically.");
    });

    changeScreen(2);
    startFireworks();
}

function showPhoto() {
    changeScreen(3);
}

function showFinal() {
    changeScreen(4);
    startFireworks();
}

function restartWebsite() {
    changeScreen(1);

    music.pause();
    music.currentTime = 0;

    stopFireworks();
}

// SHINY FLOATING BALLOONS

const balloonContainer = document.getElementById("balloons");

const balloonColors = [
    "#ff1744",
    "#ff9100",
    "#ffea00",
    "#00e676",
    "#00b0ff",
    "#d500f9",
    "#ff4081"
];

for (let i = 0; i < 10; i++) {
    const balloon = document.createElement("div");

    balloon.className = "balloon";

    const color = balloonColors[
        Math.floor(Math.random() * balloonColors.length)
    ];

    balloon.style.setProperty("--balloon-color", color);

    balloon.style.left = Math.random() * 100 + "%";

    const size = 38 + Math.random() * 20;

    balloon.style.width = size + "px";
    balloon.style.height = size * 1.3 + "px";

    balloon.style.animationDuration =
        (12 + Math.random() * 9) + "s";

    balloon.style.animationDelay =
        -(Math.random() * 20) + "s";

    balloonContainer.appendChild(balloon);
}

// OPTIMIZED GLOWING FIREWORKS

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let fireworksInterval = null;
let animationFrame = null;
let fireworksRunning = false;

const fireworkColors = [
    "#ff1744",
    "#ffea00",
    "#00e5ff",
    "#ff00cc",
    "#76ff03",
    "#ffffff",
    "#ff9100"
];

// CANVAS SIZE

function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

// CREATE FIREWORK

function createFirework() {
    const x = Math.random() * window.innerWidth;

    const y = 60 + Math.random() * window.innerHeight * 0.45;

    const color = fireworkColors[
        Math.floor(Math.random() * fireworkColors.length)
    ];

    const count = 65 + Math.floor(Math.random() * 25);

    for (let i = 0; i < count; i++) {
        const angle = Math.PI * 2 * i / count;

        const speed = 1.5 + Math.random() * 5;

        particles.push({
            x,
            y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            gravity: 0.04,
            friction: 0.985,

            life: 75 + Math.random() * 25,
            maxLife: 100,

            color,

            size: 1.5 + Math.random() * 2.5
        });
    }
}

// FIREWORK ANIMATION

function animateFireworks() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    for (let i = particles.length - 1; i >= 0; i--) {

        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        p.vx *= p.friction;
        p.vy *= p.friction;

        p.vy += p.gravity;

        p.life--;

        const opacity = Math.max(0, p.life / p.maxLife);

        // GLOWING PARTICLE

        ctx.globalAlpha = opacity;
        ctx.fillStyle = p.color;

        ctx.shadowBlur = 30;
        ctx.shadowColor = p.color;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        // LIGHT TRAIL

        ctx.globalAlpha = opacity * 0.5;

        ctx.beginPath();

        ctx.moveTo(p.x, p.y);

        ctx.lineTo(
            p.x - p.vx * 2,
            p.y - p.vy * 2
        );

        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.5;

        ctx.stroke();

        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    // Continue only while fireworks are active
    if (fireworksRunning || particles.length > 0) {
        animationFrame = requestAnimationFrame(animateFireworks);
    } else {
        animationFrame = null;
    }
}

// START FIREWORKS

function startFireworks() {

    fireworksRunning = true;

    createFirework();

    clearInterval(fireworksInterval);

    if (animationFrame === null) {
        animationFrame = requestAnimationFrame(animateFireworks);
    }

    fireworksInterval = setInterval(() => {

        if (fireworksRunning) {
            createFirework();
        }

    }, 700);
}

// STOP FIREWORKS

function stopFireworks() {

    fireworksRunning = false;

    clearInterval(fireworksInterval);
    fireworksInterval = null;
}
