/* ==========================================================
   DOM ELEMENTS
========================================================== */

const introOverlay = document.getElementById("introOverlay");

const giftBox = document.getElementById("giftBox");
const giftBase = document.getElementById("giftBase");
const giftLid = document.getElementById("giftLid");
const giftGlow = document.getElementById("giftGlow");

const magicLight = document.getElementById("magicLight");

const countdownContainer = document.getElementById("countdownContainer");
const countdownMessage = document.getElementById("countdownMessage");
const countdown = document.getElementById("countdown");

/* ==========================================================
   START INTRO
========================================================== */

function startIntro() {

    document.getElementById("heroSection").classList.add("hidden");
    
    // Show overlay
    introOverlay.classList.add("active");

    // Stop old animations
    gsap.killTweensOf("*");

    // Reset countdown
    countdown.textContent = "";
    countdown.style.opacity = 0;

    // Reset gift
    gsap.set(giftBox, {

        y: -700,
        scale: 0.75,
        rotation: -8

    });

    gsap.set(giftBase, {

        scaleX: 1,
        scaleY: 1

    });

    gsap.set(giftLid, {

        rotateX: 0

    });

    // Reset glow

    gsap.set(giftGlow, {

        opacity: 1,
        scale: 1

    });

    // Reset magic light

    gsap.set(magicLight, {

        opacity: 0,
        scale: 1

    });

    // Reset interior

    gsap.set(".lightCore", {

        opacity: 0,
        scale: 1

    });

    gsap.set(".lightRay", {

        opacity: 0,
        scaleY: 0

    });

    // Reset countdown UI

    gsap.set(countdownContainer, {

        opacity: 1

    });

    gsap.set(countdownMessage, {

        opacity: 0

    });

    playIntro();

}

/* ==========================================================
   PLAY INTRO
========================================================== */

function playIntro() {

    const tl = gsap.timeline();

    // Gift falls

    tl.to(giftBox, {

        y: 40,

        scale: 1,

        rotation: 0,

        duration: 1.15,

        ease: "power3.in"

    });

    // Bounce

    tl.to(giftBox, {

        y: -20,

        duration: 0.25,

        ease: "power2.out"

    });

    tl.to(giftBox, {

        y: 10,

        duration: 0.16,

        ease: "power2.in"

    });

    tl.to(giftBox, {

        y: -6,

        duration: 0.16,

        ease: "power2.out"

    });

    tl.to(giftBox, {

        y: 0,

        duration: 0.18,

        ease: "power2.inOut"

    });

    // Begin floating

    tl.call(startFloating);

    // Show message

    tl.to(countdownMessage, {

        opacity: 1,

        duration: 0.8

    });

    tl.to({}, {

        duration: 1.4

    });

    tl.to(countdownMessage, {

        opacity: 0,

        duration: 0.5

    });

    // Countdown starts

    tl.call(playCountdown);

}

/* ==========================================================
   FLOATING
========================================================== */

function startFloating() {

    gsap.to(giftBox, {

        y: -12,

        duration: 2.8,

        repeat: -1,

        yoyo: true,

        ease: "sine.inOut"

    });

    gsap.to(giftBox, {

        rotation: 2,

        duration: 2.2,

        repeat: -1,

        yoyo: true,

        ease: "sine.inOut"

    });

    gsap.to(giftGlow, {

        scale: 1.25,

        opacity: .8,

        duration: 1.8,

        repeat: -1,

        yoyo: true,

        ease: "sine.inOut"

    });

    gsap.to("#countdownRing", {

        rotation: 360,

        duration: 10,

        repeat: -1,

        ease: "none"

    });

}

/* ==========================================================
   COUNTDOWN
========================================================== */

function playCountdown() {

    const numbers = [3, 2, 1];

    const tl = gsap.timeline();

    numbers.forEach((number) => {

        tl.call(() => {

            countdown.textContent = number;

        });

        tl.fromTo(

            countdown,

            {
                scale: 0.3,
                opacity: 0
            },

            {
                scale: 1,
                opacity: 1,
                duration: 0.35,
                ease: "back.out(2)"
            }

        );

        tl.to(

            countdown,

            {
                scale: 1.3,
                opacity: 0,
                duration: 0.35
            }

        );

    });

    tl.call(openGift);

}

