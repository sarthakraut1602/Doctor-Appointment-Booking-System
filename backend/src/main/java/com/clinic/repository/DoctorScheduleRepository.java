package com.clinic.repository;
import com.clinic.model.DoctorSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
public interface DoctorScheduleRepository extends JpaRepository<DoctorSchedule, Long> {}
