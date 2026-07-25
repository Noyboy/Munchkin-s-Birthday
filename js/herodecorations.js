const balloonContainer = document.getElementById("heroBalloons");

const balloonImages = [
    "assets/images/decorations/balloon-white.svg",
    "assets/images/decorations/balloon-pink.svg",
    "assets/images/decorations/balloon-heart.svg"
];

for(let i = 0; i < 20; i++){

    const balloon = document.createElement("img");

    balloon.src = balloonImages[Math.floor(Math.random() * balloonImages.length)];

    balloon.className = "heroBalloon";

    balloon.style.left = Math.random() * 100 + "%";

    balloon.style.width = (60 + Math.random() * 40) + "px";

    balloon.style.animationDuration = (10 + Math.random() * 8) + "s";

    balloon.style.animationDelay = Math.random() * 10 + "s";

    balloonContainer.appendChild(balloon);

}