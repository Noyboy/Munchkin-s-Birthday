let currentGift = 1;

const gifts = document.querySelectorAll(".giftBox");

gifts.forEach(gift=>{

    gift.addEventListener("click",()=>{

        const number = Number(gift.dataset.gift);

        if(number!==currentGift) return;

        gift.classList.add("open");

        document.dispatchEvent(
            new CustomEvent("gift:opened",{
                detail:number
            })
        );

        if(currentGift<7){

            currentGift++;

            document.querySelector(
                `[data-gift="${currentGift}"]`
            ).classList.remove("locked");

            document.querySelector(
                `[data-gift="${currentGift}"]`
            ).classList.add("unlocked");

        }

    });

});