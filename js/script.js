import { Menu } from "./Menu.js";

const menuFirst = document.getElementById('menu-first');
const menuDesert = document.getElementById('menu-desert');
const menuDrink = document.getElementById('menu-drink');
const moreOptions = document.getElementById('more-options');

const resulFirst = document.getElementById('result-first-image');
const resulDesert = document.getElementById('result-desert-image');
const resulDrink = document.getElementById('result-drink-image');
const counterMyMenu = document.getElementById('counter');

const containerBtns = document.querySelector('.btn-menu');
const menssage = document.getElementById('btn-menu');

const menu = new Menu();
menu.randomPlates();

menu.dishes.forEach(dish => {
    const card = dish.createCard();

    card.addEventListener('click', () =>{
        menu.selectPlate(dish);

        if(dish.category === 'first' ){
            resulFirst.src = dish.image;
            resulFirst.removeAttribute('hidden');
            if(resulFirst.nextElementSibling){
                resulFirst.nextElementSibling;
                resulFirst.nextElementSibling.setAttribute('hidden','hidden');
            }
        }else if(dish.category === "desert"){
            resulDesert.src = dish.image;
            resulDesert.removeAttribute('hidden');
            if(resulDesert.nextElementSibling){
                resulDesert.nextElementSibling;
                resulDesert.nextElementSibling.setAttribute('hidden','hidden');
            }
        }else if(dish.category === "drink"){
            resulDrink.src = dish.image;
            resulDrink.removeAttribute('hidden');
            if(resulDrink.nextElementSibling){
                resulDrink.nextElementSibling;
                resulDrink.nextElementSibling.setAttribute('hidden','hidden');
            }
        }
    counterMyMenu.textContent = menu.chosenDishes.length;
});

    if(dish.category === "first"){
        menuFirst.appendChild(card);
    }else if(dish.category === "desert"){
        menuDesert.appendChild(card);
    }else{
        menuDrink.appendChild(card);
    }
}); 

moreOptions.addEventListener('click', () => {
    menuFirst.innerHTML = "";
    menuDesert.innerHTML = "";
    menuDrink.innerHTML = "";

    menu.randomPlates();

    location.reload();
})

containerBtns.addEventListener('click', (event) => {
    switch(event.target.id){
        case 'save-menu':
            if(menu.isComplete()){
                menu.saveMenu();
                menssage.textContent = "Tu menu ha sido guardado";
            }else{
                menssage.textContent = "Tu menu no ha diso guardado correctamente";    
            }
            break; 
        case 'delete-menu':
            confirm('¿Deseas eliminar tu menú?');
            if(!confirm){
                localStorage.removeItem('menu');
            }else{
                break;
            }
    }
})