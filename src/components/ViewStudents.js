import React, { useEffect, useState } from "react";
import { api } from "../api";

function ViewStudents() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.getStudents()
      .then(setStudents)
      .catch((error) => alert(error.message));
  }, []);

  return (
    <div className="card">
      <h2>Students</h2>

      {students.map((s, i) => (
        <p
          key={i}
          style={{ cursor: "pointer", color: "blue" }}
          onClick={() => setSelected(s)}
        >
          {s.name} ({s.hallticketNo})
        </p>
      ))}

      {selected && (
        <div style={{ marginTop: "20px" }}>
          <h3>Student Details</h3>
          <p><b>Name:</b> {selected.name}</p>
          <p><b>Hall Ticket:</b> {selected.hallticketNo}</p>
          <p><b>Course:</b> {selected.course}</p>
          <p><b>Year:</b> {selected.year}</p>
          <p><b>Qualification:</b> {selected.qualification}</p>
          <p><b>College:</b> {selected.college}</p>
          <p><b>Certificate:</b> {selected.certificateName || "Not uploaded"}</p>
          <button
            className="submit-btn"
            disabled={!selected.certificateName}
            onClick={() =>
              api
                .downloadCertificate(selected.hallticketNo, selected.certificateName)
                .catch((error) => alert(error.message))
            }
          >
            Download Certificate
          </button>
        </div>
      )}
    </div>
  );
}

export default ViewStudents;