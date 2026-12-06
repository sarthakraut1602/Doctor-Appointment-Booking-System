package com.clinic.controller;
import org.springframework.http.*; import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestControllerAdvice
public class ApiExceptionHandler {
 @ExceptionHandler(Exception.class)
 public ResponseEntity<Map<String,String>> handle(Exception ex){
  return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()==null?"Request failed":ex.getMessage()));
 }
}
