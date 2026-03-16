document.addEventListener('DOMContentLoaded', () => {
    const calculatorContainer = document.getElementById('calculator-container');
    const loadingContainer = document.getElementById('loading-container');
    const resultContainer = document.getElementById('result-container');
    const calcBtn = document.getElementById('calc-btn');
    const heartsBg = document.getElementById('hearts-bg');
    
    const userNameInput = document.getElementById('user-name');
    const crushNameInput = document.getElementById('crush-name');
    const matchPercentText = document.querySelector('.match-percent');
    const resultMessage = document.getElementById('result-message');

    // Background Hearts
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = ['❤️', '💖', '💗', '💕', '🌸'][Math.floor(Math.random() * 5)];
        const startX = Math.random() * 100;
        const duration = 4 + Math.random() * 4;
        const size = 10 + Math.random() * 20;

        heart.style.left = `${startX}%`;
        heart.style.fontSize = `${size}px`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.animationDelay = `${Math.random() * 5}s`;
        
        heartsBg.appendChild(heart);
        setTimeout(() => heart.remove(), (duration + 5) * 1000);
    }

    setInterval(createHeart, 800);

    calcBtn.addEventListener('click', () => {
        const u = userNameInput.value.trim();
        const c = crushNameInput.value.trim();

        if (!u || !c) {
            alert("Enter both names! 💕");
            return;
        }

        calculatorContainer.classList.add('hidden');
        loadingContainer.classList.remove('hidden');

        setTimeout(() => {
            loadingContainer.classList.add('hidden');
            const score = 71 + Math.floor(Math.random() * 29); // Always > 70
            matchPercentText.innerText = `${score}% Match!`;
            resultMessage.innerText = `Destiny has spoken! ${u} and ${c} are a perfect match! 😍✨`;
            resultContainer.classList.remove('hidden');
            resultContainer.classList.add('fade-in');
        }, 2500);
    });
});
