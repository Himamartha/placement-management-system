import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(true);

  if (user) return <Dashboard user={user} />;

  return showLogin ? (
    <Login setUser={setUser} setShowLogin={setShowLogin} />
  ) : (
    <Register setShowLogin={setShowLogin} />
  );
}

export default App;