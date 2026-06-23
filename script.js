let startBtn = document.getElementById('start');
let pauseBtn = document.getElementById('pause');
let resetBtn = document.getElementById('reset');

let hour = 0;
let minute = 0;
let second = 0;
let timer = null;

function stopWatch() {

    second++;
    if (second === 60) {
        minute++;
        second = 0;
    }

    if (minute === 60) {
        hour++;
        minute = 0;
    }
    updateDisplay();
}

startBtn.addEventListener('click', function () {
    if (!timer) {
        timer = setInterval(stopWatch, 1000);
    }
});

pauseBtn.addEventListener('click', function () {
    clearInterval(timer);
    timer = null;
});

resetBtn.addEventListener('click', function () {
    clearInterval(timer);
    timer = null;
    hour = 0;
    minute = 0;
    second = 0;
    updateDisplay();
});

function updateDisplay() {
    let hrString = hour < 10 ? "0" + hour : hour;
    let minString = minute < 10 ? "0" + minute : minute;
    let secString = second < 10 ? "0" + second : second;

    document.getElementById('hr').innerHTML = hrString;
    document.getElementById('min').innerHTML = minString;
    document.getElementById('sec').innerHTML = secString;
}





