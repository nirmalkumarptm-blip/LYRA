
const startButton = document.getElementById("startButton");

const welcomeScreen = document.getElementById("welcomeScreen");
const dashboard = document.getElementById("dashboard");
const hindiLesson = document.getElementById("hindiLesson");

startButton.addEventListener("click", function () {
    welcomeScreen.style.display = "none";
    dashboard.style.display = "block";
});

function selectLanguage(language) {
    if (language === "Hindi") {
        dashboard.style.display = "none";
        hindiLesson.style.display = "block";
    } else {
        alert(language + " course will be available soon!");
    }
    window.scrollTo(0, 0);
}

function goBackDashboard() {
    hindiLesson.style.display = "none";
    dashboard.style.display = "block";
}

function startSpeakingPractice() {
    alert("LYRA speaking practice is coming next!");
}
