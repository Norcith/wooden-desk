const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");
const scaler = document.querySelector(".scaler");
const desk = document.querySelector(".desk");


const maxX = desk.clientWidth - glass.offsetWidth;
const maxY = desk.clientHeight - glass.offsetHeight;


function fit() {
    const needW = 1100; 
    const needH = 900;  

    const s = Math.min(1, window.innerWidth / needW, window.innerHeight / needH);
    scaler.style.transform = "scale(" + s + ")";
}
fit();
window.onresize = fit;

let x = 0;
let y = 0;

document.onkeydown = function (event) {
    if (!event.key.includes("Arrow")) return;

    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    if (x < 0) x = 0;
    if (x > maxX) x = maxX;
    if (y < 0) y = 0;
    if (y > maxY) y = maxY;

    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    stage.className = "stage";

    for (const candy of candies) {
        if (x === candy.offsetLeft && y === candy.offsetTop) {
            candy.classList.add("big");
            stage.classList.add("open-" + candy.id);
        } else {
            candy.classList.remove("big");
        }
    }
};
