import React, { useState } from 'react';

const defaultCategories = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Other'];

export default function ExpenseForm({ onAdd }) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Food');
  const [expenseDate, setExpenseDate] = useState(() => {
    const d = new Date();
    return d.toISOString().slice(0, 10); // YYYY-MM-DD
  });

  function reset() {
    setAmount('');
    setDescription('');
    setCategory('Food');
    setExpenseDate(new Date().toISOString().slice(0, 10));
  }

  const submit = async (e) => {
    e.preventDefault();
    if (!amount || !category || !expenseDate) {
      alert('Please fill amount, category and date');
      return;
    }
    const payload = {
      amount: parseFloat(amount),
      description,
      category,
      expense_date: expenseDate,
    };
    await onAdd(payload);
    reset();
  };

  return (
    <form className="expense-form" onSubmit={submit}>
      {/* First row */}
      <div className="form-row">
        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>

      {/* Second row */}
      <div className="form-row">
        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {defaultCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            value={expenseDate}
            onChange={(e) => setExpenseDate(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Button */}
      <div className="form-row">
        <button type="submit" className="add-btn">
          Add Expense
        </button>
      </div>
    </form>
  );
}
