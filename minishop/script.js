const products = [
    {
        name: 'Зерно пластиковое',
        desc: 'Зерно из 📍Тель-Авив, Израиль. Создано из дважды перереботанного микропластика, вызывает зависимость',
        price: 271,
        amount: 5,
        img: '',
        article: 88888888
    },
    {
        name: 'Навоз говяжий',
        desc: 'Человечиной почти не пахнет, является идеальным блюдом для обеда на каждый денрстьбдфызвщ 😋.',
        price: 400,
        amount: 30,
        img: '',
        article: 84734373445
    },
    {
        name: 'Сибирская язва в жидком виде',
        desc: 'Поможет быстро избавиться от сорников, которые сверлят и орут в 4 часа утра. после если использования на себе вы получите верити ахазхахаахалхаххазахахах и незабываемые ощущения до конца жизни и конец жизни.',
        price: 1400,
        amount: 1,
        img: '',
        article: 1624540170
    }
]

products.forEach((element, index) => {
    console.log(index, element.name);
    
});
function showproduct(){
    const box = document.querySelector('#products')
    box.innerHTML = ''

    products.forEach((product, index) =>{
        box.innerHTML += `
            <div class="cart">
                <h2>${product.name}</h2>
                <h3>${product.desc}</h3>
                <p>${product.price}</p>
                <button value="${product.article}">להסכים לקבל לתוך הגוף מיקרו-פלסטיק</button>
            </div>
        `
    })
}



let cart = [];
let prodhtml = document.querySelector('#products');
let totalprix = 0

function artcl(){
    const cartt = document.querySelector('#cart')
    cartt.innerHTML = ''

    cart.forEach(el=>{
        cartt.innerHTML+=` 
            <li>${el}</li>
        `
    })
}

function rdc(){
    let cartHtml = document.querySelector('#cart');
    let total = document.querySelector('#total');
    let count = document.querySelector('#count');

    count.textContent = cart.length;
    total.textContent = arabization(totalprix);
    artcl()
}

prodhtml.addEventListener('click', (event)=>{
    if(event.target.tagName == 'BUTTON'){
        let article = cart.find(el=>el==event.target.value);
        let productfind = products.find(el=>el.article == event.target.value)
        if(article){return}
        cart.push(event.target.value);
        totalprix += productfind.price
        console.log(cart);
        rdc()
    }
})

function arabization(intov){
    n = String(intov)
    console.log(n);
    
    t = n.replace(/\d/g, (el) => letters[el])
    return t

}

showproduct()
const letters = {
  "0": "٠",
  "1": "١",
  "2": "٢",
  "3": "٣",
  "4": "٤",
  "5": "٥",
  "6": "٦",
  "7": "٧",
  "8": "٨",
  "9": "٩"
};
console.log(letters);
