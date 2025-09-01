import React, { useState } from "react";

const BASE_URL = "https://fordemo-ot4j.onrender.com/users";

export default function Step5() {
  const [id, setId] = useState("");
  const [output, setOutput] = useState("");

  const deleteUser = async () => {
    if (!id) {
      alert("Enter User ID!");
      return;
    }
    try {
      const res = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(`Error: ${err.message}`);
    }
  };

  return (
    <div className="card">
      <h2>Step 5: Delete User</h2>
      <input
        type="text"
        placeholder="Enter User ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <button onClick={deleteUser}>Delete</button>
      <pre>{output}</pre>
    </div>
  );
}
