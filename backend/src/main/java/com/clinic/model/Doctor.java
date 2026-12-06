package com.clinic.model;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity @Table(name="doctors")
public class Doctor {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String name;
 @Column(name="specialization", nullable=false) private String specialization;
 @Column(nullable=false) private BigDecimal fee;
 private String phone;
 @Column(name="photo_url") private String photoUrl;
 @Column(name="available_slots") private String availableSlots;
 public Doctor() {}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public String getName(){return name;} public void setName(String v){name=v;}
 public String getSpecialization(){return specialization;} public void setSpecialization(String v){specialization=v;}
 public BigDecimal getFee(){return fee;} public void setFee(BigDecimal v){fee=v;}
 public String getPhone(){return phone;} public void setPhone(String v){phone=v;}
 public String getPhotoUrl(){return photoUrl;} public void setPhotoUrl(String v){photoUrl=v;}
 public String getAvailableSlots(){return availableSlots;} public void setAvailableSlots(String v){availableSlots=v;}
}
