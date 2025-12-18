// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { SplitText } from "gsap/SplitText";
// import Lenis from 'lenis';

document.addEventListener("DOMContentLoaded", ()=>{
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time)=>{
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    const slides = [
        {
            title :"I am Loki of Asgard, and I am burdened with glorious purpose.",
            image : "./loki.jpg" 
        },
        {
            title :"Winter is coming, When you play the game of thrones, you win or you die, or I drink and I know things.",
            image : "./GOT.jpg" 
        },
        {
            title :"I am the danger.I did it for me. I liked it. I was good at it. And I was really... alive",
            image : "./breakingbad.jpg" 
        },
        {
            title :"Avatar: Fire and Ash” is a feast for the eyes, and a famine for the mind",
            image : "./avator.jpg" 
        },
        {
            title :"Unleash your inner king. Lead with power, reign with grace. Power is the crown of kings",
            image : "stark.jpg" 
        },
        {
            title :"I am Iron Man, his genius, billionaire, playboy, philanthropist boast, and his heartfelt I love you 3000",
            image : "./Ironman.jpg" 
        },
        {
            title :"I cherish peace with all of my heart. I don't care how many men, women and children I kill to get it.",
            image : "./sucidesquad.jpg" 
        },
        {
            title :"I have what I want, and no one will ever take it from me again",
            image : "./wanda.jpg" 
        },
        {
            title :"Magic is real, Reality is a playground, The multiverse is calling, Surrender control to gain it",
            image : "./DR.Strange.jpg" 
        },
        {
            title :"With great power comes great responsibility, Your friendly neighborhood Spiderman",
            image : "./Peter.jpg" 
        },
        {
            title :"I am inevitable,Perfectly balanced, You should have gone for the head",
            image : "./Thanos.jpg" 
        },
        {
            title :"Fighting for those who can't, Truth, Justice, & a Fierce Spirit",
            image : "./wonderwomen.jpg" 
        },
        {
            title :"Caught in the light, Flashback moments, Bright lights, good vibes",
            image : "./flash.jpg" 
        },
        {
            title :"A dragon is not a slave. If you can't take the heat, don't tickle the dragon...",
            image : "./dracary.jpg" 
        },
    ];

    const pinDistance = window.innerHeight * slides.length;
    const progressBar = document.querySelector(".slider-progress");
    const sliderImages = document.querySelector(".slider-images");
    const sliderTitle = document.querySelector(".slider-title");
    const sliderIndices = document.querySelector(".slider-indices");

    let activeSlide = 0;
    let currentSplit = null;

    function createIndices(){
        sliderIndices.innerHTML = "";

        slides.forEach((_, index)=>{
            const indexNum = ( index + 1).toString().padStart(2, "0");
            const indicatorElement = document.createElement("p");
            indicatorElement.dataset.index = index;
            indicatorElement.innerHTML = `<span class = "marker"></span><span class = "index">${indexNum}</span>`;
            sliderIndices.appendChild(indicatorElement);
            
            if(index === 0){
                gsap.set(indicatorElement.querySelector(".index"),{opacity:1,});
                gsap.set(indicatorElement.querySelector(".marker"), {scaleX : 1});
            }
            else{
                gsap.set(indicatorElement.querySelector(".index"),{opacity : 0.35,});
                gsap.set(indicatorElement.querySelector(".marker"),{scaleX : 0});

            }
        })
    }

    function animateNewSlide(index){
        const newSliderImage = document.createElement("img");
        newSliderImage.src = slides[index].image;
        newSliderImage.alt = `Slide ${index + 1}`;

        gsap.set(newSliderImage, {opacity : 0, scale : 1.1});

        sliderImages.appendChild(newSliderImage);

        gsap.to(newSliderImage,{opacity : 1, duration : 0.5, ease : "power2.out"});
        gsap.to(newSliderImage, {scale : 1, duration : 1, ease : "power2.out"});


        const allImages = sliderImages.querySelectorAll("img");
        if(allImages.length > 3){
            const removeCount = allImages.length - 3;
            for(let i = 0; i<removeCount; i++){
                sliderImages.removeChild(allImages[i]);
            }
        }

        animateNewTitle(index);
        animateIndicators(index);
    }
    function animateIndicators(index){
        const indicators = sliderIndices.querySelectorAll("p");

        indicators.forEach((indicator, i)=>{
            const markerElement = indicator.querySelector(".marker");
            const indexElement = indicator.querySelector(".index");

            if(i === index){
                gsap.to(indexElement, {opacity : 1, duration : 0.3, ease : "power2.out"});
                gsap.to(markerElement, {scaleX : 1, duration : 0.3, ease : "power2.out"});

            }
            else{
                gsap.to(indexElement, {opacity : 0.5, duration : 0.3, ease : "power2.out"});
                gsap.to(markerElement, {scaleX : 0, duration : 0.3, ease : "power2.out"});
            }

        })
    }


    function animateNewTitle(index){
        if(currentSplit){
            currentSplit.revert();
        }

        sliderTitle.innerHTML = `<h1>${slides[index].title}</h1>`;

        currentSplit= new SplitText(sliderTitle.querySelectorAll("h1"), {type : "lines", linesClass : "line", mask : "lines"});

        gsap.set(currentSplit.lines, {yPercent : 100, opacity : 0});
        gsap.to(currentSplit.lines, {yPercent : 0, opacity : 1, duration : 0.75, stagger : 0.1, ease : "power3.out"});

    }
    createIndices();

    ScrollTrigger.create({
        trigger : ".slider",
        start : "top top",
        end : `+=${pinDistance}px`,
        scrub : 1,
        pin : true,
        pinSpacing : true,
        onUpdate : (self)=>{
            gsap.set(progressBar, {
                scaleY : self.progress
            });
            const currnetSlide = Math.floor(self.progress * slides.length);

            if(activeSlide !== currnetSlide && currnetSlide < slides.length){
                activeSlide = currnetSlide;
                animateNewSlide(activeSlide);
            }
        }
    })
})