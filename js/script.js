import { Menu } from "./Menu.js";

/*
menu.randomPlates();
console.table(menu.dishes); */

const menuFirst = document.getElementById('menu-first');
const menuDesert = document.getElementById('menu-desert');
const menuDrink = document.getElementById('menu-drink');
const moreOptions = document.getElementById('more-options');

const menu = new Menu();
menu.randomPlates();

menu.dishes.forEach(dish => {
    const card = dish.createCard();

    card.addEventListener('click',()=>{
        menu.selectPlate(dish);
    });

    if(dish.category === "first"){
        menuFirst.appendChild(card);
    }else if(dish.category === "desert"){
        menuDesert.appendChild(card);
    }else{
        menuDrink.appendChild(card);
    }
});