let step = 1
while(step != 11){
    console.log('Раунд', step);
    step += 1;
}

for(let i = 1; i != 11; i += 1){
    console.log('Раунд', i);    
}


for(let i = 1; i <= 16; i += 1){
    console.log(i);    
}
for(let i = 1; i <= 10; i += 1){
    console.log('2 *', i, '=', 2*i);    
}
for(let i = 1; i <= 16; i += 1){
    if(i % 2 == 0){
        console.log(i);
    }
}

for(let i = 1; i <= 31; i += 1){
    if(i % 2 != 0){
        console.log(i);
    }
}