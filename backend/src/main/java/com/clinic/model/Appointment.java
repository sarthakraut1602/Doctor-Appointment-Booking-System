package com.clinic.model;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
@Entity @Table(name="appointments")
public class Appointment {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false) @JoinColumn(name="patient_id") private Patient patient;
 @ManyToOne(optional=false) @JoinColumn(name="doctor_id") private Doctor doctor;
 @Column(name="appointment_date",nullable=false) private LocalDate appointmentDate;
 @Column(name="appointment_time",nullable=false) private String appointmentTime;
 private String reason;
 @Column(nullable=false) private String status="Pending";
 @Column(nullable=false) private BigDecimal fee;
 @Column(name="created_at",insertable=false,updatable=false) private LocalDateTime createdAt;
 public Appointment(){}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public Patient getPatient(){return patient;} public void setPatient(Patient v){patient=v;}
 public Doctor getDoctor(){return doctor;} public void setDoctor(Doctor v){doctor=v;}
 public LocalDate getAppointmentDate(){return appointmentDate;} public void setAppointmentDate(LocalDate v){appointmentDate=v;}
 public String getAppointmentTime(){return appointmentTime;} public void setAppointmentTime(String v){appointmentTime=v;}
 public String getReason(){return reason;} public void setReason(String v){reason=v;}
 public String getStatus(){return status;} public void setStatus(String v){status=v;}
 public BigDecimal getFee(){return fee;} public void setFee(BigDecimal v){fee=v;}
 public LocalDateTime getCreatedAt(){return createdAt;}
}
