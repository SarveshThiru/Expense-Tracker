// components/AddExpense.js
import React, { useState } from 'react';
import './AddExpense.css';

export default function AddExpense({ onAdd }) {
  const [form, setForm] = useState({
    report: '',
    category: '',
    vendor: '',
    date: '',
    amount: '',
    purpose: '',
    receipt: null,
    reimbursable: 'No'
  });

  function handleChange(e) {
    const { name, value, files } = e.target;
    if (files) {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    onAdd(form);
    setForm({
      report: '',
      category: '',
      vendor: '',
      date: '',
      amount: '',
      purpose: '',
      receipt: null,
      reimbursable: 'No'
    });
  }

  return (
    <div className="add-expense-form">
      <h2>Add Expense</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Add to Report *
          <input name="report" value={form.report} onChange={handleChange} required />
        </label>
        <label>
          Category *
          <select name="category" value={form.category} onChange={handleChange} required>
            <option value="">Select</option>
            <option>Accommodation</option>
            <option>Calls Bill</option>
            <option>Food</option>
          </select>
        </label>
        <label>
          Vendor *
          <input name="vendor" value={form.vendor} onChange={handleChange} required />
        </label>
        <label>
          Date *
          <input type="date" name="date" value={form.date} onChange={handleChange} required />
        </label>
        <label>
          Amount *
          <input type="number" name="amount" value={form.amount} onChange={handleChange} required />
        </label>
        <label>
          Expense Purpose
          <textarea name="purpose" value={form.purpose} onChange={handleChange} />
        </label>
        <label>
          Receipt *
          <input type="file" name="receipt" onChange={handleChange} required />
        </label>
        <label>
          Reimbursable *
          <div className="radio-group">
            <label><input type="radio" name="reimbursable" value="Yes" checked={form.reimbursable === 'Yes'} onChange={handleChange} /> Yes</label>
            <label><input type="radio" name="reimbursable" value="No" checked={form.reimbursable === 'No'} onChange={handleChange} /> No</label>
          </div>
        </label>
        <div className="form-actions">
          <button type="submit" className="submit-btn">Submit</button>
          <button type="reset" className="reset-btn" onClick={() => setForm({ report: '', category: '', vendor: '', date: '', amount: '', purpose: '', receipt: null, reimbursable: 'No' })}>Reset</button>
        </div>
      </form>
    </div>
  );
}