/* ==========================================================
   OPEN GIFT
========================================================== */

function openGift() {

    const tl = gsap.timeline();

    // Hide countdown
    tl.to(countdownContainer, {

        opacity: 0,

        duration: 0.35

    });

    // Brighten glow
    tl.to(giftGlow, {

        scale: 1.5,

        opacity: 1,

        duration: 0.35

    });

    // Lid opens
    tl.to(giftLid, {

        rotateX: -140,

        duration: 0.55,

        ease: "power2.out"

    });

    tl.to(giftLid, {

        rotateX: -128,

        duration: 0.18,

        ease: "power2.inOut"

    });

    tl.to(giftLid, {

        rotateX: -132,

        duration: 0.12,

        ease: "power2.out"

    });

    // Box reacts
    tl.to(giftBase, {

        scaleY: 0.96,
        scaleX: 1.02,

        duration: 0.12,

        repeat: 1,
        yoyo: true,

        ease: "power2.inOut"

    }, "<");

    // Interior glow
    tl.to(".lightCore", {

        opacity: 1,
        scale: 2,

        duration: 0.35

    }, "<");

    // Light rays
    tl.to(".lightRay", {

        opacity: 1,
        scaleY: 1.2,

        stagger: 0.05,

        duration: 0.35

    }, "<");

    // Light begins escaping
    tl.to(magicLight, {

        opacity: 0.8,
        scale: 2,

        duration: 0.45,

        ease: "power2.out"

    });

    tl.call(startMagic);

}

/* ==========================================================
   START MAGIC
========================================================== */

function startMagic() {

    const tl = gsap.timeline();

    tl.to(giftBox,{

    scale:1.08,

    duration:.12,

    repeat:3,

    yoyo:true

    });
    
    // Bright beam
    tl.to("#magicLight",{

        opacity:1,

        scale:3,

        duration:.5,

        ease:"power2.out"

    });

    // Core glows
    tl.to(".lightCore",{

        scale:3,

        opacity:1,

        duration:.4

    },"<");

    // Rays grow
    tl.to(".lightRay",{

        opacity:1,

        scaleY:2,

        stagger:.05,

        duration:.45

    },"<");

    // Launch particles
    tl.to(".particle",{

        opacity:1,

        scale:()=>gsap.utils.random(1.8,3.5),

        x:()=>gsap.utils.random(-250,250),

        y:()=>gsap.utils.random(-320,-120),

        rotation:()=>gsap.utils.random(-360,360),

        duration:()=>gsap.utils.random(1.3,2),

        stagger:.03,

        ease:"power3.out"

    },"<");

    // Fade particles
    tl.to(".particle",{

        opacity:0,

        duration:.8

    },"-=0.5");

    // White flash
    tl.to("#magicFlash",{

        opacity:1,

        duration:.08

    });

    tl.to("#magicFlash",{

        opacity:0,

        duration:.8

    });

    tl.to("#magicLight",{

    opacity:0,

    scale:5,

    duration:.6

    });

    tl.call(finishIntro);

}

/* ==========================================================
   FINISH INTRO
========================================================== */
function finishIntro() {

    gsap.to(introOverlay,{

        opacity:0,

        duration:.8,

        onComplete(){

            introOverlay.style.display="none";

            countdownContainer.style.display="none";

            document.getElementById("gallerySection").classList.remove("hidden");
            document.getElementById("giftSection").classList.remove("hidden");
            document.getElementById("finalSection").classList.remove("hidden");

            const music = document.getElementById("bgMusic");

            if(music){

                music.volume = 0;

                music.play().catch(err => console.log(err));

                gsap.to(music,{
                    volume:0.25,
                    duration:3
                });

            }

            document.getElementById("gallerySection").scrollIntoView({

                behavior:"smooth",

                block:"start"

            });

        }

    });

}