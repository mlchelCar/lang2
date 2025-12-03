// Deck data - in a real app, this would come from a database or API
const decks = {
    'harry-potter': [
        { front: "The cat didn't move.", back: "Le chat ne bouge pas." },
        { front: "Nothing like this man had ever been seen.", back: "On n'avait jamais vu un homme comme lui." },
        { front: "The snake nodded vigorously.", back: "Le serpent hocha vigoureusement la tête." },
        { front: "The door swung open at once.", back: "La porte s'ouvrit aussitôt." },
        { front: "Harry felt a sudden warmth in his chest.", back: "Harry sentit une chaleur soudaine dans sa poitrine." },
        { front: "The hat shouted, \"Gryffindor!\"", back: "Le choixpeau cria : « Gryffondor ! »" },
        { front: "The stairs began to move again.", back: "Les escaliers se mirent encore à bouger." },
        { front: "Ron turned very pale.", back: "Ron devint très pâle." },
        { front: "The keys fluttered wildly.", back: "Les clés voletèrent furieusement." },
        { front: "The mirror showed his parents.", back: "Le miroir montra ses parents." }
    ]
};

let currentCards = [];
let currentCardIndex = 0;
let isFlipped = false;

// DOM elements
const menuScreen = document.getElementById('menu-screen');
const studyScreen = document.getElementById('study-screen');
const deckButtons = document.querySelectorAll('.deck-card');
const backButton = document.getElementById('back-button');
const cardElement = document.getElementById('card');
const cardFrontText = document.getElementById('card-front-text');
const cardBackText = document.getElementById('card-back-text');
const currentCardSpan = document.getElementById('current-card');
const totalCardsSpan = document.getElementById('total-cards');
const ratingButtons = document.querySelectorAll('.rating-btn');
const ratingButtonsContainer = document.getElementById('rating-buttons');

// Deck selection handler
deckButtons.forEach(button => {
    button.addEventListener('click', () => {
        const deckId = button.dataset.deck;
        selectDeck(deckId);
    });
});

// Back button handler
backButton.addEventListener('click', () => {
    showMenu();
});

function selectDeck(deckId) {
    if (decks[deckId]) {
        currentCards = decks[deckId];
        currentCardIndex = 0;
        isFlipped = false;
        
        // Update UI
        totalCardsSpan.textContent = currentCards.length;
        loadCard(currentCardIndex);
        
        // Switch screens
        menuScreen.style.display = 'none';
        studyScreen.style.display = 'flex';
    }
}

function showMenu() {
    // Stop any ongoing speech
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
    }
    
    menuScreen.style.display = 'flex';
    studyScreen.style.display = 'none';
}

// Function to speak French text
function speakText(text) {
    // Stop any ongoing speech
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR'; // French language
    utterance.rate = 0.9; // Slightly slower for better comprehension
    utterance.pitch = 1;
    utterance.volume = 1;
    
    window.speechSynthesis.speak(utterance);
}

// Card flip on click
cardElement.addEventListener('click', () => {
    if (!isFlipped) {
        cardElement.classList.add('flipped');
        isFlipped = true;
        // Show rating buttons after flip
        ratingButtonsContainer.classList.add('visible');
        // Speak the French text
        const currentCard = currentCards[currentCardIndex];
        speakText(currentCard.back);
    }
});

// Rating button handlers
ratingButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        if (isFlipped) {
            const rating = e.currentTarget.dataset.rating;
            handleRating(rating);
        }
    });
});

function loadCard(index) {
    if (index >= 0 && index < currentCards.length) {
        // Stop any ongoing speech
        if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
        }
        
        const card = currentCards[index];
        cardFrontText.textContent = card.front;
        cardBackText.textContent = card.back;
        currentCardSpan.textContent = index + 1;
        
        // Reset card state
        cardElement.classList.remove('flipped');
        isFlipped = false;
        
        // Hide rating buttons
        ratingButtonsContainer.classList.remove('visible');
    }
}

function handleRating(rating) {
    console.log(`Card rated as: ${rating}`);
    
    // Move to next card
    currentCardIndex++;
    
    if (currentCardIndex < currentCards.length) {
        // Small delay for better UX
        setTimeout(() => {
            loadCard(currentCardIndex);
        }, 300);
    } else {
        // All cards completed
        setTimeout(() => {
            alert('Congratulations! You\'ve completed all cards!');
            // Reset to start
            currentCardIndex = 0;
            loadCard(currentCardIndex);
        }, 300);
    }
}
