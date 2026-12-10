import { Dish } from "./Dish.js";

export class Menu{
    constructor(){
        this.dishes = [];
        this.chosenDishes = {};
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
            if(d.category === dish.category){
                d.activeCard(d === dish);
            }
        });
        this.chosenDishes[dish.category] = dish;
    }

    isComplete(){
        const keyChosen = Object.keys(this.chosenDishes); // Uso Object.keys porque no puedo usar directamente .length, con esto me esta devolviendo [first,desert,drink] y sobre esto pido el length
        if(keyChosen.length === 3){
            return true;
        }
        return false;
    }

    localStorageMenu(){
        if(!this.isComplete()){
            return false;
        }

        const saved = {};

        for(const category in this.chosenDishes){
            saved['category'] = this.chosenDishes[category].number;
        }

        localStorage.setItem('menu',JSON.stringify(saved));
        return true;
    }
}