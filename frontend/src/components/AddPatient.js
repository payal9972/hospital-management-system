import { useState } from "react";
import { addPatient } from "../services/patientService";

function AddPatient({ onSuccess }) {
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    disease: ""
  });

  const handleChange = (e) => {
    setPatient({ ...patient, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addPatient(patient);
    onSuccess(); // refresh list
    setPatient({ name: "", age: "", disease: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Patient</h3>

      <input name="name" placeholder="Name" value={patient.name} onChange={handleChange} />
      <input name="age" placeholder="Age" value={patient.age} onChange={handleChange} />
      <input name="disease" placeholder="Disease" value={patient.disease} onChange={handleChange} />

      <button type="submit">Add</button>
    </form>
  );
}

export default AddPatient;
