// ## Counter without setInterval

// Without using setInterval, try to code a counter in Javascript. There is a hint at the bottom of the file if you get stuck.

// (Hint: setTimeout)

function counterTime(){
    let cnt =0;
    setTimeout(()=>{
        cnt++;
    }, 1000)
}
