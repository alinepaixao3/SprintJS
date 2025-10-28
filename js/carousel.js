let carouselArr = [];

//class Carousel
class Carousel {
    
    constructor(imagem, texto, link) {
        this.imagem = imagem;
        this.texto = texto;
        this.link = link;
    }

    static Start(arr) {
        if (arr && arr.length > 0) {
            Carousel._arr = arr;
            Carousel._sequence = 0;
            Carousel._size = arr.length;
            Carousel.Show();
            Carousel._interval = setInterval(() => Carousel.Next(), 3000);
        } else {
            throw "Method Start needs a non-empty Array.";
        }
    }

    static Show() {
        const carousel = document.getElementById('carousel');
        const carouselTitle = document.getElementById('carousel-title');

        const atual = Carousel._arr[Carousel._sequence];
        if (!carousel || !carouselTitle || !atual) return;

        carousel.innerHTML = `<img src="img/${atual.imagem}" alt="${atual.texto}">`;
        carouselTitle.innerHTML = `<a href="${atual.link}">${atual.texto}</a>`;
    }

    static Next() {
        Carousel._sequence++;
        if (Carousel._sequence >= Carousel._size) {
            Carousel._sequence = 0;
        }
        Carousel.Show();
    }

    static Anterior() {
        Carousel._sequence--;
        if (Carousel._sequence < 0) {
            Carousel._sequence = Carousel._size - 1;
        }
        Carousel.Show();
    }

    static ResetTimer() {
        clearInterval(Carousel._interval);
        Carousel._interval = setInterval(() => Carousel.Next(), 3000);
    }
}

// Funções dos botões
function nextSlide() {
    Carousel.Next();
    Carousel.ResetTimer();
}

function prevSlide() {
    Carousel.Anterior();
    Carousel.ResetTimer();
}



