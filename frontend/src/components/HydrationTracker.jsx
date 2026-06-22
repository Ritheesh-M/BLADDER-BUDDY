import { useState } from "react";

function HydrationTracker() {
  const [water, setWater] = useState(5000);

  const goal = 2000;
  const percentage = Math.min((water / goal) * 100, 100);

  return (
    <div className="card">
      <h2>💧 Hydration Tracker</h2>

      <h3>{water} ml</h3>

      <p>Daily Goal: {goal} ml</p>

      <div
        style={{
          width: "100%",
          height: "20px",
          backgroundColor: "#ddd",
          borderRadius: "10px",
          overflow: "hidden",
          marginBottom: "10px",
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            backgroundColor: "#4caf50",
            transition: "0.3s",
          }}
        ></div>
      </div>

      <p>{percentage.toFixed(0)}% Completed</p>

      <button onClick={() => setWater(water + 250)}>
        +250 ml
      </button>

      <button
        onClick={() => setWater(0)}
        style={{ marginLeft: "10px" }}
      >
        Reset
      </button>
    </div>
  );
}

export default HydrationTracker;