package com.clinic.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity @Table(name="prescriptions")
public class Prescription {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false) @JoinColumn(name="patient_id") private Patient patient;
 @Column(name="prescription_date",nullable=false) private LocalDate prescriptionDate;
 @Column(nullable=false,columnDefinition="TEXT") private String medicine;
 public Prescription(){}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public Patient getPatient(){return patient;} public void setPatient(Patient v){patient=v;}
 public LocalDate getPrescriptionDate(){return prescriptionDate;} public void setPrescriptionDate(LocalDate v){prescriptionDate=v;}
 public String getMedicine(){return medicine;} public void setMedicine(String v){medicine=v;}
}
