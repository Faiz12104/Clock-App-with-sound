const tickSound = new Audio('tick.mp3');
setInterval(() => {

    let element = document.querySelector(".clock");
    let time = new Date();
    let option = {
        hour:'2-digit',
        minute:'2-digit',
        second:'2-digit'
    }
    element.textContent= time.toLocaleTimeString('en-US',option);

    tickSound.currentTime = 0;
    tickSound.play();
    
}, 1000);