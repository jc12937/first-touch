let quiz = document.querySelector("#position-quiz");
let resultTitle = document.querySelector("#result-title");
let resultDescription = document.querySelector("#result-description");

function findPosition(event) {
    event.preventDefault();

    let answers = document.querySelectorAll("input[type='radio']:checked");

    let scores = {
        setter: 0,
        outside: 0,
        opposite: 0,
        middle: 0,
        libero: 0
    };

    for (let i = 0; i < answers.length; i++) {
        scores[answers[i].value]++;
    }

    let position = "setter";

    for (let role in scores) {
        if (scores[role] > scores[position]) {
            position = role;
        }
    }

    if (position === "setter") {
        resultTitle.textContent = "Setter";
        resultDescription.textContent = "You enjoy organizing plays and creating opportunities for your teammates.";
    } else if (position === "outside") {
        resultTitle.textContent = "Outside Hitter";
        resultDescription.textContent = "You enjoy attacking, passing, and contributing across the court.";
    } else if (position === "opposite") {
        resultTitle.textContent = "Opposite Hitter";
        resultDescription.textContent = "You enjoy offensive plays and attacking from the right side.";
    } else if (position === "middle") {
        resultTitle.textContent = "Middle Blocker";
        resultDescription.textContent = "You enjoy blocking and quick attacks at the net.";
    } else {
        resultTitle.textContent = "Libero";
        resultDescription.textContent = "You enjoy defending, receiving, and keeping the ball in play.";
    }
    
    resultTitle.style.fontWeight = "bold";
    resultTitle.style.color = "#FFFFFF";
    resultTitle.style.fontSize = "40px";
}

quiz.addEventListener("submit", findPosition);