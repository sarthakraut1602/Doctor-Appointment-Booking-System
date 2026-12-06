package com.clinic.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity @Table(name="doctor_schedules")
public class DoctorSchedule {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false) @JoinColumn(name="doctor_id") private Doctor doctor;
 @Column(name="schedule_date",nullable=false) private LocalDate scheduleDate;
 @Column(name="available_slots",nullable=false) private String availableSlots;
 public DoctorSchedule(){}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public Doctor getDoctor(){return doctor;} public void setDoctor(Doctor v){doctor=v;}
 public LocalDate getScheduleDate(){return scheduleDate;} public void setScheduleDate(LocalDate v){scheduleDate=v;}
 public String getAvailableSlots(){return availableSlots;} public void setAvailableSlots(String v){availableSlots=v;}
}
