import React, { useState } from "react";

function SearchStudent() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const students = [
    {
      name: "John",
      hallticketNo: "HT101",
      course: "CSE",
      year: "2025",
      qualification: "B.Tech",
      college: "ABC College",
      certificate: "Certificate.pdf"
    }
  ];

  const results = students.filter(
    s =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.hallticketNo.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="card">
      <h2>Search Student</h2>

      <input
        placeholder="Enter name or hall ticket"
        onChange={(e)=>setQuery(e.target.value)}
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
            Download Certificate
          </button>
        </div>
      )}
    </div>
  );
}

export default SearchStudent;