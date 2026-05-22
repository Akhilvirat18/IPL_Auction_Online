require("dotenv").config();
const aiRating = require("./services/aiRating");

async function testOllama() {
    console.log("--- OLLAMA CONNECTION TEST ---");
    console.log(`Host: ${process.env.OLLAMA_HOST}`);
    console.log(`Model: ${process.env.OLLAMA_MODEL}`);

    const mockTeams = [
        {
            id: "test-team-1",
            name: "Test Warriors",
            playersAcquired: [
                { name: "Virat Kohli", role: "Batter", id: "p1" },
                { name: "Jasprit Bumrah", role: "Bowler", id: "p2" },
                { name: "MS Dhoni", role: "Wicketkeeper", id: "p3" }
            ]
        }
    ];

    console.log("\n1. Testing Squad Selection...");
    try {
        const selection = await aiRating.selectPlaying11AndImpact("Test Warriors", mockTeams[0].playersAcquired);
        console.log("✅ Selection Success!");
        console.log(JSON.stringify(selection, null, 2));
    } catch (err) {
        console.error("❌ Selection Failed:", err.message);
        if (err.message.includes("ECONNREFUSED")) {
            console.log("\n💡 TIP: Ensure your Ollama server is running and accessible at the OLLAMA_HOST URL.");
        }
    }

    console.log("\n2. Testing Squad Evaluation...");
    try {
        const evaluation = await aiRating.evaluateTeam({
            id: "test-team-1",
            teamName: "Test Warriors",
            playersAcquired: mockTeams[0].playersAcquired,
            playing11: ["Virat Kohli", "Jasprit Bumrah", "MS Dhoni"],
            impactPlayers: []
        });
        console.log("✅ Evaluation Success!");
        console.log(JSON.stringify(evaluation, null, 2));
    } catch (err) {
        console.error("❌ Evaluation Failed:", err.message);
    }
}

testOllama();
