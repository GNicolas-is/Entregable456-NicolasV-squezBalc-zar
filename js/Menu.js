import { Dish } from "./Dish.js";

export class Menu{
    constructor(dishes,chosenDishes){
        this.dishes = dishes;
        this.chosenDishes = chosenDishes;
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

}