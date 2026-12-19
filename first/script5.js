let hp = 100;
let mhp = 95;
let rnd = 1;

function damageRnd(min, maxlessone){
    return (Math.floor(Math.random() * (maxlessone - min + 1)) + min)
}

function printStatus(hpsub, mhpsub){
    console.log('Жизьки игрока', hpsub, 'Гнилье монстря:', mhpsub)
}


console.log('Игрок встретил монстра... Битвы не избежать');

while(hp > 0 && mhp > 0){
    console.log('ДРАКА!')
    hp -= damageRnd(1, 11)
    mhp -= damageRnd(1, 11)
    printStatus(hp, mhp)
}
if(hp <= 0){
    console.log('Игрок повержен Монстром')
}
else if(mhp <= 0){
    console.log('Монстр побежден Игроком')
}
else if(hp <= 0 && mhp <= 0){
    console.log('В этом бою погибли оба..')
}   