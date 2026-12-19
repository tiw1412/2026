// let a = prompt('Введите a (СО ЗНАКОМ!!!)');
// let b = prompt('Введите b (СО ЗНАКОМ!!!)');
// let c = prompt('Введите c (СО ЗНАКОМ!!!)');

ye = 'a'
console.log(parseInt(ye))

// let urav = prompt('Введите квадратное уравнение с правильно построенными коэфициентами')

let urav = '2x^2 + 4x + 3 = 0'

const everynum = []

let gen = parseInt(urav, 10)
let index = urav.indexOf(String(gen))
let uravnext = urav.slice(index)
console.log(gen)
console.log(index)
console.log(uravnext)

while(everynum.length < 10){
    everynum.push(gen)
    gen = parseInt(uravnext, 10)
    index = uravnext.indexOf(String(gen))
    uravnext = uravnext.slice(index)
    console.log(gen)
    console.log(index)
    console.log(uravnext)
}
console.log(everynum)

let d = b ** 2 - 4 * a * c
if(d < 0){
    console.log('НЕТ КОРНЕЙ!')
}
else{
    d = Math.sqrt(d);

    x1 = (-b + d)/2
    x2 = (-b - d)/2
    if(x1 != x2){
        console.log('Корень 1:', x1)
        console.log('Корень 2:', x2)
    }
    else{
        console.log('Флажковый корень:', x1)
    }
}
