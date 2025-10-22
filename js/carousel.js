

//carousel

//Array storage class
let carouselArr = [];


//class Carousel
class Carousel {
    
    constructor(imagem,texto,link){
    
        this.imagem = imagem;
        this.texto = texto;
        this.link = link;
    }


      
    static Start(arr){
        if(arr){

            if(arr.length > 0){
                Carousel._arr = arr
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel.Next(); //start
                Carousel._interval = setInterval(function(){ Carousel.Next(); },3000);
            }
            
        } else {
            throw "Method Start need a Array Variable.";
        }

        Carousel._interval = setInterval(Carousel.Next,5000);
    }
     static Mostrarimagem(){
        const carousel=document.getElementById('carousel');
        const carouselTitle=document.getElementById('carousel-title');

        const atual=Carousel._arr[Carousel._sequence];
        if (!carousel||!carouselTitle||!atual) return;

        carousel.innerHTML = `<img src="../img/${atual.imagem}" alt="${atual.texto}">`;
        carouselTitle.innerHTML = `<a href="${atual.link}"></a>`; 
     }
        

    
    
 
    
    static Next (){
        const carousel = document.getElementById('carousel');
        const carouselTitle = document.getElementById('carousel-title');
        const atual = Carousel._arr[Carousel._sequence];


        carousel.innerHTML = `<img src="../img/${atual.imagem}" alt="">`;
        carouselTitle.innerHTML = `<a href="${atual.link}">${atual.texto}</a>`;

        Carousel._sequence++;
        if(Carousel._sequence >= Carousel._size){
            Carousel._sequence =0;

        }
            Carousel.Show ()
            
    }

 //static Anterior(){
    //Carousel._sequence--;
    //if(Carousel._atual >= Carousel._size){
        //Carousel._atual =0;
   // }
 //}

}

let contador = 0;
const resultado = document.querySelector("#carousel")

function mais(){
    contador++;
    resultado.innerHTML = contador;
}


function menos (){
    if(contador<=0){
        return;
    }
    contador--
    resultado.innerHTML = contador;
}









