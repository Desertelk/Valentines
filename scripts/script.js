const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const responseTag = document.getElementById('responseTag');
const successMessage = document.getElementById('successMessage');

let yesButtonSize = 1;
let noClickCount = 0;

const phrases = [
    "So close!",
    "Are you sure you want to say no?",
    "Catch me if you can!",
    "Oh come on now...",
    "Don't be shy!",
    "You know you want to!",
    "Try again! 😏",
    "Running away, huh?",
    "I'm getting faster!",
    "Think about it...",
    "You're tempting fate!",
    "Nice try!",
    "Getting warmer... or colder?",
    "Can't catch me!",
    "Sure about that?",
];

function getRandomPhrase() {
    return phrases[Math.floor(Math.random() * phrases.length)];
}

function moveNoButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;
    
    const randomX = Math.random() * (maxX > 0 ? maxX : 100);
    const randomY = Math.random() * (maxY > 0 ? maxY : 100);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.zIndex = '1000';
}

function growYesButton() {
    yesButtonSize += 0.2;
    yesBtn.style.transform = `scale(${yesButtonSize})`;
}

function showRandomPhrase() {
    const phrase = getRandomPhrase();
    responseTag.textContent = phrase;
    responseTag.classList.remove('hidden');
    
    setTimeout(() => {
        responseTag.classList.add('hidden');
    }, 2000);
}

noBtn.addEventListener('mouseover', () => {
    moveNoButton();
    growYesButton();
    showRandomPhrase();
    noClickCount++;
});

noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
    growYesButton();
    showRandomPhrase();
    noClickCount++;
});

yesBtn.addEventListener('click', () => {
    // Hide buttons and response tag
    document.querySelector('.buttons-container').style.display = 'none';
    responseTag.classList.add('hidden');
    
    // Show success message
    successMessage.classList.remove('hidden');
    
    // Add some confetti effect (visual enhancement)
    createConfetti();
});

function createConfetti() {
    const colors = ['#9370DB', '#B794D8', '#D8BFD8', '#E6D0E6', '#C8A2C8'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.zIndex = '999';
        confetti.style.pointerEvents = 'none';
        
        document.body.appendChild(confetti);
        
        const duration = 2 + Math.random() * 1;
        const xVelocity = (Math.random() - 0.5) * 300;
        const yVelocity = 200 + Math.random() * 100;
        
        let top = -10;
        let left = parseFloat(confetti.style.left);
        let startTime = Date.now();
        
        function animate() {
            const elapsed = (Date.now() - startTime) / 1000;
            const progress = elapsed / duration;
            
            if (progress < 1) {
                top += yVelocity * (elapsed / duration);
                left += xVelocity * (elapsed / duration);
                
                confetti.style.top = top + 'px';
                confetti.style.left = left + 'px';
                confetti.style.opacity = 1 - progress;
                
                requestAnimationFrame(animate);
            } else {
                confetti.remove();
            }
        }
        
        animate();
    }
}