package com.clinic.dto;
import java.time.LocalDate;
public record PrescriptionRequest(Long patientId, LocalDate prescriptionDate, String medicine) {}
