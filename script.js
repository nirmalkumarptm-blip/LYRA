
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
                   message: "I am learning Hindi only for speaking. My spoken answer is: " + answer +
". Analyse my answer carefully. First identify whether it is correct or incorrect. If correct, appreciate me. If incorrect, identify the exact mistake and provide the correct Hindi sentence in Hinglish (English letters only). Explain why it is wrong in simple Thanglish (Tamil written using English letters). Give the Tamil meaning in Thanglish. Never use Devanagari script. Keep these sections: YOUR ANSWER, CORRECTION, TAMIL MEANING, LYRA'S TIP. Finally, ask me to repeat the corrected sentence."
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

       renderLyraFeedback(result, answer, data.reply);

        speakLyra(data.reply);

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


function renderLyraFeedback(container, answer, reply) {

    container.innerHTML = "";

    const sections = [
        "YOUR ANSWER",
        "CORRECTION",
        "TAMIL MEANING",
        "LYRA'S TIP"
    ];

    const card = document.createElement("div");
    card.className = "lyra-feedback";

    const title = document.createElement("h2");
    title.textContent = "LYRA – Your Hindi Teacher";
    card.appendChild(title);

    const answerCard = document.createElement("div");
    answerCard.className = "feedback-card";

    const answerHeading = document.createElement("h3");
    answerHeading.textContent = "YOUR ANSWER";

    const answerText = document.createElement("p");
    const answerMatch = reply.match(
    /YOUR ANSWER\s*:?\s*([\s\S]*?)(?=CORRECTION|$)/i
);

answerText.textContent = answerMatch
    ? answerMatch[1].trim()
    : answer;

    answerCard.append(answerHeading, answerText);
    card.appendChild(answerCard);

    sections.slice(1).forEach(section => {

        const regex = new RegExp(
            section.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
            "\\s*:?\\s*([\\s\\S]*?)(?=" +
            sections.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") +
            "|$)",
            "i"
        );

        const match = reply.match(regex);

        const feedbackCard = document.createElement("div");
        feedbackCard.className = "feedback-card";

        const heading = document.createElement("h3");
        heading.textContent = section;

        const content = document.createElement("p");
        content.textContent = match ? match[1].trim() : "Not provided";

        feedbackCard.append(heading, content);
        card.appendChild(feedbackCard);
    });

    
    const voiceButton = document.createElement("button");
    voiceButton.textContent = "Listen to LYRA";

    voiceButton.onclick = function () {
        speakLyra(
            "Your answer is " + answer + ". " + reply
        );
    };

    card.appendChild(voiceButton);


    container.appendChild(card);
}


// LYRA FEMALE VOICE FEEDBACK

function speakLyra(text) {

    if (!("speechSynthesis" in window)) {
        alert("Voice support is not available in this browser.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    const voices = window.speechSynthesis.getVoices();

    const femaleVoice = voices.find(voice =>
        /female|zira|samantha|aria|heera|google.*english.*india/i.test(voice.name)
    );

    if (femaleVoice) {
        speech.voice = femaleVoice;
    }

    speech.lang = "en-IN";
    speech.rate = 0.9;
    speech.pitch = 1.15;

    window.speechSynthesis.speak(speech);
}


// LYRA TEXT CHAT CONNECTION

async function sendLyraMessage() {

    const input = document.getElementById("lyraTextInput");
    const chat = document.getElementById("lyraChatMessages");

    const message = input.value.trim();

    if (!message) return;

    // Display user message
    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = message;

    chat.appendChild(userMessage);

    input.value = "";

    // Show loading message
    const loading = document.createElement("div");
    loading.className = "lyra-message";
    loading.textContent = "LYRA is thinking...";

    chat.appendChild(loading);
    chat.scrollTop = chat.scrollHeight;

    try {

        const response = await fetch(
            "https://lyra-ai-teacher.nirmalkumarptm.workers.dev/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: message
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.details || data.error || "Connection failed"
            );
        }

        loading.textContent = data.reply;

        chat.scrollTop = chat.scrollHeight;

    } catch (error) {

        loading.textContent =
            "LYRA connection error: " + error.message;

    }
}


// SEND MESSAGE USING ENTER KEY

document.addEventListener("DOMContentLoaded", function () {

    const input = document.getElementById("lyraTextInput");

    if (input) {
        input.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                event.preventDefault();
                sendLyraMessage();
            }

        });
    }

});
