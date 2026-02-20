import React from "react";

function SubjectAnalysis({ data }) {
  const subjects = ["Math", "Physics", "Chemistry"];

  const getSubjectAverage = (subject) => {
    const total = data.reduce((sum, student) => sum + student[subject], 0);
    return (total / data.length).toFixed(2);
  };

  return (
    <div className="analysis">
      <h2>Subject-wise Analysis</h2>
      {subjects.map(sub => (
        <div key={sub}>
          <strong>{sub}:</strong> Average Score = {getSubjectAverage(sub)}
        </div>
      ))}
    </div>
  );
}

export default SubjectAnalysis;