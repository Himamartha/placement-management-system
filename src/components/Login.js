import React, { useState } from "react";

function Login({ setUser, setShowLogin, users }) {
  const [data, setData] = useState({
    username: "",
    password: ""
  });

  const handleLogin = () => {
    const found = users.find(
      u => u.username === data.username && u.password === data.password
    );

    if (found) {
      setUser(found);
    } else {
      alert("Invalid credentials");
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