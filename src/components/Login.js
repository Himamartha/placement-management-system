import React, { useState } from "react";
import { api } from "../api";

function Login({ setUser, setShowLogin }) {
  const [data, setData] = useState({
    username: "",
    password: ""
  });

  const handleLogin = async () => {
    try {
      const found = await api.login(data);
      setUser(found);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="login-container">
      <div className="card">
        <h2>Login</h2>

        <input
          placeholder="Username"
          onChange={(e)=>setData({...data, username:e.target.value})}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setData({...data, password:e.target.value})}
        />

        <button className="submit-btn" onClick={handleLogin}>
          Login
        </button>

        <p onClick={()=>setShowLogin(false)} style={{cursor:"pointer", color:"blue"}}>
          New user? Register
        </p>
      </div>
    </div>
  );
}

export default Login;