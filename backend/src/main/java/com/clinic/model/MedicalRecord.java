package com.clinic.model;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity @Table(name="medical_records")
public class MedicalRecord {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false) @JoinColumn(name="patient_id") private Patient patient;
 @Column(name="record_date",nullable=false) private LocalDate recordDate;
 @Column(nullable=false,columnDefinition="TEXT") private String note;
 public MedicalRecord(){}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public Patient getPatient(){return patient;} public void setPatient(Patient v){patient=v;}
 public LocalDate getRecordDate(){return recordDate;} public void setRecordDate(LocalDate v){recordDate=v;}
 public String getNote(){return note;} public void setNote(String v){note=v;}
}
