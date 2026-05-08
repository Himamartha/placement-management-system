import React, { useState } from "react";
import { api } from "../api";

function ScheduleForm() {
  const [placement, setPlacement] = useState({
    name: "",
    date: "",
    qualification: "",
    year: "",
    college: ""
  });

  const handleSubmit = async () => {
    try {
      await api.addSchedule(placement);
      alert("Placement Scheduled");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="card">
      <h2>Placement Schedule</h2>

      <input placeholder="Company Name"
        onChange={(e)=>setPlacement({...placement,name:e.target.value})}/>

      <input type="date"
        onChange={(e)=>setPlacement({...placement,date:e.target.value})}/>

      <input placeholder="Qualification"
        onChange={(e)=>setPlacement({...placement,qualification:e.target.value})}/>

      <input placeholder="Year"
        onChange={(e)=>setPlacement({...placement,year:e.target.value})}/>

      <input placeholder="College"
        onChange={(e)=>setPlacement({...placement,college:e.target.value})}/>

      <button className="submit-btn" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
}

export default ScheduleForm;