import React, { useState } from "react";

const App = () => {
  const [students, setStudents] = useState([
    { name: "Abhiram", subject: "Math", marks: 85 },
    { name: "Ravi", subject: "Science", marks: 72 },
    { name: "Anu", subject: "English", marks: 90 },
    { name: "Priya", subject: "Math", marks: 65 },
    { name: "Kiran", subject: "Science", marks: 80 },
  ]);

  const [sortOrder, setSortOrder] = useState("asc");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [minMarks, setMinMarks] = useState("");
  const [maxMarks, setMaxMarks] = useState("");

  // Sort by marks with toggle
  const sortByMarks = () => {
    const sorted = [...students].sort((a, b) =>
      sortOrder === "asc" ? a.marks - b.marks : b.marks - a.marks
    );
    setStudents(sorted);
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  // Filtering logic
  const filteredStudents = students.filter((s) => {
    const matchesSubject = subjectFilter
      ? s.subject.toLowerCase() === subjectFilter.toLowerCase()
      : true;
    const matchesMarks =
      (minMarks === "" || s.marks >= Number(minMarks)) &&
      (maxMarks === "" || s.marks <= Number(maxMarks));
    return matchesSubject && matchesMarks;
  });

  return (
    <div style={{ textAlign: "center", marginTop: "40px", fontFamily: "Arial" }}>
      <h2>🎓 Student Marks Table</h2>

      {/* Filters */}
      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Filter by subject"
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="number"
          placeholder="Min marks"
          value={minMarks}
          onChange={(e) => setMinMarks(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="number"
          placeholder="Max marks"
          value={maxMarks}
          onChange={(e) => setMaxMarks(e.target.value)}
          style={{ marginRight: "10px" }}
        />
      </div>

      {/* Table */}
      <table
        border="1"
        cellPadding="10"
        style={{ margin: "auto", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Subject</th>
            <th
              onClick={sortByMarks}
              style={{ cursor: "pointer", background: "#e0f7fa" }}
            >
              Marks {sortOrder === "asc" ? "↑" : "↓"}
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student, index) => (
              <tr key={index}>
                <td>{student.name}</td>
                <td>{student.subject}</td>
                <td>{student.marks}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No records found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default App;