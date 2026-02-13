package com.hospital.hospitalmanagement.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hospital.hospitalmanagement.dto.ApiResponse;
import com.hospital.hospitalmanagement.dto.PatientDTO;
import com.hospital.hospitalmanagement.entity.Patient;
import com.hospital.hospitalmanagement.exception.ResourceNotFoundException;
import com.hospital.hospitalmanagement.repository.PatientRepository;

import jakarta.validation.Valid;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/patients")
public class PatientController {

    @Autowired
    private PatientRepository patientRepository;

    // ✅ GET ALL (Pagination)
    @GetMapping
    public ResponseEntity<ApiResponse<Page<PatientDTO>>> getAllPatients(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        Pageable pageable = PageRequest.of(page, size);
        Page<Patient> patientPage = patientRepository.findAll(pageable);

        Page<PatientDTO> dtoPage = patientPage.map(this::convertToDTO);

        return ResponseEntity.ok(
                new ApiResponse<>("SUCCESS", "Patients fetched successfully", dtoPage)
        );
    }

    // ✅ SAVE
    @PostMapping
    public ResponseEntity<ApiResponse<PatientDTO>> savePatient(
            @Valid @RequestBody Patient patient) {

        Patient saved = patientRepository.save(patient);

        return ResponseEntity.ok(
                new ApiResponse<>("SUCCESS", "Patient saved successfully",
                        convertToDTO(saved))
        );
    }

    // ✅ UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<PatientDTO>> updatePatient(
            @PathVariable Long id,
            @Valid @RequestBody Patient patient) {

        Patient existing = patientRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Patient not found with id " + id)
                );

        existing.setName(patient.getName());
        existing.setAge(patient.getAge());
        existing.setDisease(patient.getDisease());

        Patient updated = patientRepository.save(existing);

        return ResponseEntity.ok(
                new ApiResponse<>("SUCCESS", "Patient updated successfully",
                        convertToDTO(updated))
        );
    }

    // ✅ DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> deletePatient(@PathVariable Long id) {

        Patient patient = patientRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Patient not found with id " + id)
                );

        patientRepository.delete(patient);

        return ResponseEntity.ok(
                new ApiResponse<>("SUCCESS", "Patient deleted successfully", null)
        );
    }

    // ✅ SEARCH
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<PatientDTO>>> searchPatients(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String disease) {

        List<Patient> patients;

        if (name != null && !name.isEmpty()) {
            patients = patientRepository.findByNameContainingIgnoreCase(name);
        } else if (disease != null && !disease.isEmpty()) {
            patients = patientRepository.findByDiseaseContainingIgnoreCase(disease);
        } else {
            patients = patientRepository.findAll();
        }

        List<PatientDTO> dtoList = patients.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        return ResponseEntity.ok(
                new ApiResponse<>("SUCCESS", "Patients fetched successfully", dtoList)
        );
    }

    // 🔁 ENTITY → DTO
    private PatientDTO convertToDTO(Patient patient) {
        return new PatientDTO(
                patient.getId(),
                patient.getName(),
                patient.getAge(),
                patient.getDisease()
        );
    }
}
