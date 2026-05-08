import React, { useState } from "react";
import AddStudent from "./AddStudent";
import ScheduleForm from "./ScheduleForm";
import SearchStudent from "./SearchStudent";

function Dashboard({ user }) {
  const [page, setPage] = useState("");

  return (
    <div className="app-container">

      <div className="sidebar">
        <h2>{user.role.toUpperCase()}</h2>

        {/* UNIVERSITY */}
        {user.role === "university" && (
          <>
            <button onClick={()=>setPage("addStudent")}>Add Student</button>
          </>
        )}

        {/* CORPORATE */}
        {user.role === "corporate" && (
          <>
            <button onClick={()=>setPage("schedule")}>Schedule</button>
            <button onClick={()=>setPage("search")}>Search</button>
          </>
        )}
      </div>

      <div className="main-content">
        {page === "addStudent" && <AddStudent />}
        {page === "schedule" && <ScheduleForm />}
        {page === "search" && <SearchStudent />}
      </div>

    </div>
  );
}

export default Dashboard;