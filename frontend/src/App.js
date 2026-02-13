import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import PatientList from "./components/PatientList";
import Appointment from "./components/Appointment";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const isLoggedIn = localStorage.getItem("loggedIn");

  return (
    <Router>
      {isLoggedIn && <Navbar />}

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
        />

        <Route
          path="/patients"
          element={isLoggedIn ? <PatientList /> : <Navigate to="/login" />}
        />

        <Route
          path="/appointments"
          element={isLoggedIn ? <Appointment /> : <Navigate to="/login" />}
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
