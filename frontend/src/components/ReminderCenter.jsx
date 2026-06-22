import { useState } from "react";

function ReminderCenter() {
  const [reminder, setReminder] = useState("");
  const [time, setTime] = useState("");
  const [reminders, setReminders] = useState(["Drink Water - 09:00 AM",
  "Iron Tablet - 08:00 PM",
  "Doctor Appointment - Friday",]);

  const addReminder = () => {
    if (reminder === "" || time === "") return;

    const newReminder = `${reminder} - ${time}`;

    setReminders([...reminders, newReminder]);

    setReminder("");
    setTime("");
  };

  return (
    <div className="card">
      <h2>📅 Reminder Center</h2>

      <input
        type="text"
        placeholder="Reminder Name"
        value={reminder}
        onChange={(e) => setReminder(e.target.value)}
      />

      <br />
      <br />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <br />
      <br />

      <button onClick={addReminder}>
        Add Reminder
      </button>

      <hr />

      {reminders.map((item, index) => (
        <p key={index}>✅ {item}</p>
      ))}
    </div>
  );
}

export default ReminderCenter;