let number = document.querySelector('#score');
let click = document.querySelector('#click');
let score = 0;

function scoreGainer (){
    score += 1;
    number.textContent = score;
}

click.addEventListener('click', scoreGainer);