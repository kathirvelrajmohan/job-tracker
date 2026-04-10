import { useEffect, useState } from "react";

const API = "https://scaling-train-j9xr7wjjj5gcw64-5000.app.github.dev";

function App() {
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");

  const fetchJobs = async () => {
    const res = await fetch(`${API}/jobs`);
    const data = await res.json();
    setJobs(data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const addJob = async () => {
    await fetch(`${API}/jobs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company, role }),
    });
    fetchJobs();
  };

  const deleteJob = async (id) => {
    await fetch(`${API}/jobs/${id}`, { method: "DELETE" });
    fetchJobs();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Job Tracker</h2>

      <input placeholder="Company" onChange={e => setCompany(e.target.value)} />
      <input placeholder="Role" onChange={e => setRole(e.target.value)} />
      <button onClick={addJob}>Add</button>

      <ul>
        {jobs.map(job => (
          <li key={job.id}>
            {job.company} - {job.role}
            <button onClick={() => deleteJob(job.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;