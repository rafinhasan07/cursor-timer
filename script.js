const WORK_DURATION_SECONDS = 25 * 60; // 25 minutes
const CIRCUMFERENCE = 2 * Math.PI * 90; // SVG circle r="90"

const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const timerRing = document.querySelector(".timer-ring");
const progressCircle = document.querySelector(".timer-ring-progress");

let totalSeconds = WORK_DURATION_SECONDS;
let intervalId = null;
let isRunning = false;

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return {
    minutes: String(mins).padStart(2, "0"),
    seconds: String(secs).padStart(2, "0"),
  };
}

function updateDisplay() {
  const { minutes, seconds } = formatTime(totalSeconds);
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;

  const remainingRatio = totalSeconds / WORK_DURATION_SECONDS;
  const offset = CIRCUMFERENCE * (1 - remainingRatio);
  progressCircle.style.strokeDashoffset = offset;
}

function tick() {
  if (totalSeconds <= 0) {
    stopTimer();
    return;
  }
  totalSeconds--;
  updateDisplay();
}

function startTimer() {
  if (isRunning) {
    clearInterval(intervalId);
    isRunning = false;
    startBtn.textContent = "Start";
    timerRing.classList.remove("running");
    timerRing.classList.add("paused");
    return;
  }

  isRunning = true;
  startBtn.textContent = "Pause";
  timerRing.classList.add("running");
  timerRing.classList.remove("paused");

  intervalId = setInterval(tick, 1000);
}

function stopTimer() {
  clearInterval(intervalId);
  intervalId = null;
  isRunning = false;
  startBtn.textContent = "Start";
  timerRing.classList.remove("running");
  timerRing.classList.add("paused");
}

function resetTimer() {
  stopTimer();
  totalSeconds = WORK_DURATION_SECONDS;
  updateDisplay();
}

startBtn.addEventListener("click", startTimer);
resetBtn.addEventListener("click", resetTimer);

updateDisplay();
