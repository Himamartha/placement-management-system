import React, { useState } from "react";
import { api } from "../api";

function AddCompany() {
  const [company, setCompany] = useState({ name: "", role: "" });

  const handleSubmit = async () => {
    try {
      await api.addCompany(company);
      alert("Company Added");
    } catch (error) {
      alert(error.message);
    }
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