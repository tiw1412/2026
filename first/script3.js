let ssp = prompt('Введите к(амень), н(ожницы), б(умага)')
let bot = Math.floor(Math.random()*3)
if(bot == 0){
    bot = 'к'
    alert('Бот выбрал камень')
}
else if(bot == 1){
    bot = 'н'
    alert('Бот выбрал ножницы')
}
else if(bot > 1){
    bot = 'б'
    alert('Бот выбрал бумагу')
}

if(ssp == bot){
    alert('Ничья')
}
else if((ssp == 'к' && bot == 'н') || (ssp == 'н' && bot == 'б') || (ssp == 'б' && bot == 'к')){
    alert('Игрок победил')
}

else if((ssp == 'н' && bot == 'к') || (ssp == 'б' && bot == 'к') || (ssp == 'к' && bot == 'б')){
    alert('Бот победил')
}

else{
    alert('Игрок не умеет писать')
}