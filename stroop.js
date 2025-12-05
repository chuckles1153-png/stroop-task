// CONFIG — trial time limit
const TRIAL_DURATION = 3000; // 3 seconds

let trialEnded = false;

// List of words (you can change these)
const words = ["RED", "BLUE", "GREEN", "YELLOW"];
let currentWord = words[Math.floor(Math.random() * words.length)];

document.addEventListener("DOMContentLoaded", () => {
    const wordBox = document.getElementById("word");
    wordBox.textContent = currentWord;

    // capture keypress
    document.addEventListener("keydown", (e) => {
        if (trialEnded) return;

        const pressed = e.key.toUpperCase();
        const correct = currentWord[0];

        // send data back to Qualtrics
        window.parent.postMessage({
            type: "stroop_response",
            pressed: pressed,
            correct: correct,
            word: currentWord
        }, "*");

        endTrial();
    });

    // auto ending after timer
    setTimeout(() => {
        if (!trialEnded) endTrial();
    }, TRIAL_DURATION);
});

function endTrial() {
    trialEnded = true;

    // tell Qualtrics to move on
    window.parent.postMessage({ type: "stroop_end" }, "*");
}