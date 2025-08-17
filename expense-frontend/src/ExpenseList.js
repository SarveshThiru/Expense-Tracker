import React from 'react';

export default function ExpenseList({ items }) {
  if (!items || items.length === 0) return <p>No expenses yet.</p>;

  return (
    <div className="expense-table-wrapper">
      <table className="expense-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {items.map(it => (
            <tr key={it.id}>
              <td>{it.expense_date}</td>
              <td>{parseFloat(it.amount).toFixed(2)}</td>
              <td>{it.category}</td>
              <td>{it.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
