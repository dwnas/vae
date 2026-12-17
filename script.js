const TITLE = "～ｖａｅ、マユ.ᐟ";
const TITLES_REFOCUSED = ["hai welcome back ><", "omg ur back!"];
const TITLES_UNFOCUSED = ["(,,•᷄﹏‎•᷅,,)", "૮ ◞ ﻌ ◟ ა", "૮ ⸝⸝o̴̶̷᷄ ·̭ o̴̶̷̥᷅⸝⸝  ྀིა"];
const HEADERS = [
    "best viewed with your eyes",
    "explode",
    "you're my <span class='blurple'>favourite!</span>",
    "h",
    "<span class='red'>SWARM THIS BITCH</span>",
    "<span class='yellow'>also try minecraft!</span>"
]

const header_element = document.getElementById("header-box")


function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function title() {
    document.addEventListener("visibilitychange", function() {
        if (document.hidden) {
            document.title = TITLES_UNFOCUSED[Math.floor(Math.random()*TITLES_UNFOCUSED.length)]
        } else {
            document.title = TITLES_REFOCUSED[Math.floor(Math.random()*TITLES_REFOCUSED.length)]
            setTimeout(() => {
               if (!document.hidden) {document.title=TITLE}
            }, 1500); 
        }
    })
}

function header_loop() {
    header_element.innerHTML=HEADERS[Math.floor(Math.random()*HEADERS.length)]
    header_element.classList.add("show")
    setTimeout(() => {
       header_element.classList.remove("show")
       header_element.addEventListener("transitionend", () => {
        setTimeout(() => {
            header_loop();
        }, 2000);
       }, {once: true});
    }, 7000);
}


header_loop()
title()