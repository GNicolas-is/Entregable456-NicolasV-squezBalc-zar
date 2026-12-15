import { Menu } from "./Menu.js";

const menuFirst = document.getElementById('menu-first');
const menuDesert = document.getElementById('menu-desert');
const menuDrink = document.getElementById('menu-drink');
const moreOptions = document.getElementById('more-options');

const resultFirst = document.getElementById('result-first-image');
const resultDesert = document.getElementById('result-desert-image');
const resultDrink = document.getElementById('result-drink-image');
const counterMyMenu = document.getElementById('counter');

const containerBtns = document.querySelector('.btn-menu');
const menssage = document.getElementById('message');

const menu = new Menu();
menu.randomPlates();

if(localStorage.length > 0){
    const menu = localStorage.getItem('menu');
    const recovered = JSON.parse(menu);
    const menuRecovered = new Menu(

    )

}else{
    console.log('No hay nada en el LocalStorage');
}

menu.dishes.forEach(dish => {
    const card = dish.createCard();

    card.addEventListener('click', () =>{
        menu.selectPlate(dish);

        if(dish.category === 'first' ){
            resultFirst.src = dish.image;
            resultFirst.removeAttribute('hidden');
            if(resultFirst.nextElementSibling){
                resultFirst.nextElementSibling;
                resultFirst.nextElementSibling.setAttribute('hidden','hidden');
            }
        }else if(dish.category === "desert"){
            resultDesert.src = dish.image;
            resultDesert.removeAttribute('hidden');
            if(resultDesert.nextElementSibling){
                resultDesert.nextElementSibling;
                resultDesert.nextElementSibling.setAttribute('hidden','hidden');
            }
        }else if(dish.category === "drink"){
            resultDrink.src = dish.image;
            resultDrink.removeAttribute('hidden');
            if(resultDrink.nextElementSibling){
                resultDrink.nextElementSibling;
                resultDrink.nextElementSibling.setAttribute('hidden','hidden');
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
            if(confirm){
                localStorage.removeItem('menu');
            }else{
                break;
            }
    }
})