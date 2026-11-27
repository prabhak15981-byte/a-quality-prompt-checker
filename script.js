
// Five prompt components and their keywords.
// Keyword matching is case-sensitive.

const components = [
    {
        name: "Role",
        keywords: [
            "Act as",
            "You are",
            "As a teacher",
            "As an expert",
            "As a tutor",
            "As a developer"
        ],
        suggestion: "Add a role, such as: Act as a teacher."
    },

    {
        name: "Task",
        keywords: [
            "Explain",
            "Write",
            "Create",
            "Generate",
            "Summarize",
            "Compare",
            "Describe",
            "Analyze"
        ],
        suggestion: "Clearly mention the task, such as: Explain the topic."
    },

    {
        name: "Context",
        keywords: [
            "Context:",
            "Background:",
            "For students",
            "For a college student",
            "For beginners",
            "I am a",
            "Assume that"
        ],
        suggestion: "Provide background information or target audience."
    },

    {
        name: "Constraints",
        keywords: [
            "Under ",
            "Less than",
            "Maximum",
            "Minimum",
            "Do not",
            "Don't",
            "Avoid",
            "Must",
            "Should",
            "Use simple language",
            "Keep it"
        ],
        suggestion: "Add rules such as: Keep it under 200 words."
    },

    {
        name: "Output Format",
        keywords: [
            "Bullet points",
            "Numbered list",
            "Table",
            "Paragraph",
            "JSON",
            "Format:",
            "Step-by-step",
            "Headings",
            "Outline",
            "As a list"
        ],
        suggestion: "Specify the format, such as: Present the answer as bullet points."
    }
];

const samplePrompt =
    "Act as a biology teacher. Explain photosynthesis to a first-year college student. Use simple language, keep the answer under 200 words, and present the answer as bullet points.";

// Character counter
const promptInput = document.getElementById("promptInput");

promptInput.addEventListener("input", function() {
    document.getElementById("charCount").textContent =
        this.value.length + " characters";

    document.getElementById("error").textContent = "";
});

// Check Prompt button
document.getElementById("checkBtn").addEventListener("click", function() {

    const prompt = promptInput.value;

    // Validate empty input
    if (prompt.trim() === "") {
        document.getElementById("error").textContent =
            "Please enter a prompt before checking!";

        return;
    }

    document.getElementById("error").textContent = "";

    let totalScore = 0;
    let detectedCount = 0;

    let componentHTML = "";
    let suggestionHTML = "";

    // Check all five components
    components.forEach(function(component) {

        // Case-sensitive keyword detection
        const detected = component.keywords.some(function(keyword) {
            return prompt.includes(keyword);
        });

        if (detected) {
            totalScore += 20;
            detectedCount++;

            componentHTML += `
                <div class="component detected">
                    <span>✓ ${component.name}</span>
                    <strong>+20</strong>
                </div>
            `;

        } else {

            componentHTML += `
                <div class="component missing">
                    <span>✗ ${component.name}</span>
                    <strong>0 / 20</strong>
                </div>
            `;

            suggestionHTML += `
                <li>
                    <strong>${component.name}:</strong>
                    ${component.suggestion}
                </li>
            `;
        }
    });

    // Display score
    document.getElementById("score").textContent = totalScore;

    // Display rating
    let rating = "";

    if (totalScore === 100) {
        rating = "Excellent";
    } else if (totalScore === 80) {
        rating = "Very Good";
    } else if (totalScore === 60) {
        rating = "Good";
    } else if (totalScore === 40) {
        rating = "Average";
    } else {
        rating = "Needs Improvement";
    }

    document.getElementById("rating").textContent = rating;

    // Display progress percentage
    document.getElementById("percentage").textContent =
        totalScore + "%";

    // Animate progress bar
    const progressBar = document.getElementById("progressBar");

    progressBar.style.width = "0%";

    requestAnimationFrame(function() {
        requestAnimationFrame(function() {
            progressBar.style.width = totalScore + "%";
        });
    });

    // Display detected and missing components
    document.getElementById("componentList").innerHTML =
        componentHTML;

    // Display improvement suggestions
    if (suggestionHTML === "") {
        suggestionHTML =
            "<li>Excellent! Your prompt contains all five components.</li>";
    }

    document.getElementById("suggestionList").innerHTML =
        suggestionHTML;

    // Show analysis results
    document.getElementById("emptyState").hidden = true;
    document.getElementById("results").hidden = false;
});

// Load Sample Prompt button
document.getElementById("sampleBtn").addEventListener("click", function() {

    promptInput.value = samplePrompt;

    document.getElementById("charCount").textContent =
        samplePrompt.length + " characters";

    document.getElementById("error").textContent = "";
});

// Clear button
document.getElementById("clearBtn").addEventListener("click", function() {

    promptInput.value = "";

    document.getElementById("charCount").textContent =
        "0 characters";

    document.getElementById("score").textContent = "0";

    document.getElementById("rating").textContent = "";

    document.getElementById("percentage").textContent = "0%";

    document.getElementById("progressBar").style.width = "0%";

    document.getElementById("componentList").innerHTML = "";

    document.getElementById("suggestionList").innerHTML = "";

    document.getElementById("error").textContent = "";

    document.getElementById("results").hidden = true;

    document.getElementById("emptyState").hidden = false;
});
