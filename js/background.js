/* ==========================================
   DREAMY BACKGROUND
========================================== */

const sparkleLayer = document.getElementById("sparkleLayer");
const balloonLayer = document.getElementById("balloonLayer");
const petalLayer = document.getElementById("petalLayer");

if (!sparkleLayer || !balloonLayer || !petalLayer) {

    console.warn("Background layers not found.");

} else {

    /* ==========================================
       SPARKLES
    ========================================== */

    for (let i = 0; i < 120; i++) {

        const sparkle = document.createElement("div");

        sparkle.className = "sparkle";

        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";

        sparkle.style.animationDelay =
            Math.random() * 3 + "s";

        sparkle.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        sparkleLayer.appendChild(sparkle);

    }

/* ==========================================
   BALLOONS
========================================== */

const balloonColors = [

    "#ffffff",

    "#ffd6e8",

    "#ffc2da"

];

for(let i = 0; i < 12; i++){

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.style.left = Math.random() * 100 + "%";

    balloon.style.width =
        (45 + Math.random() * 35) + "px";

    balloon.style.height =
        (60 + Math.random() * 35) + "px";

    balloon.style.background =
        balloonColors[Math.floor(Math.random() * balloonColors.length)];

    balloon.style.borderRadius = "50% 50% 45% 45%";

    balloon.style.opacity = ".55";

    balloon.style.animationDuration =
        (18 + Math.random() * 12) + "s";

    balloon.style.animationDelay =
        Math.random() * 10 + "s";

    balloon.style.boxShadow =
        "0 8px 20px rgba(255,180,210,.25)";

    balloonLayer.appendChild(balloon);

}

/* ==========================================
   PETALS
========================================== */

for(let i = 0; i < 35; i++){

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.style.left = Math.random() * 100 + "%";

    petal.style.animationDuration =
        (10 + Math.random() * 8) + "s";

    petal.style.animationDelay =
        Math.random() * 10 + "s";

    petal.style.opacity =
        0.4 + Math.random() * 0.5;

    petal.style.transform =
        `scale(${0.7 + Math.random() * 0.6})`;

    petalLayer.appendChild(petal);

}

}