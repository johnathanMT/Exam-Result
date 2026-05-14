## 🧮 Calculation Logic & Methodology

This application implements a precise grading system based on the **Myanmar Grade 12 (Matriculation) Examination standards**. The logic is encapsulated in `script.js` and evaluates student performance based on total marks, percentage, and subject-specific distinction criteria.

### 📐 Grading Criteria

The system evaluates results using the following parameters:

#### 1. Passing Requirement
A student must score a minimum of **40 marks** in every subject to be considered "PASSED".
* **Passed:** Marks $\ge 40$ in all subjects.
* **Failed:** Marks $< 40$ in any single subject.

#### 2. Distinction (D) Calculation
Distinctions are awarded per subject based on specific high-score thresholds. Unlike standard percentage-based grading, this system uses the following medical and engineering-stream criteria:

| Subject | Distinction Threshold |
| :--- | :--- |
| Myanmar | 75 Marks |
| English | 75 Marks |
| Mathematics | 80 Marks |
| Chemistry | 80 Marks |
| Physics | 80 Marks |
| Biology | 80 Marks |

#### 3. Overall Grade Result
The overall status is determined by the count of distinctions (D):
* **Failed:** If any subject score is $< 40$.
* **Passed:** If all subjects are $\ge 40$ but no subject hits the distinction threshold.
* **[n]D:** If all subjects are passed and 'n' number of subjects hit their respective distinction thresholds (e.g., **6D, 4D, 1D**).

---

### 💻 Implementation Details (JavaScript)

The calculation follows a linear algorithmic approach:

1.  **Data Structuring:** Input values are mapped into an array of objects containing `id`, `name`, `marks`, and `distMark`.
2.  **Validation:** `parseFloat()` with a fallback to `0` handles empty or non-numeric inputs.
3.  **Iteration:** A `forEach` loop calculates the cumulative **Total Marks** and simultaneously flags the `hasFailedAnySubject` boolean if any mark is $< 40$.
4.  **Percentage Formula:**
    $$\text{Percentage} = \left( \frac{\sum \text{Obtained Marks}}{\sum \text{Possible Marks}} \right) \times 100$$
5.  **DOM Manipulation:** Results are dynamically rendered, and the UI provides a smooth scroll to the results section using `.scrollIntoView()`.

---

### 📸 Application Preview
![Exam Result Calculator Screenshot]

<img width="677" height="517" alt="Exam Result Calculator_4D_Page2" src="https://github.com/user-attachments/assets/98547bde-ec43-43a2-9ee8-6fd00171868e" />
<img width="711" height="724" alt="Exam Result Calculator_4D_Page1" src="https://github.com/user-attachments/assets/0329c6e3-1ee9-42f5-ba18-f1cabbfdd196" />
<img width="662" height="510" alt="Exam Result Calculator_Fail_Page2" src="https://github.com/user-attachments/assets/c187d9db-5cc7-4bc7-997f-6c12b7ce587c" />
<img width="706" height="721" alt="Exam Result Calculator_Fail_Page1" src="https://github.com/user-attachments/assets/31f4317d-46d7-4447-a2ff-3feb5696225b" />
