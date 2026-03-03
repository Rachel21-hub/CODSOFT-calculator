const screen = document.getElementById("screen");
const historyText = document.getElementById("history");
const list = document.getElementById("list");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(btn=>{
    btn.addEventListener("click", ()=>handle(btn.innerText));
});

document.addEventListener("keydown",(e)=>{
    if("0123456789+-*/.%".includes(e.key))
        handle(e.key);
    if(e.key==="Enter") handle("=");
    if(e.key==="Backspace") handle("←");
});

function handle(value){

    playSound();

    if(value==="C"){
        expression="";
        screen.value="";
    }
    else if(value==="←"){
        expression=expression.slice(0,-1);
        screen.value=expression;
    }
    else if(value==="="){
        try{
            let result = eval(expression);
            historyText.innerText = expression + " = " + result;
            addHistory(expression + " = " + result);
            expression=result.toString();
            screen.value=expression;
        }
        catch{
            screen.value="Error";
            expression="";
        }
    }
    else{
        expression+=value;
        screen.value=expression;
    }
}

function addHistory(text){
    let li=document.createElement("li");
    li.innerText=text;
    list.prepend(li);
}

function playSound(){
    let beep=new Audio("https://www.soundjay.com/button/sounds/button-16.mp3");
    beep.play();
}
