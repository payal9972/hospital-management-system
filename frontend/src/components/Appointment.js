import React, { useEffect, useState } from "react";
import axios from "axios";

// 🔹 Date formatter
const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function Appointment() {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);

  const [patientName, setPatientName] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [reason, setReason] = useState("");

  // 🔹 Fetch Appointments
  const fetchAppointments = () => {
    axios
      .get("http://localhost:8080/appointments")
      .then((res) => setAppointments(res.data))
      .catch(() => alert("Error fetching appointments"));
  };

  // 🔹 Fetch Patients for Dropdown
  const fetchPatients = () => {
    axios
      .get("http://localhost:8080/patients?page=0&size=100")
      .then((res) => setPatients(res.data.data.content))
      .catch(() => alert("Error fetching patients"));
  };

  // 🔹 Load data on page load
  useEffect(() => {
    fetchAppointments();
    fetchPatients();
  }, []);

  // 🔹 Add Appointment
  const addAppointment = () => {
    if (patientName === "") {
      alert("Patient name is required");
      return;
    }
    if (!appointmentDate) {
      alert("Appointment date is required");
      return;
    }
    if (reason.trim() === "") {
      alert("Reason is required");
      return;
    }

    axios
      .post("http://localhost:8080/appointments", {
        patientName,
        appointmentDate,
        reason,
      })
      .then(() => {
        alert("Appointment booked successfully");
        setPatientName("");
        setAppointmentDate("");
        setReason("");
        fetchAppointments();
      })
      .catch(() => alert("Error booking appointment"));
  };

  return (
    <div className="container" style={{ marginTop: "20px" }}>
      <h2>Book Appointment</h2>

      {/* ✅ PATIENT DROPDOWN */}
      <select
        value={patientName}
        onChange={(e) => setPatientName(e.target.value)}
      >
        <option value="">Select Patient</option>
        {patients.map((p) => (
          <option key={p.id} value={p.name}>
            {p.name}
          </option>
        ))}
      </select>

      {/* 📅 DATE */}
      <input
        type="date"
        value={appointmentDate}
        onChange={(e) => setAppointmentDate(e.target.value)}
      />

      <input
        placeholder="Reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />

      <button className="book-btn" onClick={addAppointment}>
        Book
      </button>

      <h2 style={{ marginTop: "30px" }}>Appointment List</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Date</th>
            <th>Reason</th>
          </tr>
        </thead>
        <tbody>
          {appointments.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No appointments found
              </td>
            </tr>
          ) : (
            appointments.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.patientName}</td>
                <td>{formatDate(a.appointmentDate)}</td>
                <td>{a.reason}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Appointment;
