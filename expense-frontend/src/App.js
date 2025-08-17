import React, { useEffect, useState } from 'react';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import SummaryModal from './SummaryModal';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import './App.css';

const API_BASE = 'http://localhost/expense-api';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSummary, setShowSummary] = useState(false);
  const [search, setSearch] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(null);

  async function fetchExpenses() {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/get_expenses.php`);
      const json = await res.json();
      setExpenses(json);
    } catch (err) {
      console.error(err);
      alert('Failed to load expenses');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchExpenses();
  }, []);

  async function handleAddExpense(expense) {
    try {
      const res = await fetch(`${API_BASE}/add_expense.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense),
      });
      const json = await res.json();
      if (json.success) {
        await fetchExpenses();
      } else {
        alert('Error: ' + (json.error || 'Failed to add'));
      }
    } catch (err) {
      console.error(err);
      alert('Failed to save expense');
    }
  }

  function handleExport(format) {
    window.open(`${API_BASE}/export.php?format=${format}`, '_blank');
  }

  const filteredExpenses = expenses.filter(
    (e) =>
      e.description?.toLowerCase().includes(search.toLowerCase()) ||
      e.category?.toLowerCase().includes(search.toLowerCase())
  );

  // 📊 Prepare monthly data for bar chart
  const monthlyData = expenses.reduce((acc, expense) => {
    if (!expense.expense_date) return acc;
    const [year, month] = expense.expense_date.split('-'); // YYYY-MM-DD
    const monthYear = `${month}-${year}`;
    const amount = parseFloat(expense.amount) || 0;

    if (!acc[monthYear]) {
      acc[monthYear] = { month: monthYear, total: 0 };
    }
    acc[monthYear].total += amount;
    return acc;
  }, {});

  const chartData = Object.values(monthlyData);

  // 📊 Prepare pie chart data when a month is selected
  const categoryData = expenses
    .filter(exp => {
      if (!selectedMonth) return false;
      const [year, month] = exp.expense_date.split('-');
      const monthYear = `${month}-${year}`;
      return monthYear === selectedMonth;
    })
    .reduce((acc, exp) => {
      const found = acc.find(e => e.category === exp.category);
      if (found) {
        found.value += parseFloat(exp.amount) || 0;
      } else {
        acc.push({ category: exp.category, value: parseFloat(exp.amount) || 0 });
      }
      return acc;
    }, []);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28DD0'];

  return (
    <div className={`container ${darkMode ? 'dark' : ''}`}>
      {/* Header */}
      <header className="app-header">
        <h1>💰 Expense Tracker</h1>
        <div className="header-actions">
          <input
            type="text"
            placeholder="🔍 Search expenses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </header>

      {/* Form and Actions */}
      <section className="top-section">
        <ExpenseForm onAdd={handleAddExpense} />
        <div className="actions">
          <button
            className="summary-btn"
            onClick={() => setShowSummary(true)}
          >
            📊 Summary
          </button>
          <div className="export">
            <span>Export:</span>
            <button
              title="Export as CSV"
              onClick={() => handleExport('csv')}
            >
              📄
            </button>
            <button
              title="Export as JSON"
              onClick={() => handleExport('json')}
            >
              🗂
            </button>
          </div>
        </div>
      </section>

      <hr />

      {/* Expense List with scroll */}
      <section>
        <h2>📜 Expenses</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div style={{ maxHeight: filteredExpenses.length > 20 ? '400px' : 'auto', overflowY: filteredExpenses.length > 20 ? 'scroll' : 'visible' }}>
            <ExpenseList items={filteredExpenses} />
          </div>
        )}
      </section>

      {/* Monthly Bar Chart */}
      <section>
        <h2>📊 Monthly Expenses</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={chartData}
            onClick={(state) => {
              if (state && state.activeLabel) {
                setSelectedMonth(prev =>
                  prev === state.activeLabel ? null : state.activeLabel
                );
              }
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="total" fill="#8884d8" name="Total Expense" />
          </BarChart>
        </ResponsiveContainer>
      </section>

      {/* Pie chart only when a month is selected */}
      {selectedMonth && categoryData.length > 0 && (
        <section>
          <h3>Category Breakdown for {selectedMonth}</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </section>
      )}

      {/* Summary Modal */}
      {showSummary && (
        <SummaryModal
          onClose={() => setShowSummary(false)}
          apiBase={API_BASE}
        />
      )}
    </div>
  );
}

export default App;
