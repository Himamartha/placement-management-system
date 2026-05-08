function ViewStudents() {
  const students = [
    { name: "John", hallTicket: "HT101", course: "CSE", year: "2025" },
    { name: "Alice", hallTicket: "HT102", course: "ECE", year: "2024" }
  ];

  return (
    <div className="card">
      <h2>Student List</h2>

      {students.map((s, i) => (
        <p key={i}>
          {s.name} | {s.hallTicket} | {s.course} | {s.year}
        </p>
      ))}
    </div>
  );
}

export default ViewStudents;