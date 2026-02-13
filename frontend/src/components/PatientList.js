import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import "./PatientList.css";

function PatientList() {
  const [patients, setPatients] = useState([]);
  const [editingPatient, setEditingPatient] = useState(null);

  const [page, setPage] = useState(0);
  const size = 5;

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [disease, setDisease] = useState("");

  const [searchName, setSearchName] = useState("");
  const [searchDisease, setSearchDisease] = useState("");

  // 🔁 FETCH PATIENTS
  const fetchPatients = useCallback(() => {
    axios
      .get(`http://localhost:8080/patients?page=${page}&size=${size}`)
      .then((res) => setPatients(res.data.data.content))
      .catch((err) => console.error(err));
  }, [page]);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  // 🔍 SEARCH
  const searchPatients = () => {
    let url = "http://localhost:8080/patients/search";
    if (searchName) url += `?name=${searchName}`;
    else if (searchDisease) url += `?disease=${searchDisease}`;

    axios.get(url).then((res) => setPatients(res.data.data));
  };

  // ❌ DELETE
  const deletePatient = (id) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      axios.delete(`http://localhost:8080/patients/${id}`).then(() => {
        fetchPatients();
        alert("Patient deleted successfully");
      });
    }
  };

  // ✏️ EDIT
  const handleEdit = (p) => {
    setEditingPatient(p);
    setName(p.name);
    setAge(p.age);
    setDisease(p.disease);
  };

  // 🧠 VALIDATION FUNCTION
  const validateForm = () => {
    if (name.trim() === "") {
      alert("Name is required");
      return false;
    }
    if (!age || age <= 0) {
      alert("Enter valid age");
      return false;
    }
    if (disease.trim() === "") {
      alert("Disease is required");
      return false;
    }
    return true;
  };

  // ➕ ADD
  const addPatient = () => {
    if (!validateForm()) return;

    axios
      .post("http://localhost:8080/patients", { name, age, disease })
      .then(() => {
        fetchPatients();
        alert("Patient added successfully");
        setName("");
        setAge("");
        setDisease("");
      });
  };

  // 🔄 UPDATE
  const updatePatient = () => {
    if (!validateForm()) return;

    axios
      .put(`http://localhost:8080/patients/${editingPatient.id}`, {
        name,
        age,
        disease,
      })
      .then(() => {
        fetchPatients();
        alert("Patient updated successfully");
        setEditingPatient(null);
        setName("");
        setAge("");
        setDisease("");
      });
  };

  return (
    <div className="container">
      <h2>Search Patient</h2>
      <input
        placeholder="Name"
        value={searchName}
        onChange={(e) => setSearchName(e.target.value)}
      />
      <input
        placeholder="Disease"
        value={searchDisease}
        onChange={(e) => setSearchDisease(e.target.value)}
      />
      <button onClick={searchPatients}>Search</button>
      <button onClick={() => { setPage(0); fetchPatients(); }}>Reset</button>

      <h2>{editingPatient ? "Update Patient" : "Add Patient"}</h2>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Age"
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <input
        placeholder="Disease"
        value={disease}
        onChange={(e) => setDisease(e.target.value)}
      />

      <button onClick={editingPatient ? updatePatient : addPatient}>
        {editingPatient ? "Update" : "Add"}
      </button>

      <h2>Patient List</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Disease</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.disease}</td>
              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => deletePatient(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button disabled={page === 0} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span>Page: {page + 1}</span>
        <button
          disabled={patients.length < size}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default PatientList;
