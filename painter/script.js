const field = document.querySelector('#field')
const color = document.querySelector('#color')
const pixeles = Array(17 * 17).fill('#bbbbbb')

pixeles.forEach((value, index) =>{
    const cell = document.createElement('div')
    cell.className = 'cell'
    cell.dataset.index = index
    if(index % 2 == 0){
        cell.style.backgroundColor = value
    }
    field.append(cell)    
})

function paint(event){
    const cell = document.elementFromPoint(event.clientX, event.clientY)
    if(cell?.parentElement !== field){
        return
    }
    const index = Number(cell.dataset.index);
    pixeles[index] = color.value;
    cell.style.backgroundColor = pixeles[index]
    cell.style.boxShadow = "none";
}

field.addEventListener('pointerdown', event => {
    if(event.button == 0) paint(event)
})
field.addEventListener('pointermove', event =>{
    if(event.buttons & 1) paint(event)
})