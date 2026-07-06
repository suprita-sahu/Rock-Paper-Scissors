// Initialize game scores
let playerScore = 0;
let computerScore = 0;

// Target UI Elements
const choiceButtons = document.querySelectorAll('.choice-btn');
const roundChoicesDisplay = document.getElementById('round-choices');
const roundWinnerDisplay = document.getElementById('round-winner');
const playerScoreDisplay = document.getElementById('player-score');
const computerScoreDisplay = document.getElementById('computer-score');
const resetButton = document.getElementById('reset-btn'); // Fixed the declaration here

// Dynamic computer decision routine
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Logic to check rules and evaluate round winner
function playRound(playerChoice) {
    const computerChoice = getComputerChoice();
    
    // Format text for choices display
    roundChoicesDisplay.innerText = `You chose ${capitalize(playerChoice)} vs Computer chose ${capitalize(computerChoice)}`;

    // 1. Check for a Tie
    if (playerChoice === computerChoice) {
        roundWinnerDisplay.innerText = "It's a Tie! 🤝";
        roundWinnerDisplay.style.color = "#6c757d";
        return;
    }

    // 2. Check for Player Win Scenarios
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        playerScore++;
        playerScoreDisplay.innerText = playerScore;
        roundWinnerDisplay.innerText = "You Win this round! 🎉";
        roundWinnerDisplay.style.color = "#28a745";
    } 
    // 3. Computer wins if it's not a tie or player win
    else {
        computerScore++;
        computerScoreDisplay.innerText = computerScore;
        roundWinnerDisplay.innerText = "Computer Wins this round! 🤖";
        roundWinnerDisplay.style.color = "#dc3545";
    }
}

// Capitalize first letter helper function
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Setup Event Listeners on player choice buttons
choiceButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Fallback to id if target elements inside button get clicked
        const selectedChoice = e.target.id || e.currentTarget.id;
        playRound(selectedChoice);
    });
});

// Reset functionality to clear layout and scores
resetButton.addEventListener('click', () => {
    playerScore = 0;
    computerScore = 0;
    playerScoreDisplay.innerText = '0';
    computerScoreDisplay.innerText = '0';
    roundChoicesDisplay.innerText = 'Make your move to start the game!';
    roundWinnerDisplay.innerText = '';
});