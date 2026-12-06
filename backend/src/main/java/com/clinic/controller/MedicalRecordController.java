package com.clinic.controller;
import com.clinic.dto.RecordRequest; import com.clinic.model.*; import com.clinic.repository.*;
import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/medical-records") @CrossOrigin(origins="http://localhost:5173")
public class MedicalRecordController {
 private final MedicalRecordRepository repo; private final PatientRepository patients;
 public MedicalRecordController(MedicalRecordRepository r,PatientRepository p){repo=r;patients=p;}
 @GetMapping public List<MedicalRecord> all(){return repo.findAll();}
 @PostMapping public MedicalRecord create(@RequestBody RecordRequest r){
  MedicalRecord m=new MedicalRecord();m.setPatient(patients.findById(r.patientId()).orElseThrow());
  m.setRecordDate(r.recordDate());m.setNote(r.note());return repo.save(m);
 }
}
