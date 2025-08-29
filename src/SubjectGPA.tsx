// src/SubjectGPA.tsx
import { useState } from "react";

type Grade = "A" | "B+" | "B" | "C+" | "C" | "D+" | "D" | "F" | "W";

interface Subject {
  name: string;
  grade: Grade;
}

const gradePoint: Record<Grade, number> = {
  "A": 4.0,
  "B+": 3.5,
  "B": 3.0,
  "C+": 2.5,
  "C": 2.0,
  "D+": 1.5,
  "D": 1.0,
  "F": 0.0,
  "W": 0.0,
};

function SubjectGPA() {
  const [subjectName, setSubjectName] = useState("");
  const [subjectGrade, setSubjectGrade] = useState<Grade>("A");
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);

  const addSubject = () => {
    if (!subjectName.trim()) return;
    setSubjects([...subjects, { name: subjectName, grade: subjectGrade }]);
    setSubjectName("");
  };

  const deleteSubject = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index));
  };

  const calculateGPA = () => {
    const totalPoints = subjects.reduce((sum, sub) => sum + gradePoint[sub.grade], 0);
    const count = subjects.filter(sub => sub.grade !== "W").length;
    if (count === 0) return setGpa(0);
    setGpa(totalPoints / count);
  };

  return (
    <div className="container">
      <h1>GPA Calculator</h1>

      <div className="input-area">
        <input
          type="text"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
          placeholder="ชื่อวิชา"
        />
        <select
          value={subjectGrade}
          onChange={(e) => setSubjectGrade(e.target.value as Grade)}
        >
          {["A", "B+", "B", "C+", "C", "D+", "D", "F", "W"].map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <button className="add-btn" onClick={addSubject}>เพิ่ม</button>
      </div>

      <ul>
        {subjects.map((sub, index) => (
          <li key={index}>
            <span className={sub.grade === "F" ? "f-grade" : ""}>
              {sub.name} - {sub.grade}
            </span>
            <button className="delete-btn" onClick={() => deleteSubject(index)}>ลบ</button>
          </li>
        ))}
      </ul>

      <button className="calc-btn" onClick={calculateGPA}>คำนวณ GPA</button>
      {gpa !== null && <div className="gpa-display">GPA: {gpa.toFixed(2)}</div>}
    </div>
  );
}

export default SubjectGPA;
