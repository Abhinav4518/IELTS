# Student Assessment Report Page

This project is a functional frontend prototype of a Student Speaking Assessment Report page, similar to platforms like SpeechAce or IELTS. It dynamically displays student scores, skill breakdowns, and automated feedback based on performance data.

## 🚀 How to Run the Project
Since this project uses vanilla HTML, CSS, and JavaScript, no complex installation or server setup is required.

1. Clone or download this repository.
2. Navigate to the project folder.
3. Open the `index.html` file in any modern web browser (Chrome, Firefox, Edge).

## 📂 Project Structure
* **index.html**: The main HTML structure of the report card.
* **style.css**: Custom styling for the layout, progress bars, and responsive design.
* **script.js**: Handles the data storage, score rendering, and feedback logic.

## 💾 Where Scores are Stored
As per **Option 1** of the assignment requirements, the data is stored in an **in-memory JSON object** within the `script.js` file.

* **Location:** `script.js`
* **Variable Name:** `const studentData`
* **Structure:**
    ```javascript
    const studentData = {
        studentId: "ST-2025-001",
        overallScore: 7.5,
        skills: [
            { name: "Pronunciation", score: 8.0 },
            { name: "Fluency", score: 6.5 },
            ...
        ]
    };
    ```
* To test different scenarios, you can manually modify the values in this object and refresh the `index.html` page.

## 🧠 How Feedback Logic Works
The feedback system is automated using JavaScript. It evaluates the numeric score of each skill and assigns a specific message and color code based on the following conditions:

| Score Range | Performance Level | Visual Color | Feedback Message |
| :--- | :--- | :--- | :--- |
| **Score ≥ 8** | Excellent | 🟢 Green | "Excellent performance with strong control." |
| **6 ≤ Score < 8** | Good | 🟡 Yellow | "Good performance with minor inaccuracies." |
| **Score < 6** | Needs Improvement | 🔴 Red | "Needs improvement. Focus on basics." |

This logic is implemented in the `getFeedback(score)` function inside `script.js`.

## 🛠️ Tech Stack
* **HTML5**: Semantic structure.
* **CSS3**: Flexbox/Grid layout and CSS-based progress bars (no external chart libraries used).
* **JavaScript (ES6)**: DOM manipulation and logic.

---
**Submission for Full Stack Development Assessment**