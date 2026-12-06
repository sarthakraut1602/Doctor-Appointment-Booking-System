package com.clinic.dto;
import java.time.LocalDate;
public record ScheduleRequest(Long doctorId, LocalDate scheduleDate, String availableSlots) {}
