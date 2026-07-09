let time = document.getElementById("time");

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let seconds = 0;
let minutes = 0;
let hours = 0;
let timer;

startBtn.addEventListener("click", function () {
  timer = setInterval(function () {
    seconds++
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }

    time.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
  }, 1000);
});
stopBtn.addEventListener("click", function () {
    clearInterval(timer);
    timer = null;
});
resetBtn.addEventListener("click", function () {
    clearInterval(timer);
    timer = null;

    hours = 0;
    minutes = 0;
    seconds = 0;

    time.innerText = "00:00:00";
});