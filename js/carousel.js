

//carousel

//Array storage class
let carouselArr = [];


//class Carousel
class Carousel {

    constructor(img, title, url){
        this.img = img;
        this.title = title;
        this.url = url;
    }

    static Start(arr){
        if(arr){

            if(arr.length > 0){
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel._arr = arr;
                Carousel.Next(); //start
                clearInterval(Carousel._interval);
                Carousel._interval = setInterval(function(){ Carousel.Next(); },5000);
            }
            
        } else {
            throw "Method Start need a Array Variable.";
        }
    }



    static Next(){
        clearInterval(Carousel._interval);
        Carousel._interval = setInterval(function(){ Carousel.Next(); },5000);
        const carousel = document.getElementById('carousel');
        const carouselTitle = document.getElementById('carousel-title');
        const atual = Carousel._arr[Carousel._sequence]

        carousel.innerHTML = `<img style="width:80%;max-height:100%;object-fit:contain;" src="img/${atual.img}" alt="">`;
        carouselTitle.innerHTML = `<a style="margin-top:10px" href="${atual.url}">${atual.title}</a>`;
        Carousel._sequence++;
        if(Carousel._sequence >= Carousel._size){
            Carousel._sequence = 0;
        }
            
    }

    static Previous(){
        clearInterval(Carousel._interval);
        Carousel._interval = setInterval(function(){ Carousel.Next(); },5000);
        const carousel = document.getElementById('carousel');
        const carouselTitle = document.getElementById('carousel-title');
        const atual = Carousel._arr[Carousel._sequence]

        carousel.innerHTML = `<img style="width:80%;max-height:100%;object-fit:contain;" src="img/${atual.img}" alt="">`;
        carouselTitle.innerHTML = `<a style="margin-top:10px" href="${atual.url}">${atual.title}</a>`;
        Carousel._sequence--;
        if(Carousel._sequence < 0){
            Carousel._sequence += Carousel._size;
        }
            
    }
};


