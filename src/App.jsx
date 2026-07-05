import React, { useState } from "react";

function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [fullName, setFullName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();

    // Prevent submitting when any field is empty
    if (!trimmedFirst || !trimmedLast) {
      setFullName(""); // ensure nothing is displayed
      return;
    }

    // Show full name on the webpage
    setFullName(`${trimmedFirst} ${trimmedLast}`);
  };

  return (
    <div style={{ padding: "16px", fontFamily: "sans-serif" }}>
      <h1>Full Name Display</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "8px" }}>
          <label>
            First Name
            <input
              type="text"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              style={{ marginLeft: "8px" }}
              required
            />
          </label>
        </div>

        <div style={{ marginBottom: "8px" }}>
          <label>
            Last Name
            <input
              type="text"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              style={{ marginLeft: "8px" }}
              required
            />
          </label>
        </div>

        <button type="submit">Submit</button>
      </form>

      {fullName && (
        <p style={{ marginTop: "16px" }}>
          Full Name: {fullName}
        </p>
      )}
    </div>
  );
}

export default App;