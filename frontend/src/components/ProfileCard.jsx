import { useState } from "react";

function ProfileCard() {
  const [name, setName] = useState("");

  return (
    <div className="card">
      <h2>👤 My Profile</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      {name && <p>Welcome, {name}! 🌸</p>}
    </div>
  );
}

export default ProfileCard;