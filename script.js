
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


function speakHindi(text) {

    if (!("speechSynthesis" in window)) {
        alert("Voice is not supported in this browser.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "hi-IN";
    speech.rate = 0.85;
    speech.pitch = 1.1;

    const voices = window.speechSynthesis.getVoices();

    const hindiVoice = voices.find(voice =>
        voice.lang.toLowerCase().startsWith("hi")
    );

    if (hindiVoice) {
        speech.voice = hindiVoice;
    }

    window.speechSynthesis.speak(speech);
}


function startSpeakingPractice() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Speech recognition is not supported. Try Chrome.");
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "hi-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = function () {

    const result = document.getElementById("answerResult");

    result.textContent = "LYRA is listening... Speak in Hindi!";

};

   
recognition.onresult = async function (event) {

    const answer = event.results[0][0].transcript;
    const result = document.getElementById("answerResult");

    result.textContent = "LYRA is analysing your answer...";

    try {
        const response = await fetch(
            "https://lyra-ai-teacher.nirmalkumarptm.workers.dev/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: "My Hindi speaking answer is: " + answer +
                    ". Correct my Hindi grammar. Explain in simple Tamil and Thanglish. Give the correct sentence and ask me to repeat it."
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
    response.status + ": " +
    (data.details || data.error || "Unknown error")
);
        }

        result.textContent =
            "Your Answer: " + answer +
            "\n\nLYRA: " + data.reply;

    } catch (error) {
        result.textContent =
            "LYRA connection error: " + error.message;
    }
};

    recognition.onerror = function () {
        alert("Voice recognition failed. Please try again.");
    };

    recognition.start();
}
