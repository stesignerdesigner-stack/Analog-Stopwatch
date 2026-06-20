var timer = document.getElementById("timer");
var startbtn = document.getElementById("start");

var hour = document.getElementById("hour");
var minute = document.getElementById("minute");
var secondHand = document.getElementById("secondHand");

var totalSecond = 0;
var interval = null;

function start() {
  if (interval != null) return;

  startbtn.style.display = "none";

  interval = setInterval(function () {
    totalSecond++;

    updateDisplay();
    updateClock();
  }, 1000);
}

function stopfunc() {
  clearInterval(interval);
  interval = null;
  startbtn.style.display = "inline-block";
}

function reset() {
  clearInterval(interval);
  interval = null;

  startbtn.style.display = "inline-block";

  totalSecond = 0;

  updateDisplay();
  updateClock();
}

function updateDisplay() {
  var h = String(Math.floor(totalSecond / 3600)).padStart(2, "0");

  var m = String(Math.floor((totalSecond % 3600) / 60)).padStart(2, "0");

  var s = String(totalSecond % 60).padStart(2, "0");

  timer.innerText = h + ":" + m + ":" + s;
}

function updateClock() {
  var h = (totalSecond / 3600) % 12;
  var m = (totalSecond / 60) % 60;
  var s = totalSecond % 60;

  hour.style.transform = "rotate(" + (h * 30 + m * 0.5) + "deg)";
  minute.style.transform = "rotate(" + (m * 6 + s * 0.1) + "deg)";
  secondHand.style.transform = "rotate(" + s * 6 + "deg)";
}

updateClock();
