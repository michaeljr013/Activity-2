function startGame() {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    let guess = 0;
    let attempts = 0;

    alert("Welcome to the Number Guessing Game!\nGuess a number between 1 and 100.");

    while (guess !== randomNumber) {
        guess = parseInt(prompt("Enter your guess:"));
        attempts++;

        if (isNaN(guess)) {
            alert("Please enter a valid number!");
        } else if (guess < randomNumber) {
            alert("Too low! Try again.");
        } else if (guess > randomNumber) {
            alert("Too high! Try again.");
        } else {
            alert(`🎉 Congratulations! You guessed the number ${randomNumber} in ${attempts} attempts!`);
        }
    }
}
