// components/ChartSection.js
import React from 'react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import './ChartSection.css';

export default function ChartSection({ pieData, lineData }) {
  const COLORS = ['#00C49F', '#0088FE', '#FF8042'];

  return (
    <div className="chart-section">
      <div className="chart-card">
        <h3>Category Breakdown</h3>
        <PieChart width={200} height={200}>
          <Pie data={pieData} dataKey="value" outerRadius={80} label>
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </div>

      <div className="chart-card">
        <h3>Monthly Expenses</h3>
        <LineChart width={300} height={200} data={lineData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="amount" stroke="#8884d8" />
        </LineChart>
      </div>
    </div>
  );
}
