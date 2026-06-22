import React from "react";

function CycleTracker({ cycles }) {
  return (
    <div className="card">
      <h2>🌸 Cycle Tracker</h2>
      {cycles && cycles.length > 0 ? (
        <ul>
          {cycles.map((cycle) => (
            <li key={cycle.id}>
              {cycle.date} — {cycle.status}
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ color: "#555" }}>No cycles available yet.</p>
      )}
    </div>
  );
}

export default CycleTracker;
