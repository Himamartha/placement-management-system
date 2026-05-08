import React, { useState } from "react";
import { api } from "../api";

function Register({ setShowLogin }) {
  const [data, setData] = useState({
    username: "",
    password: "",
    role: "university"
  });

  const handleRegister = async () => {
    if (!data.username || !data.password) {
      alert("Fill all fields");
      return;
    }

    try {
      await api.register(data);
      alert("Registered Successfully");
      setShowLogin(true);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="login-container">
      <div className="card">
        <h2>Register</h2>

        <input
          placeholder="Username"
          onChange={(e)=>setData({...data, username:e.target.value})}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setData({...data, password:e.target.value})}
        />

        <select onChange={(e)=>setData({...data, role:e.target.value})}>
          <option value="university">University</option>
          <option value="corporate">Corporate</option>
        </select>

        <button className="submit-btn" onClick={handleRegister}>
          Register
        </button>

        <p onClick={()=>setShowLogin(true)} style={{cursor:"pointer", color:"blue"}}>
          Already have account? Login
        </p>
      </div>
    </div>
  );
}

export default Register;