import React from "react";
import SummaryCards from "./SummaryCards";
import SubjectAnalysis from "./SubjectAnalysis";
import DistributionChart from "./DistributionChart";
import results from "../data/results.json";

function RoleDashboard({ user, onLogout }) {

  return (
    <div>
      <div className="top-bar">
        <h3>Logged in as: {user.role}</h3>
        <button onClick={onLogout}>Logout</button>
      </div>

      {user.role === "faculty" && (
        <>
          <SummaryCards data={results} />
          <DistributionChart data={results} />
        </>
      )}

      {user.role === "hod" && (
        <>
          <SummaryCards data={results} />
          <SubjectAnalysis data={results} />
        </>
      )}

      {user.role === "student" && (
        <>
          <DistributionChart data={results} />
        </>
      )}
    </div>
  );
}

export default RoleDashboard;