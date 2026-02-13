import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
  const [patientCount, setPatientCount] = useState(0);
  const [appointmentCount, setAppointmentCount] = useState(0);

  useEffect(() => {
    // Total patients
    axios
      .get("http://localhost:8080/patients?page=0&size=1000")
      .then((res) => setPatientCount(res.data.data.content.length));

    // Total appointments
    axios
      .get("http://localhost:8080/appointments")
      .then((res) => setAppointmentCount(res.data.length));
  }, []);

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      <div className="card-container">
        <div className="card">
          <h3>Total Patients</h3>
          <p>{patientCount}</p>
        </div>

        <div className="card">
          <h3>Total Appointments</h3>
          <p>{appointmentCount}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
