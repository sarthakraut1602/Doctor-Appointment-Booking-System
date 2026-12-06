package com.clinic.model;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
@Entity @Table(name="payments")
public class Payment {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @OneToOne(optional=false) @JoinColumn(name="appointment_id",unique=true) private Appointment appointment;
 @Column(name="invoice_number",nullable=false,unique=true) private String invoiceNumber;
 @Column(nullable=false) private BigDecimal amount;
 @Column(name="payment_date",nullable=false) private LocalDate paymentDate;
 public Payment(){}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public Appointment getAppointment(){return appointment;} public void setAppointment(Appointment v){appointment=v;}
 public String getInvoiceNumber(){return invoiceNumber;} public void setInvoiceNumber(String v){invoiceNumber=v;}
 public BigDecimal getAmount(){return amount;} public void setAmount(BigDecimal v){amount=v;}
 public LocalDate getPaymentDate(){return paymentDate;} public void setPaymentDate(LocalDate v){paymentDate=v;}
}
