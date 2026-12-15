console.log("Junker Dungeon Crawler Successfully Loaded...");

const startButton = document.getElementById("start-button");

if (startButton) {

    startButton.addEventListener("click", function() {

        console.log("Start button clicked!");

        window.location.href = "world.html";

    });

} else {
    console.error("Start button not found!");
}