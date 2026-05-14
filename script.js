// --- Logic function for Exam Result Calculation ---

const calculateResult = () => {
    // 1. Get input elements by ID
    const mmInput = document.getElementById('mm');
    const engInput = document.getElementById('eng');
    const mathInput = document.getElementById('math');
    const chemInput = document.getElementById('chem');
    const physInput = document.getElementById('phys');
    const bioInput = document.getElementById('bio');

    // 2. Parse input values to numbers, handle empty inputs as 0
    // We use standard subject data structures
    const subjectsData = [
        { id: 'mm',   name: 'Myanmar',     marks: parseFloat(mmInput.value) || 0,   distMark: 75 },
        { id: 'eng',  name: 'English',     marks: parseFloat(engInput.value) || 0,  distMark: 75 },
        { id: 'math', name: 'Mathematics', marks: parseFloat(mathInput.value) || 0, distMark: 80 },
        { id: 'chem', name: 'Chemistry',   marks: parseFloat(chemInput.value) || 0, distMark: 80 },
        { id: 'phys', name: 'Physics',     marks: parseFloat(physInput.value) || 0, distMark: 80 },
        { id: 'bio',  name: 'Biology',     marks: parseFloat(bioInput.value) || 0,  distMark: 80 }
    ];

    // 3. Select DOM elements to update
    const totalMarksEl = document.getElementById('totalMarks');
    const percentageEl = document.getElementById('percentage');
    const overallStatusEl = document.getElementById('overallStatus');
    const statusBox = document.getElementById('statusBox');
    const analysisList = document.getElementById('analysisList');
    const resultDisplay = document.getElementById('resultDisplay');

    // Hide previous list
    analysisList.innerHTML = '';

    // 4. Initialize variables
    const PASSING_MARK = 40;
    let totalMarks = 0;
    let hasFailedAnySubject = false;
    let distinctions = [];

    // 5. Loop through each subject to calculate total and check pass/fail/distinction
    subjectsData.forEach(subject => {
        totalMarks += subject.marks;

        let statusText = '';
        let statusClass = '';

        // Check Distinction
        if (subject.marks >= subject.distMark) {
            statusText = '<span class="distinction-text">Distinction</span>';
            statusClass = 'distinction';
            distinctions.push(subject.name);
        }
        
        // Check Fail
        if (subject.marks < PASSING_MARK) {
            statusText = '<span class="fail-text">(Failed)</span>';
            hasFailedAnySubject = true;
        }

        // Add to detailed analysis list
        const listItem = document.createElement('li');
        if (statusClass) listItem.classList.add(statusClass);
        listItem.innerHTML = `
            <span class="sub-name">${subject.name}</span>
            <span class="sub-marks">${subject.marks.toFixed(2)} ${statusText}</span>
        `;
        analysisList.appendChild(listItem);
    });

    // 6. Overall Result Calculation
    const totalPossibleMarks = subjectsData.length * 100;
    const percentage = (totalMarks / totalPossibleMarks) * 100;

    // 7. Determine Grade based on distinction counts and overall pass status
    let gradeText = '';
    if (hasFailedAnySubject) {
        gradeText = 'FAILED';
        statusBox.className = 'summary-item overall-status status-fail';
    } else {
        const distinctionCount = distinctions.length;
        if (distinctionCount === 0) { gradeText = 'PASSED'; }
        else { gradeText = `${distinctionCount}D`; } // Example: 3D, 2D
        statusBox.className = 'summary-item overall-status status-pass';
    }

    // 8. Update DOM elements with calculated results
    totalMarksEl.innerText = totalMarks.toFixed(2);
    percentageEl.innerText = `${percentage.toFixed(2)}%`;
    overallStatusEl.innerText = gradeText;

    // 9. Show the result display area
    resultDisplay.classList.remove('hidden');
    // Scroll down to the result automatically
    resultDisplay.scrollIntoView({ behavior: 'smooth' });
};

// --- Function to Reset the form ---
const resetForm = () => {
    document.getElementById('resultForm').reset(); // Reset inputs
    const resultDisplay = document.getElementById('resultDisplay');
    resultDisplay.classList.add('hidden'); // Hide results
};
