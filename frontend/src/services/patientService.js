import axios from "axios";

const API_URL = "http://localhost:8080/patients";

export const getPatients = (page = 0, size = 5) =>
  axios.get(`${API_URL}?page=${page}&size=${size}`);

export const addPatient = (patient) =>
  axios.post(API_URL, patient);

export const deletePatient = (id) =>
  axios.delete(`${API_URL}/${id}`);
