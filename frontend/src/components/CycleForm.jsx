import React, { useState } from "react";

function CycleForm({ setCycles }) {
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/cycles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ date, status }),
      });

      if (!response.ok) {
        throw new Error(`Server Error: ${response.status}`);
      }

      const result = await response.json();

      // Refresh cycles list immediately by fetching again
      const updatedResponse = await fetch("http://localhost:5000/cycles");
      const updatedCycles = await updatedResponse.json();
      setCycles(updatedCycles);

      setMessage("✅ Cycle added successfully!");
      setDate("");
      setStatus("");
    } catch (error) {
      console.error("Error:", error);
      setMessage("❌ Failed to add cycle.");
    }
  }

  return (
    <div className="card">
      <h2>➕ Add Cycle</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Date:</label>
          <br />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Status:</label>
          <br />
          <input
            type="text"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            placeholder="completed / upcoming"
            required
          />
        </div>

        <button type="submit">Add Cycle</button>
      </form>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>
  );
}

export default CycleForm;


