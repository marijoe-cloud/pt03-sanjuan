import React, { useState } from "react";

const BASE_URL = "https://fordemo-ot4j.onrender.com/users";

export default function Step2() {
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");

  const fetchByCode = async () => {
    if (!code) {
      alert("Enter the 6-character code from Step 1!");
      return;
    }
    try {
      const res = await fetch(`${BASE_URL}/${code}`);
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(`Error: ${err.message}`);
    }
  };

  return (
    <div className="card">
      <h2>Step 2: Fetch by Code</h2>
      <input
        type="text"
        placeholder="Enter 6-char code (e.g. FAM7YR)"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <button onClick={fetchByCode}>Fetch Data</button>
      <pre>{output}</pre>
    </div>
  );
}
