package com.clinic.controller;
import com.clinic.dto.PaymentRequest; import com.clinic.model.*; import com.clinic.repository.*;
import org.springframework.web.bind.annotation.*; import java.time.LocalDate; import java.util.List; import java.util.UUID;
@RestController @RequestMapping("/api/payments") @CrossOrigin(origins="http://localhost:5173")
public class PaymentController {
 private final PaymentRepository repo; private final AppointmentRepository appointments;
 public PaymentController(PaymentRepository r,AppointmentRepository a){repo=r;appointments=a;}
 @GetMapping public List<Payment> all(){return repo.findAll();}
 @PostMapping public Payment create(@RequestBody PaymentRequest r){
  Appointment a=appointments.findById(r.appointmentId()).orElseThrow();
  if(!"Confirmed".equals(a.getStatus()) && !"Completed".equals(a.getStatus()))
   throw new IllegalArgumentException("Only confirmed or completed appointments can be invoiced");
  Payment p=new Payment();p.setAppointment(a);p.setAmount(a.getFee());p.setPaymentDate(LocalDate.now());
  p.setInvoiceNumber("CL-"+UUID.randomUUID().toString().substring(0,8).toUpperCase());return repo.save(p);
 }
}
