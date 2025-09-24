import React from "react";

const MatrixReport = ({ scores }) => {
  const categories = Object.keys(scores);

  return (
    <table border="1" style={{ margin: "20px auto", textAlign: "center" }}>
      <thead>
        <tr>
          {categories.map((cat) => (
            <th key={cat}>{cat}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          {categories.map((cat) => (
            <td key={cat}>{scores[cat]}</td>
          ))}
        </tr>
      </tbody>
    </table>
  );
};

export default MatrixReport;
