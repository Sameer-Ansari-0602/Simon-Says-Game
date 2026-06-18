let colors = ["red", "blue", "green", "yellow"];
let level = 0;

let gameSeq = [];
let userSeq = [];

let h2 = document.querySelector("h2");
let start = false;

document.addEventListener("keydown",function(){
    if(start === false){
        start = true;
        levelUP();
    }
    
});

function flash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },300);
}

function levelUP(){
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;
    
    let randIdx = Math.floor(Math.random() * 3);
    let randColor = colors[randIdx];
    let div = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    flash(div);
}

function btnpress(){
    let btn = this;
    let usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);
    flash(btn);
    check(userSeq.length - 1);
}

let allbtn = document.querySelectorAll(".btn");
for(btn of allbtn){
    btn.addEventListener("click",btnpress);
}

function check(idx){
    if(userSeq[idx] != gameSeq[idx]){
        h2.innerText = `Game Over, your score is ${level} Press any key to restart`;
        reset();
        let body = document.querySelector("body");
        body.style.backgroundColor = "red";
        setTimeout(function(){
            body.style.backgroundColor = "white";
        },300); 
    }
    else{
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUP, 1000);
        }
    }
}

function reset(){
    level = 0;
    start = false;
    gameSeq = [];
    userSeq = [];
}