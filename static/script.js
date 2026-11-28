
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function () {

    const topic = document.getElementById("topic").value.trim();
    const language = document.getElementById("language").value;
    const level = document.getElementById("level").value;
    const learningStyle = document.getElementById("learningStyle").value;

    if (topic === "") {
        alert("Please enter a topic you want to learn!");
        return;
    }

    const workspace = document.getElementById("learningWorkspace");

    document.getElementById("workspaceTitle").textContent =
        "Let's Learn: " + topic;

    document.getElementById("workspaceDetails").textContent =
        "Language: " + language +
        " | Level: " + level +
        " | Learning Style: " + learningStyle;

    workspace.hidden = false;

    workspace.scrollIntoView({
        behavior: "smooth"
    });

});
