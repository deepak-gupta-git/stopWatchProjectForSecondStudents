let seconds = 0;
let minutes = 0;
let hours = 0;
let interval = null;

function updateDisplay(){
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    document.getElementById("display").innerText = `${h} : ${m} : ${s}`
}

function startTimer(){
    if(interval) return;
    interval = setInterval(() => {
        seconds ++;
        
        if(seconds === 60) {seconds = 0; minutes++};
        if(minutes === 60) {minutes = 0; hours++}
        updateDisplay();
    },1000)
}

function stopTimer(){
    clearInterval(interval);
    interval = null;
}


function reset(){
    stopTimer()
    seconds = 0;
    minutes = 0;
    hours = 0;
    updateDisplay();
}