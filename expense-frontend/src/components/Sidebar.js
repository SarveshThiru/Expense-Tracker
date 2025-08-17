// Sidebar.js
import React from 'react';
import './Sidebar.css';

export default function Sidebar({ onSelect }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">Expenses</div>
      <nav>
        <button onClick={() => onSelect('dashboard')}>📊 Dashboard</button>
        <button onClick={() => onSelect('add')}>➕ Add Expense</button>
        <button onClick={() => onSelect('list')}>📜 My Expenses</button>
        <button onClick={() => onSelect('settings')}>⚙️ Settings</button>
      </nav>
    </aside>
  );
}
