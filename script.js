function updateClock(){

    const now = new Date();

    let hours = String(now.getHours()).padStart(2,"0");
    let minutes = String(now.getMinutes()).padStart(2,"0");
    let seconds = String(now.getSeconds()).padStart(2,"0");

    document.getElementById("clock").innerHTML =
    `${hours}:${minutes}:${seconds}`;

    const options={
        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"
    };

    document.getElementById("date").innerHTML =
    now.toLocaleDateString("en-US",options);

}

setInterval(updateClock,1000);
updateClock();


function countdown(){

    const newYear=new Date("January 1, 2027 00:00:00").getTime();

    const now=new Date().getTime();

    const gap=newYear-now;

    const day=Math.floor(gap/(1000*60*60*24));

    const hour=Math.floor((gap%(1000*60*60*24))/(1000*60*60));

    const minute=Math.floor((gap%(1000*60*60))/(1000*60));

    const second=Math.floor((gap%(1000*60))/1000);

    document.getElementById("countdown").innerHTML=
    `${day} Days ${hour} Hours ${minute} Minutes ${second} Seconds`;

}

setInterval(countdown,1000);
countdown();