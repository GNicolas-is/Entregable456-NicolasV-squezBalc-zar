import { Dish } from "./Dish.js";

export class Menu{
    constructor(){
        this.dishes = [];
        this.chosenDishes = [];
    }

    randomNumbers(amount,max){
        let numbers = [];

        while(numbers.length < amount){
            let random = Math.floor(Math.random() * max) + 1;

            if(!numbers.includes(random)){
                numbers.push(random);
            }
        }
        return numbers;
    }

    createDishes(category,name,amount,max){
        let numbers = this.randomNumbers(amount,max);

        for(const number of numbers){
            this.dishes.push(new Dish(category,number,name+number,"img/"+name+number+".png"));
        }
        
    }

    randomPlates(){
        this.dishes = [];//Limpio antes de añadir al array de platos 

        this.createDishes("first","comida",4,10);
        this.createDishes("desert","postre",4,10);
        this.createDishes("drink","bebida",2,5);
    }

    selectPlate(dish){
        this.dishes.forEach(d => {
            if(d.number !== dish.number && d.category === dish.category){
                d.activeCard(false);
            }
        })

        dish.activeCard(true);
        this.chosenDishes = this.chosenDishes.filter((d) => d.category !== dish.category);
        this.chosenDishes.push(dish);
    }

    isComplete(){
        if(this.chosenDishes.length !== 3){
            alert('Tu menu no esta completo');
            return false;
        }

        return true;
    }

    saveMenu(){
        const menu = JSON.stringify(this.chosenDishes);

        localStorage.setItem('menu',menu);
    }

}