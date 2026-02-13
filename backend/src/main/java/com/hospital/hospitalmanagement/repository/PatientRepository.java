package com.hospital.hospitalmanagement.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.hospital.hospitalmanagement.entity.Patient;


public interface PatientRepository extends JpaRepository<Patient, Long> {
	List<Patient> findByNameContainingIgnoreCase(String name);

    List<Patient> findByDiseaseContainingIgnoreCase(String disease);
}
