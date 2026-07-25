document.addEventListener("DOMContentLoaded",()=>{

const popup=document.getElementById("memoryPopup");
const popupImg=document.getElementById("popupImage");
const popupTitle=document.getElementById("popupTitle");
const popupText=document.getElementById("popupText");
const close=document.getElementById("closePopup");

const cards=document.querySelectorAll(".photo-card");

const memories=[

{
title:"Our First Memory ❤️",

text:"Write your first heartfelt message here.",

img:"assets/images/photo1.jpg"
},

{
title:"Your Beautiful Smile 🌸",

text:"Write your second heartfelt message here.",

img:"assets/images/photo2.jpg"
},

{
title:"Forever Grateful ✨",

text:"Write your third heartfelt message here.",

img:"assets/images/photo3.jpg"
}

];

cards.forEach((card,index)=>{

card.addEventListener("click",()=>{

popup.classList.add("show");

popupImg.src=memories[index].img;

popupTitle.textContent=memories[index].title;

popupText.textContent=memories[index].text;

});

});

close.addEventListener("click",()=>{

popup.classList.remove("show");

});

popup.addEventListener("click",(e)=>{

if(e.target===popup){

popup.classList.remove("show");

}

});

});