const startButton = document.getElementById("startButton");

startButton.addEventListener("click", function () {
    const description = document.querySelector(".description");

    description.textContent =
        "Welcome! LYRA is ready to begin your language learning journey.";

    startButton.textContent = "Welcome to LYRA";
});
