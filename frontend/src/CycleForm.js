import React, { useState } from "react";

function CycleForm() {
  const [startDate, setStartDate] = useState("");
  const [periodLength, setPeriodLength] = useState("");
  const [cycleLength, setCycleLength] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:5000/api/cycle/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        startDate,
        periodLength,
        cycleLength
      })
    });

    const data = await response.json();
    console.log("Saved:", data);
    alert("Cycle saved successfully!");
  };

  return (
    <div>
      <h2>Add Cycle</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          placeholder="Start Date"
        />

        <input
          type="number"
          value={periodLength}
          onChange={(e) => setPeriodLength(e.target.value)}
          placeholder="Period Length"
        />

        <input
          type="number"
          value={cycleLength}
          onChange={(e) => setCycleLength(e.target.value)}
          placeholder="Cycle Length"
        />

        <button type="submit">Save Cycle</button>
      </form>
    </div>
  );
}

export default CycleForm;