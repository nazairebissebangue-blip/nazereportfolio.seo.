const words = [
    "Software Engineer",
    "Web Developer",
    "Frontend Developer",
    "UI/UX Designer",
    "Freelancer"
];

let index = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {

    const typing = document.querySelector(".typing");

    if(index >= words.length){
        index = 0;
    }

    currentWord = words[index];

    if(!isDeleting){
        typing.textContent = currentWord.substring(0, charIndex++);
    }else{
        typing.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = 120;

    if(!isDeleting && charIndex === currentWord.length + 1){
        speed = 1500;
        isDeleting = true;
    }

    if(isDeleting && charIndex === 0){
        isDeleting = false;
        index++;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

