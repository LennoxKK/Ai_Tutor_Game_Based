const loader = document.getElementById("loader");
const gameContent = document.getElementById("gameContent");
const submitBtn = document.getElementById("submitBtn");
const errorBox = document.getElementById("errorBox");
const gameTitle = document.getElementById("gameTitle");


const progress = JSON.parse(localStorage.getItem("userProgress") || "null");
const subject = progress?.subject || "Unknown Subject";
const proficiency = progress?.proficiency || "moderate";


document.getElementById("subjectDisplay").innerText =
    "Subject: " + subject;

function showLoader() {
    loader.style.display = "flex";
    gameContent.style.display = "none";
}

function hideLoader() {
    loader.style.display = "none";
    gameContent.style.display = "block";
}

async function loadGame() {
    showLoader();
    gameTitle.innerText = "Generating Game...";
    errorBox.style.display = "none";

    try {
        const response = await fetch(
            "http://localhost:3000/api/game/generate",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    subject,
                    proficiency
                })
            }
        );

        if (!response.ok) {
            const err = await response.json();
            throw new Error(err.error || "Game generation failed");
        }

        const data = await response.json();

        gameTitle.innerText = data.game.title;
        renderGame(data.game);

    } catch (err) {
        gameTitle.innerText = "Error Loading Game";
        errorBox.innerText = err.message;
        errorBox.style.display = "block";

    } finally {
        hideLoader();
    }
}

function renderGame(game) {
    gameContent.innerHTML = `
        <p><strong>Story:</strong> ${game.storyline}</p>

        <h4>Objectives</h4>
        <ul>
            ${game.objectives.map(o => `<li>${o}</li>`).join("")}
        </ul>

        <h4>Actions</h4>
        <ul>
            ${game.playerActions.map(a => `<li>${a}</li>`).join("")}
        </ul>
    `;
}

submitBtn.addEventListener("click", () => {
    document.getElementById("resultMsg").innerText =
        "✔ Game completed. Preparing next challenge...";
});


document.addEventListener("DOMContentLoaded", loadGame);
