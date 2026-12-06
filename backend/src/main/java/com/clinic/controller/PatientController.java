package com.clinic.controller;
import com.clinic.model.Patient; import com.clinic.repository.PatientRepository;
import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/patients") @CrossOrigin(origins="http://localhost:5173")
public class PatientController {
 private final PatientRepository repo; public PatientController(PatientRepository repo){this.repo=repo;}
 @GetMapping public List<Patient> all(){return repo.findAll();}
 @PostMapping public Patient create(@RequestBody Patient p){p.setId(null);return repo.save(p);}
}
