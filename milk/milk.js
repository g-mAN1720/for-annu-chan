const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const mainGif = document.getElementById('main-gif');
const question = document.getElementById('question');
const subText = document.getElementById('sub-text');
const retryBtn = document.getElementById('retry-btn');
const mainContainer = document.getElementById('main-container');
const imageGallery = document.getElementById('image-gallery');

let phase = 0;

const phases = [
    { text: "kya boring ho aap ", sub: "jao big boss dekho ja kar ", gif: "laptop.gif" },
    { text: "are maska to maro mujhe 😫", sub: "sadu chan 🥺", gif: "dhyandona.gif" },
    { text: "aao yaha yoshi yoshi karta hu tumko ", sub: "bahut masti karne lage ho ", gif: "yoshi.gif" },
    { text: "kissi chahiye ", sub: "kha jau kya tumko ", gif: "bhuklagi.gif" },
    { text: "achha ek baat pucchu kya ", sub: "puchh he leta hu abb sharmana kaisa ", gif: "pareshan.gif" },
    { text: "will you be my annu chan forever ", sub: "Ban bhi jao mastikhor bacche", gif: "willyou.gif" }
];

// Logic for clicking "No"
noBtn.addEventListener('click', () => {
    if (phase < phases.length) {
        question.innerText = phases[phase].text;
        subText.innerText = phases[phase].sub;
        mainGif.src = phases[phase].gif;
        phase++;
    } else {
        moveButton();
    }
});

// Logic for clicking "Yes"
yesBtn.addEventListener('click', () => {
    // Check if we are at the VERY LAST phase
    if (phase === phases.length) {
        // ACTION: Open the Gallery Page
        window.location.href = 'gallery.html';
        mainContainer.style.display = 'none';
        imageGallery.style.display = 'block';
    } else {
        // ACTION: Show "You are boring" for all other phases
        question.innerText = "You are so boring! 🙄";
        subText.innerText = "I was expecting a fight, but you just said yes?";
        mainGif.src = "boring.gif"; 
        
        noBtn.style.display = 'none';
        yesBtn.style.display = 'none';
        retryBtn.style.display = 'inline-block';
    }
});

// Runaway button logic
noBtn.addEventListener('mouseover', () => {
    if (phase >= phases.length) moveButton();
});

function moveButton() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = "fixed";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

retryBtn.addEventListener('click', () => {
    window.location.reload();
});