import React from "react";

function SummaryCards({ data }) {
  const subjects = ["Math", "Physics", "Chemistry"];

  const totalStudents = data.length;

  const calculateAverage = () => {
    let total = 0;
    let count = 0;

    data.forEach(student => {
      subjects.forEach(sub => {
        total += student[sub];
        count++;
      });
    });

    return (total / count).toFixed(2);
  };

  const calculatePassPercentage = () => {
    const passed = data.filter(student =>
      subjects.every(sub => student[sub] >= 40)
    );
    return ((passed.length / totalStudents) * 100).toFixed(2);
  };

  return (
    <div className="card-container">
      <div className="card">
        <h3>Total Students</h3>
        <p>{totalStudents}</p>
      </div>

      <div className="card">
        <h3>Class Average</h3>
        <p>{calculateAverage()}</p>
      </div>

      <div className="card">
        <h3>Pass Percentage</h3>
        <p>{calculatePassPercentage()}%</p>
      </div>
    </div>
  );
}

export default SummaryCards;