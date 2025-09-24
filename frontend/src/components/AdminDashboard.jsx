import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/candidates")
      .then(res => setCandidates(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleScore = async (id, scores) => {
    await axios.post(`http://localhost:5000/api/admin/candidates/${id}/evaluate`, { scores });
    alert("Scores updated ✅");
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      {candidates.map(c => (
        <div key={c._id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{c.name}</h3>
          <video controls src={`http://localhost:5000${c.videoPath}`} width="400" />
          <p><b>Reflection:</b> {c.reflection}</p>
          <button onClick={() => handleScore(c._id, {
            domainKnowledge: 4,
            communication: 5,
            problemSolving: 4,
            collaboration: 3,
            selfAwareness: 4
          })}>
            Submit Scores
          </button>
        </div>
      ))}
    </div>
  );
};

export default AdminDashboard;
