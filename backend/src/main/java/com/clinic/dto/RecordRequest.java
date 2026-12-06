package com.clinic.dto;
import java.time.LocalDate;
public record RecordRequest(Long patientId, LocalDate recordDate, String note) {}
