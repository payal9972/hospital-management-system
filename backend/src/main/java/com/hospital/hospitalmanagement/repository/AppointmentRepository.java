package com.hospital.hospitalmanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.hospital.hospitalmanagement.entity.Appointment;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
}
