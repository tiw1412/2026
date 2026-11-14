const buttons = document.querySelectorAll('.color');



let strbtn = document.querySelector('#btn_start');

let round = 0
let gamestrd = false

let botbtns = []
let playerbutton = ''
let playermove = false

function start(){
    round += 1
    gamestrd = true;
    console.log(buttons[2].dataset.color);
    console.log(buttons);
    
    while(gamestrd != false){
        playermove = false
        for(let i = round; i > 0; i -=1){
            let randomId = Math.floor(Math.random() * (4 - 0) + 0)
            botbtns.push(buttons[randomId].dataset.color);
            console.log(botbtns);
        }
        playermove = true
        while(playermove == true){
            if(playerbutton == botbtns[0]){
                botbtns.shift()
            }
        }
        gamestrd = false
    }
}

function choosebtn(btn){
    
    console.log(btn.dataset.color)
    
    return btn.dataset.color
}

function cesspull(button){
    
}

//button.dataset.color
//setTimeout(function, 100) ms
//.event.target
//.shift

strbtn.addEventListener('click', start);
buttons.forEach(el=>{
    el.addEventListener('click', choosebtn)
    // console.log(el.dataset.color);
    
})



// let colors = ['red', 'blue', 'green', 'yellow'];
// let idoColor = 3;

    // btn.style.borderWidth = '5px'
    // btn.style.backgroundColor = 'white'
    // for(let i = 0; i == 5; i +=1){
    //     setTimeout(() => {
    //     btn.style.backgroundColor = 'black'
    // }, 100)
    //     setTimeout(() => {
    //     btn.style.backgroundColor = 'white'
    // }, 100)
    // }

    // btn.style.borderWidth = '3px'