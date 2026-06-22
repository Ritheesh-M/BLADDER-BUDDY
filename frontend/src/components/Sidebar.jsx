import React from "react";

function Sidebar({ setPage, currentPage }) {
  const buttonStyle = (pageName) => ({
    display: "block",
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "none",
    borderRadius: "8px",
    background: currentPage === pageName ? "#ffffff" : "#8a2be2",
    color: currentPage === pageName ? "#6a0dad" : "white",
    fontWeight: currentPage === pageName ? "bold" : "normal",
    cursor: "pointer",
    textAlign: "left",
  });

  return (
    <div
      style={{
        width: "220px",
        background: "#6a0dad",
        color: "white",
        padding: "20px",
        borderRadius: "20px",
        minHeight: "80vh",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>🌸 BLADDER BUDDY</h2>

      <button style={buttonStyle("dashboard")} onClick={() => setPage("dashboard")}>
        Dashboard
      </button>
      <button style={buttonStyle("reminders")} onClick={() => setPage("reminders")}>
        Reminders
      </button>
      <button style={buttonStyle("medicines")} onClick={() => setPage("medicines")}>
        Medicines
      </button>
      <button style={buttonStyle("profile")} onClick={() => setPage("profile")}>
        Profile
      </button>
      <button style={buttonStyle("safety")} onClick={() => setPage("safety")}>
        Safety
      </button>
    </div>
  );
}

export default Sidebar;



