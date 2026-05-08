import React, { useState } from "react";

function AddStudent() {
  const [student, setStudent] = useState({
    name: "",
    hallticketNo: "",
    qualification: "",
    course: "",
    year: "",
    college: "",
    certificate: null
  });

  const handleSubmit = () => {
    console.log(student);
    alert("Student Added Successfully");
  };

  return (
    <div className="card">
      <h2>Add Student</h2>

      <input placeholder="Student Name"
        onChange={(e)=>setStudent({...student,name:e.target.value})}/>

      <input placeholder="Hall Ticket Number"
        onChange={(e)=>setStudent({...student,hallticketNo:e.target.value})}/>

      <input placeholder="Qualification"
        onChange={(e)=>setStudent({...student,qualification:e.target.value})}/>

      <input placeholder="Course"
        onChange={(e)=>setStudent({...student,course:e.target.value})}/>

      <input placeholder="Year of Passing"
        onChange={(e)=>setStudent({...student,year:e.target.value})}/>

      <input placeholder="College Name"
        onChange={(e)=>setStudent({...student,college:e.target.value})}/>

      <input type="file"
        onChange={(e)=>setStudent({...student,certificate:e.target.files[0]})}/>

      <button className="submit-btn" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
}

export default AddStudent;