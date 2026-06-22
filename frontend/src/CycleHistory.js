import React, { useEffect, useState } from "react";

function CycleHistory() {
  const [cycles, setCycles] = useState([]);

  const fetchCycles = async () => {
    const res = await fetch("http://localhost:5000/api/cycle/history");
    const data = await res.json();
    setCycles(data.cycles);
  };

  useEffect(() => {
    fetchCycles();
  }, []);

  return (
    <div>
      <h2>Cycle History</h2>

      {cycles.length === 0 ? (
        <p>No data yet</p>
      ) : (
        cycles.map((c, index) => (
          <div key={index} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
            <p>Start Date: {c.startDate}</p>
            <p>Period Length: {c.periodLength}</p>
            <p>Cycle Length: {c.cycleLength}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default CycleHistory;