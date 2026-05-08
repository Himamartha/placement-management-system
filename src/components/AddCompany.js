import React, { useState } from "react";

function AddCompany() {
  const [company, setCompany] = useState({ name: "", role: "" });

  const handleSubmit = () => {
    alert("Company Added");
  };

  return (
    <div>
      <h2>Add Company</h2>
      <input placeholder="Company Name" onChange={(e)=>setCompany({...company,name:e.target.value})}/>
      <input placeholder="Role" onChange={(e)=>setCompany({...company,role:e.target.value})}/>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default AddCompany;