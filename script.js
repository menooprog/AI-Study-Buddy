async function generateStudyGuide() {

    let topic = document.getElementById("topic").value;
    let result = document.getElementById("result");

    if (topic === "") {
        result.innerHTML = "Please enter a topic first!";
        return;
    }

    result.innerHTML = "🤖 AI is creating your study guide...";

    let prompt = `
You are an AI Study Buddy.

Explain the topic below to a beginner.

Topic: ${topic}

Give:
1. Simple explanation
2. Five key points
3. One easy example
4. Three quiz questions
5. Short summary

Keep everything simple and easy to understand.
`;

    result.innerHTML = `
        <h2>📚 Study Guide</h2>
        <p><b>Topic:</b> ${topic}</p>

        <h3>📖 Explanation</h3>
        <p>${prompt}</p>

        <h3>🔑 Key Points</h3>
        <p>The AI will generate important points about this topic.</p>

        <h3>🧠 Quiz</h3>
        <p>The AI will create questions to test your understanding.</p>
    `;
}
