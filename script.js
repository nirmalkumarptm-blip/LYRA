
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
