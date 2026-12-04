
const startButton = document.getElementById("startButton");

const welcomeScreen = document.getElementById("welcomeScreen");
const dashboard = document.getElementById("dashboard");

startButton.addEventListener("click", function () {

    welcomeScreen.style.display = "none";

    dashboard.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


function selectLanguage(language) {

    if (language === "Hindi") {
        alert("Welcome to Hindi Speaking Course with LYRA!");
    } else {
        alert(language + " course will be available soon!");
    }

}
