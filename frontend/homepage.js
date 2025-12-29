
(function authGuard() {
    const token = localStorage.getItem("authToken");
    if (!token) {
        window.location.replace("login.html"); 
    }
})();

const welcomeName = document.getElementById('welcomeName');
const logoutBtn = document.getElementById('logoutBtn');

const continueSection = document.getElementById('continueSection');
const continueTopic = document.getElementById('continueTopic');
const continueProf = document.getElementById('continueProf');
const continueBtn = document.getElementById('continueBtn');
const startNewBtn = document.getElementById('startNewBtn');

const interestInput = document.getElementById('interestInput');
const startLearningBtn = document.getElementById('startLearningBtn');
const intentError = document.getElementById('intentError');

function formatPct(p) {
    return Math.round((p || 0) * 100) + '%';
}


(function initUser() {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user && user.username) {
        welcomeName.innerText = `Hi, ${user.username}`;
    }
})();


(function checkProgress() {
    const progress = JSON.parse(localStorage.getItem('userProgress') || 'null');
    if (progress && progress.last_topic) {
        continueSection.classList.remove('hidden');
        continueTopic.innerText = progress.last_topic;
        continueProf.innerText = `Proficiency: ${formatPct(progress.proficiency)}`;
    }
})();


continueBtn.addEventListener('click', () => {
    const progress = JSON.parse(localStorage.getItem('userProgress'));
    if (!progress) return;

    window.location.href =
        `game.html?topic=${encodeURIComponent(progress.last_topic)}&resume=1`;
});


startNewBtn.addEventListener('click', () => {
    continueSection.classList.add('hidden');
    interestInput.focus();
});


startLearningBtn.addEventListener('click', () => {
    const topic = interestInput.value.trim();
    intentError.textContent = '';

    if (!topic) {
        intentError.textContent = 'Please tell us what you’d like to learn.';
        return;
    }

    const progress = {
        subject: topic,
        proficiency: "moderate",
        stage: "new"
    };

    localStorage.setItem("userProgress", JSON.stringify(progress));

    window.location.href = "game.html";
});


logoutBtn.addEventListener("click", () => {

    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("userProgress");


    window.location.replace("login.html");
});