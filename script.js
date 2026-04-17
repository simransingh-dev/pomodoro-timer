let time = 1500;
let totalTime = 1500;
let timer;
let isRunning = false;

let sessions = localStorage.getItem("sessions") || 0;
document.getElementById("sessions").innerText = sessions;

const progress = document.getElementById("progress");
const alarm = document.getElementById("alarm");

function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  document.getElementById("timer").innerText = minutes + ":" + seconds;

  let percent = time / totalTime;
  progress.style.strokeDashoffset = 628 * (1 - percent);
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;

  timer = setInterval(() => {
    if (time > 0) {
      time--;
      updateDisplay();
    } else {
      clearInterval(timer);
      isRunning = false;

      // 🔊 play sound
      alarm.currentTime = 0;
      alarm.loop = true;
      alarm.play();

      if (totalTime === 1500) {
        sessions++;
        localStorage.setItem("sessions", sessions);
        document.getElementById("sessions").innerText = sessions;
      }

      document.getElementById("timer").innerText = "Done!";
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;

  alarm.pause();
  alarm.currentTime = 0;
}

function resetTimer() {
  clearInterval(timer);
  time = totalTime;
  isRunning = false;
  updateDisplay();

  alarm.pause();
  alarm.currentTime = 0;
}

function setFocus() {
  totalTime = 1500;
  time = 1500;
  resetTimer();
}

function setBreak() {
  totalTime = 300;
  time = 300;
  resetTimer();
}

function toggleTheme() {
  document.body.classList.toggle("light");

  let btn = document.querySelector(".toggle");
  btn.innerText = document.body.classList.contains("light") ? "☀️" : "🌙";
}

updateDisplay();