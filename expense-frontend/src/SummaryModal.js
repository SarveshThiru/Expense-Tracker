import React, { useEffect, useState } from 'react';

export default function SummaryModal({ onClose, apiBase }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchSummary() {
    setLoading(true);
    try {
      const res = await fetch(`${apiBase}/get_summary.php`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
      alert('Failed to load summary');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSummary();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Expense Summary (by Category)</h3>
        {loading ? <p>Loading...</p> : (
          <table className="summary-table">
            <thead><tr><th>Category</th><th>Total</th></tr></thead>
            <tbody>
              {data && data.length>0 ? data.map(row => (
                <tr key={row.category}>
                  <td>{row.category}</td>
                  <td>{parseFloat(row.total).toFixed(2)}</td>
                </tr>
              )) : <tr><td colSpan="2">No data</td></tr>}
            </tbody>
          </table>
        )}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
