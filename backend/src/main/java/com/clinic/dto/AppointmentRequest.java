package com.clinic.dto;
import java.time.LocalDate;
public record AppointmentRequest(Long patientId, String patientName, String patientPhone,
 Long doctorId, LocalDate appointmentDate, String appointmentTime, String reason) {}
