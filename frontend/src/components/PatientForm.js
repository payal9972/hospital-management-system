import React, { useState } from "react";
import axios from "axios";

function PatientForm({ fetchPatients, editingPatient, setEditingPatient }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [disease, setDisease] = useState("");

  // 🔄 Edit mode fill
  React.useEffect(() => {
    if (editingPatient) {
      setName(editingPatient.name);
      setAge(editingPatient.age);
      setDisease(editingPatient.disease);
    }
  }, [editingPatient]);

  const handleSubmit = () => {
    if (editingPatient) {
      // UPDATE
      axios
        .put(`http://localhost:8080/patients/${editingPatient.id}`, {
          name,
          age,
          disease,
        })
        .then(() => {
          fetchPatients();
          setEditingPatient(null);
          clearForm();
        });
    } else {
      // ADD
      axios
        .post("http://localhost:8080/patients", {
          name,
          age,
          disease,
        })
        .then(() => {
          fetchPatients();
          clearForm();
        });
    }
  };

  const clearForm = () => {
    setName("");
    setAge("");
    setDisease("");
  };

  return (
    <div>
      <h2>{editingPatient ? "Edit Patient" : "Add Patient"}</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <input
        placeholder="Disease"
        value={disease}
        onChange={(e) => setDisease(e.target.value)}
      />

      <button onClick={handleSubmit}>
        {editingPatient ? "Update" : "Add"}
      </button>
    </div>
  );
}

export default PatientForm;
