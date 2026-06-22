import React, { useEffect, useState } from "react";

function CycleHistory() {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const response = await fetch("http://localhost:5000/api/cycle/history");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setHistory(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch cycle history:", err);
        setError("Unable to load cycle history. Please try again later.");
        setHistory([]);
      }
    }

    fetchHistory();
  }, []);

  return (
    <div className="card">
      <h2>📜 Cycle History</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!error && history.length === 0 && (
        <p style={{ color: "#555" }}>No cycle history available.</p>
      )}

      {!error && history.length > 0 && (
        <ul>
          {history.map((item) => (
            <li key={item.id}>
              {item.date} — {item.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CycleHistory;



