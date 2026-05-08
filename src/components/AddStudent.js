import React, { useState } from "react";
import { api } from "../api";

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

  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      if (!file) {
        resolve(null);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result || "";
        const base64 = String(result).split(",")[1] || "";
        resolve(base64);
      };
      reader.onerror = () => reject(new Error("Failed to read certificate"));
      reader.readAsDataURL(file);
    });

  const handleSubmit = async () => {
    try {
      const certificateContentBase64 = await fileToBase64(student.certificate);
      await api.addStudent({
        ...student,
        certificateName: student.certificate ? student.certificate.name : null,
        certificateContentBase64
      });
      alert("Student Added Successfully");
    } catch (error) {
      alert(error.message);
    }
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