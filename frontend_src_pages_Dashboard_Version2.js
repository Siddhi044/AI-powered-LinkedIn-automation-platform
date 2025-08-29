import React, { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [name, setName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [template, setTemplate] = useState("Hi {name}, saw your work as a {job_title}!");
  const [message, setMessage] = useState("");

  async function handlePersonalize() {
    const res = await fetch("http://localhost:6000/personalize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, job_title: jobTitle, template }),
    });
    const data = await res.json();
    setMessage(data.personalized_message);
  }

  return (
    <div className="dashboard-container">
      <h2>Personalize Your LinkedIn Message</h2>
      <form className="personalize-form" onSubmit={e => {e.preventDefault(); handlePersonalize();}}>
        <div className="input-group">
          <label htmlFor="recipientName">Recipient Name</label>
          <input
            id="recipientName"
            placeholder="e.g. Jane Doe"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="jobTitle">Job Title</label>
          <input
            id="jobTitle"
            placeholder="e.g. Software Engineer"
            value={jobTitle}
            onChange={e => setJobTitle(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="template">Message Template</label>
          <textarea
            id="template"
            value={template}
            onChange={e => setTemplate(e.target.value)}
            rows={3}
            required
          />
        </div>
        <button type="submit" className="personalize-btn">Personalize Message</button>
      </form>
      <div className="message-preview">
        <h3>Preview:</h3>
        <div className="preview-box">{message}</div>
      </div>
    </div>
  );
}

export default Dashboard;