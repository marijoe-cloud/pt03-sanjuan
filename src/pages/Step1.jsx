import React, { useState } from "react";

const BASE_URL = "https://fordemo-ot4j.onrender.com/users";

export default function Step1() {
  const [output, setOutput] = useState("");

  const createUser = async () => {
    const username = prompt("Enter your surname:");
    const password = prompt("Enter a fake password:");
    if (!username || !password) return;

    try {
      const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(`Error: ${err.message}`);
    }
  };

  return (
    <div className="card">
      <h2>Step 1: Create User</h2>
      <p>Click below to create a user in the backend.</p>
      <button onClick={createUser}>Create User</button>
      <pre>{output}</pre>
    </div>
  );
}
