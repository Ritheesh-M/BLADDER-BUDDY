import React from "react";

function CycleTracker({ cycles }) {
  return (
    <div className="card">
      <h2>🌸 Cycle Tracker</h2>
      {cycles.length > 0 ? (
        <ul>
          {cycles.map((cycle) => (
            <li key={cycle.id}>
              {cycle.date} — {cycle.status}
            </li>
          ))}
        </ul>
      ) : (
        <p>No cycles yet.</p>
      )}
    </div>
  );
}

export default CycleTracker;


