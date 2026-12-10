export class Dish{
    constructor(category,number,name,image){
        this.category = category;
        this.number = number;
        this.name = name;
        this.image = image;
        this.document = null;
    }

    createCard(){
        //Creo un btn que dentro de el tenga que tener una img y su nombre
        const btnDishe = document.createElement("button");
        btnDishe.type = "button";
        btnDishe.classList = "plato"; 
        const namePlate = document.createElement("span");
        namePlate.textContent = this.name;
        //Creo el elemento img y le añado la imagen del obj
        const img = document.createElement("img");
        img.setAttribute("src",this.image);
        img.setAttribute("alt",this.category);

        //Y al boton le añado los hijos
        btnDishe.append(namePlate,img);

        this.document = btnDishe;

        return btnDishe;
    }    

    activeCard(isSelected){
        if(isSelected){
            this.document.classList.add('selected');
        }else{
            this.document.classList.remove('selected');
        }
    }
}