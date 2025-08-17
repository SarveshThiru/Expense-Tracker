// components/ExpensesTable.js
import React from 'react';
import './ExpensesTable.css';

export default function ExpensesTable({ items }) {
  return (
    <div className="expenses-table">
      <h2>All Expenses</h2>
      <table>
        <thead>
          <tr>
            <th>Report</th>
            <th>Category</th>
            <th>Vendor</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Reimbursable</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr><td colSpan="6" style={{ textAlign: 'center' }}>No expenses found</td></tr>
          ) : (
            items.map((exp, i) => (
              <tr key={i}>
                <td>{exp.report}</td>
                <td>{exp.category}</td>
                <td>{exp.vendor}</td>
                <td>{exp.date}</td>
                <td>${exp.amount}</td>
                <td>{exp.reimbursable}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
