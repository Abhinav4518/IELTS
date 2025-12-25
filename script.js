// 1. Data Source (Simulating a JSON response)
const studentData = {
    studentId: "ST-2025-001",
    overallScore: 7.5, // Change this to test feedback logic
    skills: [
        { name: "Pronunciation", score: 8.0 }, // >=8 Excellent
        { name: "Fluency", score: 6.5 },       // 6-7 Good
        { name: "Vocabulary", score: 5.0 },    // <6 Needs Improvement
        { name: "Grammar", score: 7.0 }
    ]
};

// 2. Feedback Logic Function
function getFeedback(score) {
    if (score >= 8) {
        return { 
            text: "Excellent performance with strong control.", 
            color: "#2ecc71" // Green
        };
    } else if (score >= 6) {
        return { 
            text: "Good performance with minor inaccuracies.", 
            color: "#f1c40f" // Yellow/Orange
        };
    } else {
        return { 
            text: "Needs improvement. Focus on basics.", 
            color: "#e74c3c" // Red
        };
    }
}

// 3. Render Function
function renderReport() {
    // Set Student Details
    document.getElementById("student-id").textContent = studentData.studentId;
    document.getElementById("overall-score").textContent = studentData.overallScore;

    const skillsContainer = document.getElementById("skills-list");
    const feedbackContainer = document.getElementById("feedback-content");

    // Clear previous content (if re-rendering)
    skillsContainer.innerHTML = '';
    feedbackContainer.innerHTML = '';

    // Loop through skills to generate Bars and Feedback
    studentData.skills.forEach(skill => {
        const feedback = getFeedback(skill.score);

        // A. Generate Progress Bar HTML
        const skillHtml = `
            <div class="skill-item">
                <div class="skill-header">
                    <span>${skill.name}</span>
                    <span>${skill.score}/9</span>
                </div>
                <div class="progress-track">
                    <div class="progress-fill" style="width: ${(skill.score / 9) * 100}%; background-color: ${feedback.color};"></div>
                </div>
            </div>
        `;
        skillsContainer.innerHTML += skillHtml;

        // B. Generate Feedback Card HTML
        const feedbackHtml = `
            <div class="feedback-card" style="border-left-color: ${feedback.color}">
                <span class="feedback-title">${skill.name} (${skill.score})</span>
                <p>${feedback.text}</p>
            </div>
        `;
        feedbackContainer.innerHTML += feedbackHtml;
    });
}

// Initialize the report on page load
document.addEventListener('DOMContentLoaded', renderReport);