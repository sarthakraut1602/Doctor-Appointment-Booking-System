package com.clinic.controller;
import com.clinic.dto.ScheduleRequest; import com.clinic.model.*; import com.clinic.repository.*;
import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/schedules") @CrossOrigin(origins="http://localhost:5173")
public class ScheduleController {
 private final DoctorScheduleRepository repo; private final DoctorRepository doctors;
 public ScheduleController(DoctorScheduleRepository r,DoctorRepository d){repo=r;doctors=d;}
 @GetMapping public List<DoctorSchedule> all(){return repo.findAll();}
 @PostMapping public DoctorSchedule create(@RequestBody ScheduleRequest r){
  DoctorSchedule s=new DoctorSchedule();s.setDoctor(doctors.findById(r.doctorId()).orElseThrow());
  s.setScheduleDate(r.scheduleDate());s.setAvailableSlots(r.availableSlots());return repo.save(s);
 }
}
