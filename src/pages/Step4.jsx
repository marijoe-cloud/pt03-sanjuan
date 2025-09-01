import React, { useState } from "react";

const BASE_URL = "https://fordemo-ot4j.onrender.com/users";

export default function Step4() {
  const [output, setOutput] = useState("");

  const fetchAll = async () => {
    try {
      const res = await fetch(BASE_URL);
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(`Error: ${err.message}`);
    }
  };

  return (
    <div className="card">
      <h2>Step 4: Fetch All Users</h2>
      <button onClick={fetchAll}>Get All Users</button>
      <pre>{output}</pre>
    </div>
  );
}

