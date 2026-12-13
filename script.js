let count = 0;

const countDisplay = document.getElementById("count");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const resetBtn = document.getElementById("resetBtn");
const themeBtn = document.getElementById("themeBtn");

incrementBtn.addEventListener("click", function () {
    count++;
    countDisplay.textContent = count;
});

decrementBtn.addEventListener("click", function () {
    count--;
    countDisplay.textContent = count;
});

resetBtn.addEventListener("click", function () {
    count = 0;
    countDisplay.textContent = count;
});

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});