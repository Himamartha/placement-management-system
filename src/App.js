import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(true);
  const [users, setUsers] = useState([]);

  // Add user (with unique username check)
  const addUser = (newUser) => {
    const exists = users.some(u => u.username === newUser.username);
    if (exists) return false;

    setUsers([...users, newUser]);
    return true;
  };

  if (user) return <Dashboard user={user} />;

  return showLogin ? (
    <Login setUser={setUser} setShowLogin={setShowLogin} users={users} />
  ) : (
    <Register setShowLogin={setShowLogin} addUser={addUser} />
  );
}

export default App;