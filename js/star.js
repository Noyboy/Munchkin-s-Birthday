document.addEventListener("DOMContentLoaded", () => {

    const starContainer = document.getElementById("secretStarContainer");
    const secretStar = document.getElementById("secretStar");
    const closeBtn = document.getElementById("closeLetter");

    const finalPopup = document.getElementById("finalLetterPopup");
    const finalPaper = document.getElementById("finalLetterPaper");
    const finalText = document.getElementById("finalTypedText");
    const celebrateFinalBtn = document.getElementById("celebrateFinalBtn");

    let lettersRead = 0;
    let typingInterval = null;

    // Show star after all 4 letters are closed
    closeBtn.addEventListener("click", () => {

        lettersRead++;

        if (lettersRead >= 7) {

            starContainer.classList.add("show");

            starContainer.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

    // Final letter text
    const finalLetter = `Hello Munchkin,

I know you must have opened all the little gifts by now but I just wanted to leave you a final message with this letter.

I thought of making a website like this since February. I saw someone make a website for their friend and i thought of making one for you too when your birthday comes in July. It was something I was planning for a long time now. And the reason was simple- I wanted you to be the happiest person on your birthday and wanted you to know just how much special you are to me and how much you mean to me. I know that just a small gift like this wont make you the happiest person in the world but I just hope this little project of mine brought a smile on your face even for a little while. Sometimes you say things like "I dont deserve to be happy" but in my eyes you deserve everything, in my eyes you deserve the world. So, please dont say things like you dont deserve to be happy. I hope you will be the happiest not just on your birthday but forever.

Thank you for always being there for me when i needed you. I wish I could have done something more for you, something even more special and beautiful but I couldn't and for that I am really sorry but I hope that you liked this small gift from me. Every section, every animation, and every gift was made with love, just for you.

    Once again....

Happy birthday, Sadbhawna


      I hope you continue smiling forever and get everything you have ever wanted and more. (Did you see what i did there? I got to write two letters for you whereas everybody else got to write just one EHEEHEHEHEHE. Perks of being the creator😋😋.)

— Rishu ❤️`;


    // Open final letter
    secretStar.addEventListener("click", () => {

        finalPopup.classList.add("show");

        finalText.textContent = "";

        clearInterval(typingInterval);

        let i = 0;

        typingInterval = setInterval(() => {

    finalText.textContent += finalLetter[i];

    // Auto-scroll while typing
    finalPaper.scrollTop = finalPaper.scrollHeight;

    i++;

    if (i >= finalLetter.length) {

        clearInterval(typingInterval);

    }

}, 25);

    });

    // Celebrate button
    celebrateFinalBtn.addEventListener("click", () => {

        clearInterval(typingInterval);

        finalPopup.classList.remove("show");

        document.dispatchEvent(
            new CustomEvent("birthday:finale")
        );

    });

});