
let firstCard = null;
let secondCard = null;
let lockCard = false;
let correct = 0;
let failure = 0;
let gameOver = false;

const limitInput = document.getElementById('tries');
const nameInput = document.getElementById('username');
const usernameDisplay = document.getElementById('user');
const correctDisplay = document.getElementById('correct');
const failureDisplay = document.getElementById('failure');
const form = document.getElementById('form');
const cards = document.querySelectorAll('.flipCard');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    usernameDisplay.textContent = nameInput.value;
    correctDisplay.textContent = `Correct Guesses: ${correct}`;
    failureDisplay.textContent = `Failure Attempts: ${failure} | ${parseInt(limitInput.value)}`;
    
});

cards.forEach(card => {
    card.addEventListener('click', () => {
        if (lockCard || card.classList.contains('matched') || card === firstCard) return;
        card.classList.add('flipped');
        setTimeout(() => {
            if (!card.classList.contains('matched')) {
                card.classList.remove('flipped');
                if (firstCard === card) firstCard = null;
                if (secondCard === card) secondCard = null;
                flippedCards = flippedCards.filter(c => c !== card);
            }
        }, 5000);
        if (!firstCard) {
            firstCard = card;
            return;
        }
        secondCard = card;
        lockCard = true;
        checkCards();
    });
});

function checkCards() {
    const firstImg = firstCard.querySelector('.cardBack img').src;
    const secondImg = secondCard.querySelector('.cardBack img').src;

    if (firstImg === secondImg) {
        firstCard.classList.add('matched');
        secondCard.classList.add('matched');
        correct++;
        correctDisplay.textContent = `Correct Guesses: ${correct}`;
        resetCards();
        checkGame();
    } else {
        failure++;
        failureDisplay.textContent = `Failure Attempts: ${failure} | ${parseInt(limitInput.value)}`;
        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            resetCards();
            checkGame();
        }, 1000);
    }
}

function resetCards() {
    firstCard = null;
    secondCard = null;
    lockCard = false;
}

function checkGame() {
    if (correct === 6) {
        alert('Congrats, You Won!');
        gameOver = true;
    } else if (failure >= limitInput.value) {
        alert('Maximum tries reached.');
        gameOver = true;
    }
}

function resetGame() {
    cards.forEach(card => {
        card.classList.remove('flipped', 'matched');
    });
    resetCards()
    value1 = 0;
    value2 = 0;
    correct = 0;
    failure = 0;
    flippedCards = [];
    gameOver = false;
    limitInput.value = 3;
    nameInput.value = '';
    usernameDisplay.textContent = "";
    correctDisplay.textContent = "Correct Guesses: 0";
    failureDisplay.textContent = "Failure Attempts: 0 | 0";

    let containers = document.querySelectorAll('.container');
    let parent = containers[0].parentNode;
    parent.removeChild(containers[0]);
    parent.appendChild(containers[0]);
}