import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import CycleTracker from "./components/CycleTracker";
import CycleHistory from "./CycleHistory";
import CycleForm from "./CycleForm";
import HydrationTracker from "./components/HydrationTracker";
import ReminderCenter from "./components/ReminderCenter";
import MedicineReminder from "./components/MedicineReminder";
import PeriodPreparation from "./components/PeriodPreparation";
import ProfileCard from "./components/ProfileCard";

function App() {
  const [page, setPage] = useState("dashboard");
  const [cycles, setCycles] = useState([]);

  // Fetch cycles once when app loads
  useEffect(() => {
    async function fetchCycles() {
      try {
        const response = await fetch("http://localhost:5000/cycles");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setCycles(data);
      } catch (err) {
        console.error("Failed to fetch cycles:", err);
      }
    }
    fetchCycles();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        backgroundColor: "#f8f5ff",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      <Sidebar setPage={setPage} />

      <div style={{ flex: 1 }}>
        <h1 style={{ textAlign: "center", color: "#6a0dad" }}>🌸 BLADDER BUDDY</h1>
        <p style={{ textAlign: "center", color: "#555" }}>
          Women's Health Navigation & Wellness Platform
        </p>

        {page === "dashboard" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px",
              marginTop: "30px",
            }}
          >
            <HydrationTracker />
            <CycleTracker cycles={cycles} />
            <ReminderCenter />
            <MedicineReminder />
            <PeriodPreparation />
            <ProfileCard />
            <CycleForm setCycles={setCycles} />
            <CycleHistory />
            <div className="card">
              <h2>🚨 Emergency Mode</h2>
              <p>Find nearby restrooms, pharmacies and hospitals.</p>
            </div>
          </div>
        )}

        {page === "reminders" && <ReminderCenter />}
        {page === "medicines" && <MedicineReminder />}
        {page === "profile" && <ProfileCard />}
        {page === "safety" && (
          <div className="card">
            <h2>🚨 Emergency Mode</h2>
            <p>Find nearby restrooms, pharmacies and hospitals.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;




