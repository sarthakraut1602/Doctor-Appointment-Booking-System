package com.clinic.controller;
import com.clinic.dto.PrescriptionRequest; import com.clinic.model.*; import com.clinic.repository.*;
import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/prescriptions") @CrossOrigin(origins="http://localhost:5173")
public class PrescriptionController {
 private final PrescriptionRepository repo; private final PatientRepository patients;
 public PrescriptionController(PrescriptionRepository r,PatientRepository p){repo=r;patients=p;}
 @GetMapping public List<Prescription> all(){return repo.findAll();}
 @PostMapping public Prescription create(@RequestBody PrescriptionRequest r){
  Prescription x=new Prescription();x.setPatient(patients.findById(r.patientId()).orElseThrow());
  x.setPrescriptionDate(r.prescriptionDate());x.setMedicine(r.medicine());return repo.save(x);
 }
}
