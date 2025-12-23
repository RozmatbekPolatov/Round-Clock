const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");

function runClock(){
  const now = new Date();
  const s = now.getSeconds();
  const m = now.getMinutes();
  const h = now.getHours();

  second.style.transform =
    `translateX(-50%) rotate(${s*6}deg)`;

  minute.style.transform =
    `translateX(-50%) rotate(${m*6 + s*0.1}deg)`;

  hour.style.transform =
    `translateX(-50%) rotate(${(h%12)*30 + m*0.5}deg)`;
}

setInterval(runClock,1000);
runClock();