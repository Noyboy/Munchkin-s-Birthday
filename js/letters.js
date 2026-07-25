/* ==========================================
   LETTER SYSTEM
========================================== */

const popup = document.getElementById("letterPopup");
const title = document.getElementById("letterTitle");
const typed = document.getElementById("typedLetter");
const closeBtn = document.getElementById("closeLetter");

let typingInterval = null;

/* ==========================================
   LETTERS
========================================== */

const letters = [

`To my favourite miss goldfish,

Honestly, if someone had told me when we first met that you would eventually become one of the most important people in my life, I would have laughed in their face. Because let’s be honest, we genuinely hated each other in the beginning. Like, “please stay away from me” levels of hatred. And somehow, against all logic and common sense, we went from disliking each other to sharing our deepest, most vulnerable parts with each other. Matlab life bhi kya plot twist hai.

Somewhere along the way, you stopped being just my best friend and lowkey became family. The kind of family I didn't ask for but somehow got attached to anyway. We've seen each other at our absolute worst, shared things we probably wouldn't tell most people, and still somehow decided, “haan, isko tolerate kar lenge.” And honestly, that's love.
You are genuinely one of the most special people in my life, even though you are also a complete miss goldfish with absolutely terrible choices in men. Like, seriously, kabhi kabhi tumhare decisions dekh kar lagta hai ki tumhara brain vacation pe hai. But honestly, if you're happy, toh main bhi khush hoon. Even if I don't understand the choice. Even if I strongly question the choice. Even if I have a 47-point presentation explaining why the choice is questionable. Tum khush ho, bas wahi matter karta hai.

And no matter what happens, I want you to know that I will always be there for you. You can always call me — especially when life feels like our NEET result. You know, completely unexpected, emotionally damaging, and making you question every decision that brought you there.
But jokes apart, I hope you always know that you never have to go through anything alone.I love you, idiot. Please stay the same — except maybe improve your taste in men. Thoda sa. Bas thoda sa. 🤍 
Bhen chod agar abhi tak samjha nhi aaya kaun¿ toh itne thappad marungi
~Hansika👽`,

`Hiieee my precious pearl,

Happyyyyyyy Birthdayyyyyy to MY Princesss, gimme a smile please because it makes me very happy to know you're happy <3 and i hope you'll like what i could arrange for you, i did it from my heart <3


First of alll happiest birthday to my most precious human on earth, i hope you'll feel just as happy reading this as i am feeling writting, I hope i won't take much of your time (I will <3 but i hope it'll be worth it till the last word) enjoy <3


Before i met you i was really, you could say unhappy, my day started from heading to college and it ended with me returning, it was bland.
And then you came into my life, with a smile and so much happiness to share with me and suddenly everything changed.
I would smile whenever i saw your notification, whenever i was sad you cheered me up, whenever anything went wrong i would share it with you and instantly it seemed so much better. I would check my phone first thing in the morning and last thing before sleeping just so i wouldn't miss my fav person's texts :)
You are genuinely the best thing that ever happened to me, i am glad i found you <3


Sadbhawna, you're the best person i ever met with a pure heart, you are my best friend and the bestestestest friend in the world. Ever since i met you you kept me so happy, there was always something i could look forward to at the end of the day and sleep with a smile on my face, you were that smile on my face :D
I loved how much you cared about me genuinely it warms my heart, you are genuinely the best and i couldn't be happier. I am so proud of you and i will forever be <3
I want you to know you're loved and cherished <3 and always will be, as long as i am here :)


It's so cute how close we got in such a small amount of time, from not knowing eachothers to knowing eachother too well in an instant, checking up on eachother, asking about how the day went and trying our best to make the other's day better, there's a level of comfort in all of that which makes me smile just thinking about it.
Comforting eachother when things were bad, giving eachother the shoulder to lean on, i always recognized all of it, i never let your efforts go unnoticed, i would never, i loved everything about us, all of it.
You'll always be the sadbhawna who kept me sane all the time and i will always be the divyansh who comforted you


I am so so so glad you exist, you are like a missing piece of me, you always made me feel complete, always made me sleep with a smile and something to look forward to the moment i wake up
I am so proud of you, i am proud of your character and i am proud of you as a friend, as a daughter, as someone who never thinks about harming others, i love all of that about you <3
I don't know what or how much my words mean to you, but if i am right then they mean the most so,
You are a pure soul with a good heart, you always kept me so happy and always cared about me, you are the kindest person i know, you are extraordinary coming from terrible experiences like that and still being yourself, you have my shoulder to lean on and my hand to hold on forever, i'll never take it back :D
Anybody who tells you  otherwise, they can talk to me 


You are a gift from god for me, the way you came in my life and everything just seemed like it'll be fine, i cherish you a lot, you'll always be a gift to me <3
You genuinely make me happy, i love to text you everything about my day, everything i think, everything i do, i love everything about us and you make me so so happy and i'll never stop saying this, you genuinely make me happy <3
It warms my heart just thinking about how good of a person you are :D
I admire you a lot and you are my role model, never change and always stay like this because this is the sadbhawna close to my heart <3
Your pure heart inspires me, going through so much stuff in your life and still treating everyone like they're worth it literally defines you, treating me like i'm worth it put a smile on my face everyday, i am thankful for that, you're amazing <3
I look upto you my precious pearl, there will never be another one just like you, you're the best of your kind, you're amazing <3


I have only known you for months but it's like i have been with you for a lifetime, i love this feeling
These months may have been long, but they'll never be enough, never. 


Happy birthday Sadbhawna, you are the most loved and cherished person in my life, you are the smile to my face, the joy to my day and the beat to my heart, you will always be loved as long as i am here, you are my precious pearl, never forget that
I am so sorry i couldn't get you anything, my gift to you is a promise, seeing how much we cherish eachother, i will do my best to make sure we never lose eachother, so that i can watch you blow out the candles on your next birthday <3


You never have to get me anything in return, you already did enough 
You gave me everything <3
If i had an eternity to live, i would choose you to spend it with, i am glad you exist my precious pearl.


- Dr Div (beaver ofc)`,

`Helloooo,

Happy birthday sadbhawna 
You've changed in the 3 or however many years I've known you with your voice changing everyday idk tf you doing
Ab neet vgera hogya bas Beth ja no need to kys 😀
Baki haven't done gmeet in a while krenge ig probably dekhte hai baaki chalo take care of yourself don't die  happy birthday once again byeeee

-Jassi`,

`Gawar gadhi besharam saali dostdrohi kya hi likhu tere baare mein,

Bta ni skti main kitni khush hu ki tujse finally chutkaara
milega. Maa kasam bc itna thak gyi hu na tere sath rehke. Bas
ek baar tu clg chali jaaye phir mera haath gya block pe and
bas Tata bye bye khtm. Bolti hi rehti h bhai bolti hi rehti.
Insaan h ki radio. Chup hi na hoke de. Ek hote h gaadi ke radio
mazedaar se aur ek tu na hi frequency bdl skte na hi off kr
skte. Pure time chipki rahegi. Chipkali kahi ki. Tujhe na kisi
din uthake Dustbin mein bnd kr deti par mujhe bhi juvenile
jaane ka Shok ni tha. Frr bhai kya sukoon ka time hoga voh.
Jab teri bak bak ni hogi. Sochte hue hi orgasm aa jaaye.

S  U  K  O  O  N

Par ab fr bhai ig this is it. This is it for us. This is where we
split our paths. Bkc Robert frost ki Tarah beech sadak pe
khade hue h frr😂.Par hn no mazak time. I dont know what
the future holds for us. Hold krta bhi h kutch ya nhi. Par smth
we can do is not ignore each other. To not hesitate ek doosre
ko call krne ke liye. To not think ki saamne wala busy hoga
and I will waste their time kyuki chutiya agr saamne wala
busy hoga toh the prsn is sensible enough to not accept the
call. Kyuki sadbhawna Sach mein if we made distance with
emotions toh long distance ki vajah se distant hi ho jayenge.
And ik none of us wants to lose the other one. Both of us will
make new frns but what ik is ki they won't be you. They won't
even be close to you. And most of all I won't be me with
them. The way I am with you guys.... it's only with you guys.
Acche se gandmaasti krio.


Just cause school ended doesn't mean we end too right?
Cause we never held it as a base for keeping us together. We
never needed school to define what we are. So we will still be
the same. We will still be the same people but in different
places ofc. We always be each other's beeros


And I swear to God don't you fucking dare to drop a text or
call me Cause if you did maine delhi vapas aake katal krna h
tera. Door hi rhio mujhse. Jo upar tha voh bas formality hi thi.
I sachi mein hate you sm ki main ek Taj Mahal hatred ka bnva
skti hu tere liye. Khush mat ho. Hatred wala taj Mahal h.
Mamtaj Mahal ki aulaad ni h tu.


All the best beero. I will always always always always loveee
you but I will hate you more. Jb tk I am here don't you ever
feel you don't have anyone to lean on. Aur especially murder
mein help chahiye ho toh main toh hu hi uske liye. Always
ready:^


I love you. I love us. And obv I love me.
Kisike behkave mein aake anaam shnaam mat krne lag jaio.
You have a damn good personality and I love it. Don't you let
anyone tell you otherwise. Par in case koi bolta toh gaali
bakna toh seekha hi rkha h maine tujhe😋😋.5 6 gaaliyan
phek ke maario uske Ind pe vrna fikr not, tera bhai h na :>


Hate you loadsss
Par no one else is allowed to likewise
Do miss meeeee


Aur hn
HEPPPY JANAM DAY ofc🖕🖕
~~ Idt you need my name`,

`HAPPY BIRTHDAY SADBHAWNAAA!!🥳💖,

It's so crazyyy to think we've known each other since kindergarten, and then ended up sharing classes again in 11th and 12th. Even though we weren't always super close, it's been nice growing up alongside you and watching you become the amazing and wonderful person that you are today🫂🥹💗✨ Wishing you a year filled with happiness, good health, success, and lots of unforgettable memories 😋✨May all your dreams come true and may this new year of your life bring you nothing but the best 🌻🌸 Have an amazingg birthday and enjoy your special day! 🎂🎉
Love you foreverrr!! 💗💗💗

~Anushree :)`,

`Yo bestie !,

It's me ! I know it's quite weird for me to write a letter to you because you, yes you bbg, can't be expressed in words. I still remember how I randomly started I topic and how I increased our talks, I cling to you in hopes that you will atleast be an accomplice to me in school, since I was a loner and was usually bullied in childhood, but I was totally unaware that you would bring this much light in my life that I would start searching an alternative like you , because you never left my mind from the day you became my bestie, and yes, j finally had the honour to call you and Drishti as my bestie ! I was so overjoyed that I finally made friends. Drishti also played a major role in my life to never give up and your sweet yet soft voice always telling me to strictly focus on studies.

I still miss that, like the sweet taste of nectar, but the problem is that we are drifting apart, I wish to always be by your side and never leave you, and don't worry I also love you a lot, you are my first bestie ! The sweetest girl I have ever met in life, I never wish to lose so pls! Pls! Never ever think you are alone because if not physically then mentally I m always with you. Till this day, I always wish that one day.....one day I will surely meet you by coincidence, you must be thinking I m going crazy but it's true, I m trying to found a 'you' in every girl, but still no one compares to you, no one hugs me this lovingly the way you do, I love you so much cutie pie and many many returns of the day my sweet sweet lovely bestie 


~ from your beloved Fishi`,

`Finally, its my turn now😋😋,

Its really hard to imagine that it has been 10 months since we have known each other, the time  flies by so fast huh.. but that has always been the case with you. The time flies by so quickly when I am with you and always leaves me wanting for more. "I wanna talk more" that's a constant thought of mine when the call ends or the conversation ends on texts. Who knew that the random girl I met on a completely random day in a game would leave such a big impact on me? I still clearly remember how you were explaining chromosomes to me and me thinking "She is so fun to talk to, I wish we could talk more from now on" and guess what my wish came true. These past 10 months with you have been the best 10 months of my life and its all because you were there, always cheering me on, making sure if I am taking care of myself, making sure if I am not overthinking things and if I am happy or not even though you had your own things to take care of and for this I will always be very very grateful to you. I know these past few months have been really tough and exhausting for you, both mentally and physically but I am so extremely proud of you for surviving through all of that despite things not looking great at times and despite everything that has happened, you are so strong, so caring that it makes me feel blessed to have someone like you as my friend. 

You are also the very first person I like and I couldn't have picked a better person to be the first girl I ever love. Whenever you get angry at me for not taking care of myself, I just cant help but smile cause it just makes me realise how much you care for me. Wanna know what was my first thought whenever we talked? it was to make you smile and laugh cause I loved your laugh so so much and whenever you laughed it just made me fall for you even more. Ohh and your singing? I love it so so much. I wish i could listen to you sing forever. I also love it when you tell me about yourself more and when you vent to me about things cause it makes me feel like I'm privileged enough to get to know you better and know every side of you. Sometimes you ask me whether I still like you after knowing everything about you and my answer to that question has always been the same - It makes me love you even more, I mean how could i not? Whenever you tell me about yourself whether it be a small thing or something serious, it just increases my love for you.

And wanna know the best part about all these past 10 months with you is?? We haven't had any fights or even arguments between us and that I guess just shows how well we compliment each other. I know how annoying or childish i can be from time but despite all of that you never stop caring and worrying for me and for that i will always be grateful to you. You are always so caring, so kind and so fun to talk to that it makes me feel like I have to do something to make up for all the things you have done for me. So please whenever life feels too unfair or you feel tired or you feel like you have nowhere to go to, always remember I will always be here for you, cheering you on, supporting you, be on your side and be your comfort in any situation. So always feel free to rely on me okii, Munchkin?

And lastly...

A very happy birthday to the prettiest, kindest, loveliest, cutest and bravest girl in the whole wide world. I hope you get everything you have ever wanted and much much more and you keep smiling forever and beyond even if I am not there to see it myself. I love you so so much, My sweet little Munchkin and I hope you have the best birthday ever.

- Rishu❤️`
];

/* ==========================================
   OPEN LETTER
========================================== */

document.addEventListener("gift:opened",(e)=>{

    popup.classList.add("show");

    title.textContent = `Letter ${e.detail}`;

    typed.textContent="";

    clearInterval(typingInterval);

    const text=letters[e.detail-1];

    let i=0;

    typingInterval=setInterval(()=>{

        typed.textContent+=text[i];

        typed.parentElement.scrollTop = typed.parentElement.scrollHeight;

        i++;

        if(i>=text.length){

            clearInterval(typingInterval);

            typingInterval=null;

        }

    },25);

});

/* ==========================================
   CLOSE LETTER
========================================== */

function closeLetter(){

    clearInterval(typingInterval);

    popup.classList.remove("show");

}

closeBtn.addEventListener("click",closeLetter);

popup.addEventListener("click",(e)=>{

    if(e.target===popup){

        closeLetter();

    }

});
