package com.clinic.controller;
import com.clinic.model.Doctor;
import com.clinic.repository.DoctorRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/doctors") @CrossOrigin(origins="http://localhost:5173")
public class DoctorController {
 private final DoctorRepository repo;
 public DoctorController(DoctorRepository repo){this.repo=repo;}
 @GetMapping public List<Doctor> all(){return repo.findAll();}
 @PostMapping public Doctor create(@RequestBody Doctor d){d.setId(null);return repo.save(d);}
 @PutMapping("/{id}") public Doctor update(@PathVariable Long id,@RequestBody Doctor d){
  Doctor x=repo.findById(id).orElseThrow(); x.setName(d.getName());x.setSpecialization(d.getSpecialization());
  x.setFee(d.getFee());x.setPhone(d.getPhone());x.setPhotoUrl(d.getPhotoUrl());x.setAvailableSlots(d.getAvailableSlots());return repo.save(x);
 }
 @DeleteMapping("/{id}") public void delete(@PathVariable Long id){repo.deleteById(id);}
}
