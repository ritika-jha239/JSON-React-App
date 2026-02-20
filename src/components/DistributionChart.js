import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function DistributionChart({ data }) {
  const formattedData = data.map(student => ({
    name: student.name,
    total: student.Math + student.Physics + student.Chemistry
  }));

  return (
    <div className="chart">
      <h2>Total Marks Distribution</h2>
      <BarChart width={500} height={300} data={formattedData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="total" fill="#8884d8" />
      </BarChart>
    </div>
  );
}

export default DistributionChart;