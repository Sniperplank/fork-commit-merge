// JavaScript - Medium

// Create functionality for a countdown timer that counts down from 10 seconds to zero using JavaScript

let timerEl = document.getElementById("timer")
let timer = 9

interval = setInterval(() => {
    if (timer == 0) {
        clearInterval(interval)
    }
    timerEl.textContent = `00:0${timer}`
    timer--
}, 1000)