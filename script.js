const button = document.getElementById('magicButton');
const container = document.querySelector('.container');
const title = document.querySelector('h2');
const emoji = document.querySelector('.emoji');
let isMagicMode = false;

button.addEventListener('click', function() {
    isMagicMode = !isMagicMode;

    if (isMagicMode) {
        container.classList.add('magic-mode');
        title.textContent = 'POWER ON!';
        button.textContent = 'CLICK ME';
        emoji.textContent = '🔥';
    } else {
        container.classList.remove('magic-mode');
        title.textContent = 'Magic Mode';
        button.textContent = 'CLICK ME';
        emoji.textContent = '⭐';
    }
});
