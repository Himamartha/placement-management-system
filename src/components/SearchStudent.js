import React, { useState } from "react";
import { api } from "../api";

function SearchStudent() {
  const [selected, setSelected] = useState(null);
  const [results, setResults] = useState([]);

  const handleSearch = async (value) => {
    try {
      const students = await api.searchStudents(value);
      setResults(students);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="card">
      <h2>Search Student</h2>

      <input
        placeholder="Enter name or hall ticket"
        onChange={(e)=>handleSearch(e.target.value)}
      />

      {results.map((s, i) => (
        <p key={i}
          style={{cursor:"pointer", color:"blue"}}
          onClick={()=>setSelected(s)}
        >
          {s.name} ({s.hallticketNo})
        </p>
      ))}

      {selected && (
        <div style={{marginTop:"20px"}}>
          <h3>Student Details</h3>

          <p><b>Name:</b> {selected.name}</p>
          <p><b>Hall Ticket:</b> {selected.hallticketNo}</p>
          <p><b>Course:</b> {selected.course}</p>
          <p><b>Year:</b> {selected.year}</p>
          <p><b>Qualification:</b> {selected.qualification}</p>
          <p><b>College:</b> {selected.college}</p>

          <button className="submit-btn">
            {selected.certificateName ? `Certificate: ${selected.certificateName}` : "No Certificate"}
          </button>
          <button
            className="submit-btn"
            style={{ marginLeft: "10px" }}
            disabled={!selected.certificateName}
            onClick={() => api.downloadCertificate(selected.hallticketNo, selected.certificateName).catch((e) => alert(e.message))}
          >
            Download Certificate
          </button>
        </div>
      )}
    </div>
  );
}

export default SearchStudent;