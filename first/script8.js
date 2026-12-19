let baaton = document.querySelector('#btn')
let btn2 = document.querySelector('#btn2')
let btn3 = document.querySelector('#btn3')
let span1 = document.querySelector('#span1')
let scoreforspan = 0


let p1 = document.querySelector('#p1')
let p2 = document.querySelector('#p2')
let p3 = document.querySelector('#p3')
let p4 = document.querySelector('#p4')
let p5 = document.querySelector('#p5')

let todaycolour = 1

function giveColour (){
    if(todaycolour % 2 == 0){
        baaton.style.backgroundColor = 'red';
    }
    else{
        baaton.style.backgroundColor = 'darkgreen';
    }
    todaycolour += 1
}

function colourRnd (){
    btn2.style.backgroundColor = mbcost()
}

function fottff(){
    rndcol = Math.floor(Math.random() * 255)
    console.log(rndcol)
    return rndcol
}

function mbcost(){
    ttl = 'rgb(' + fottff() + ', ' + fottff() + ', ' + fottff() + ')'
    console.log(ttl)
    return ttl
}

function sizeChkr (){
    scoreforspan += 1;
    span1.textContent = scoreforspan;
    console.log('спан', scoreforspan)
    if(scoreforspan == 10){
        btn3.style.width = '200px'
        btn3.style.width = '200px'
        btn3.style.backgroundColor = 'green'
        btn3.style.fontSize = '20px'
    }
    if(scoreforspan == 50){
        btn3.style.backgroundColor = 'red'
        btn3.style.width = '1000px'
        btn3.style.width = '1000px'
        btn3.style.fontSize = '50px'
    }
}

baaton.style.backgroundColor = 'rgb(64, 215, 80)';
baaton.style.fontSize = '50px';
btn3.style.backgroundColor = 'rgb(20, 20, 20)';

baaton.addEventListener('click', giveColour);
btn2.addEventListener('click', colourRnd);
btn3.addEventListener('click', sizeChkr);


p1.style.color = 'red'
p2.style.color = 'lightgrey'
p3.style.color = 'darkblue'
p4.style.color = 'darkgrey'
p5.style.color = 'maroon'

p1.style.fontSize = '10px'
p2.style.fontSize = '20px'
p3.style.fontSize = '25px'
p4.style.fontSize = '40px'
p5.style.fontSize = '60px'

p2.style.fontStyle = 'italic'
p4.style.fontStyle = 'italic'

p5.style.fontWeight = 'bold'