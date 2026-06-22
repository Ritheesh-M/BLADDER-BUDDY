import { useState } from "react";

function PeriodPreparation() {
  const [daysLeft, setDaysLeft] = useState("");

  return (
    <div className="card">
      <h2>🌸 Period Preparation</h2>

      <input
        type="number"
        placeholder="Days until period"
        value={daysLeft}
        onChange={(e) => setDaysLeft(e.target.value)}
      />

      <br />
      <br />

      {daysLeft && Number(daysLeft) <= 5 && (
        <div>
          <p>⚠️ Period expected soon</p>
          <p>✓ Carry essentials</p>
          <p>✓ Drink more water</p>
          <p>✓ Sleep well</p>
          <p>✓ Keep medication ready</p>
        </div>
      )}
    </div>
  );
}

export default PeriodPreparation;