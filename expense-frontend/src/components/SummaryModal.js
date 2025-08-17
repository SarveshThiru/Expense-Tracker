// components/SummaryModal.js
import React, { useEffect, useState } from 'react';
import './SummaryModal.css';

export default function SummaryModal({ onClose, apiBase }) {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    fetch(`${apiBase}/summary.php`)
      .then(res => res.json())
      .then(data => setSummary(data))
      .catch(err => console.error(err));
  }, [apiBase]);

  if (!summary) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Expense Summary</h2>
        <div className="summary-cards">
          <div className="summary-card">Unsubmitted: ${summary.unsubmitted}</div>
          <div className="summary-card">Submitted: ${summary.submitted}</div>
          <div className="summary-card">Awaiting: ${summary.awaiting}</div>
          <div className="summary-card">Reimbursed: ${summary.reimbursed}</div>
        </div>
      </div>
    </div>
  );
}
