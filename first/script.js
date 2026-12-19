let mane = prompt("Введите ваше имя");
let health = 100;
let coins = 59;
let strengh = 10;
let iq = 0;

//Нашел торгаша с щитом
health += 20
coins -= 20

//Из-за низкого iq персонаж забыл как дышать
iq += 1
health -= 80

//Персонаж выбил себе мозги и прокачал руку
iq -= 1
strengh += 0.5

// Персонаж ковырялся в носу и задел свой мозг
iq -= 1

if(iq < 0){
    console.log('Нейроны забыли как жить. Здоровье начинает падать резко очень резко!');
    while(health != 0){
        health -= 1;
        console.log(health);
    }   
}
if(health <= 0){
    console.log('Вы умерли все это конец мир обречен как так емае')
}

console.log('Имя:', mane, 'Здоровье:', health, 'Деньги:', coins);
console.log('Сила удара:', strengh, 'Интеллект:', iq)