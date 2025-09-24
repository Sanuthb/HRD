import React, { useState } from "react";
import axios from "axios";

const ReflectionForm = ({ candidateId }) => {
  const [reflection, setReflection] = useState("");

  const handleSubmit = async () => {
    try {
      await axios.post(`http://localhost:5000/api/videos/${candidateId}/reflection`, {
        reflection
      });
      alert("Reflection submitted ✅");
    } catch (err) {
      alert("Failed to submit ❌");
    }
  };

  return (
    <div>
      <h3>Self-Reflection</h3>
      <textarea
        rows="4"
        cols="50"
        value={reflection}
        onChange={(e) => setReflection(e.target.value)}
      />
      <br />
      <button onClick={handleSubmit}>Submit Reflection</button>
    </div>
  );
};

export default ReflectionForm;
