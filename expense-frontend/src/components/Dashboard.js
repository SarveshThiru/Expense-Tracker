// Dashboard.js
import React from 'react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import './Dashboard.css';

const dataPie = [
  { name: 'Accommodation', value: 5000 },
  { name: 'Calls Bill', value: 1500 },
  { name: 'Food', value: 2500 }
];
const COLORS = ['#00C49F', '#0088FE', '#FF8042'];

const dataLine = [
  { month: 'Jan', amount: 2000 },
  { month: 'Feb', amount: 3000 },
  { month: 'Mar', amount: 1500 }
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="card-row">
        <div className="card">💼 Unsubmitted: $6,000</div>
        <div className="card">📩 Submitted: $3,000</div>
        <div className="card">⏳ Awaiting: $8,000</div>
        <div className="card">✅ Reimbursed: $4,000</div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <h3>Category Breakdown</h3>
          <PieChart width={200} height={200}>
            <Pie data={dataPie} dataKey="value" outerRadius={80}>
              {dataPie.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </div>

        <div className="chart-card">
          <h3>Monthly Expenses</h3>
          <LineChart width={300} height={200} data={dataLine}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="amount" stroke="#8884d8" />
          </LineChart>
        </div>
      </div>
    </div>
  );
}
