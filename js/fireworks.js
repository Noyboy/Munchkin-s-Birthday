const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

const sky = document.getElementById("nightSky");
const greeting = document.getElementById("finalGreeting");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});

class Particle {

    constructor(x, y) {

        this.x = x;
        this.y = y;

        this.dx = (Math.random() - 0.5) * 10;
        this.dy = (Math.random() - 0.5) * 10;

        this.life = 100;

        this.color = `hsl(${Math.random() * 360},100%,65%)`;

    }

    update() {

        this.x += this.dx;
        this.y += this.dy;

        this.dy += 0.04;

        this.life--;

    }

    draw() {

        ctx.globalAlpha = this.life / 100;

        ctx.beginPath();

        ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);

        ctx.fillStyle = this.color;

        ctx.fill();

        ctx.globalAlpha = 1;

    }

}

const particles = [];

function launchFirework() {

    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.55 + 50;

    for (let i = 0; i < 100; i++) {

        particles.push(new Particle(x, y));

    }

}

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {

        particles[i].update();
        particles[i].draw();

        if (particles[i].life <= 0) {

            particles.splice(i, 1);

        }

    }

    requestAnimationFrame(animate);

}

animate();

document.addEventListener("birthday:finale", () => {

    sky.classList.add("show");

    canvas.classList.add("show");

    greeting.classList.add("show");

    let count = 0;

    const launcher = setInterval(() => {

        launchFirework();

        count++;

        if (count >= 45) {

            clearInterval(launcher);

        }

    }, 400);

});