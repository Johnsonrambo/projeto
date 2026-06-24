let slide = 0;

const slides = document.querySelectorAll(".slide");

function trocarImagem(){

    slides.forEach(item => {
        item.classList.remove("active");
    });

    slide++;

    if(slide >= slides.length){
        slide = 0;
    }

    slides[slide].classList.add("active");
}

setInterval(trocarImagem,3000);