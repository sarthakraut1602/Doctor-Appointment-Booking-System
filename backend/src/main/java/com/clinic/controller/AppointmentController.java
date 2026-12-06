package com.clinic.controller;
import com.clinic.dto.*; import com.clinic.model.*; import com.clinic.repository.*;
import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/appointments") @CrossOrigin(origins="http://localhost:5173")
public class AppointmentController {
 private final AppointmentRepository appointments; private final PatientRepository patients; private final DoctorRepository doctors;
 public AppointmentController(AppointmentRepository a,PatientRepository p,DoctorRepository d){appointments=a;patients=p;doctors=d;}
 @GetMapping public List<Appointment> all(){return appointments.findAll();}
 @PostMapping public Appointment create(@RequestBody AppointmentRequest r){
  Patient p;
  if(r.patientId()!=null) p=patients.findById(r.patientId()).orElseThrow();
  else {p=new Patient();p.setName(r.patientName());p.setPhone(r.patientPhone());p=patients.save(p);}
  Doctor d=doctors.findById(r.doctorId()).orElseThrow();
  Appointment a=new Appointment();a.setPatient(p);a.setDoctor(d);a.setAppointmentDate(r.appointmentDate());
  a.setAppointmentTime(r.appointmentTime());a.setReason(r.reason());a.setStatus("Pending");a.setFee(d.getFee());
  return appointments.save(a);
 }
 @PatchMapping("/{id}/status") public Appointment status(@PathVariable Long id,@RequestBody StatusRequest r){
  Appointment a=appointments.findById(id).orElseThrow();
  if(!List.of("Pending","Confirmed","Completed","Cancelled").contains(r.status())) throw new IllegalArgumentException("Invalid status");
  a.setStatus(r.status());return appointments.save(a);
 }
}
