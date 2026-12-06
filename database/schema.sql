CREATE DATABASE IF NOT EXISTS clinic_management
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE clinic_management;

CREATE TABLE IF NOT EXISTS doctors (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  specialization VARCHAR(100) NOT NULL,
  fee DECIMAL(10,2) NOT NULL DEFAULT 0,
  phone VARCHAR(20),
  photo_url VARCHAR(500),
  available_slots VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS patients (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160),
  phone VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS appointments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  patient_id BIGINT NOT NULL,
  doctor_id BIGINT NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time VARCHAR(30) NOT NULL,
  reason VARCHAR(1000),
  status VARCHAR(30) NOT NULL DEFAULT 'Pending',
  fee DECIMAL(10,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_appointment_patient FOREIGN KEY (patient_id) REFERENCES patients(id),
  CONSTRAINT fk_appointment_doctor FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);

CREATE TABLE IF NOT EXISTS medical_records (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  patient_id BIGINT NOT NULL,
  record_date DATE NOT NULL,
  note TEXT NOT NULL,
  CONSTRAINT fk_record_patient FOREIGN KEY (patient_id) REFERENCES patients(id)
);

CREATE TABLE IF NOT EXISTS prescriptions (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  patient_id BIGINT NOT NULL,
  prescription_date DATE NOT NULL,
  medicine TEXT NOT NULL,
  CONSTRAINT fk_prescription_patient FOREIGN KEY (patient_id) REFERENCES patients(id)
);

CREATE TABLE IF NOT EXISTS doctor_schedules (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  doctor_id BIGINT NOT NULL,
  schedule_date DATE NOT NULL,
  available_slots VARCHAR(500) NOT NULL,
  CONSTRAINT fk_schedule_doctor FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);

CREATE TABLE IF NOT EXISTS payments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  appointment_id BIGINT NOT NULL,
  invoice_number VARCHAR(40) NOT NULL UNIQUE,
  amount DECIMAL(10,2) NOT NULL,
  payment_date DATE NOT NULL,
  CONSTRAINT fk_payment_appointment FOREIGN KEY (appointment_id) REFERENCES appointments(id)
);

INSERT INTO doctors (name, specialization, fee, phone, photo_url, available_slots)
SELECT 'Dr. Aditi Kulkarni','General Physician',500,'9876543210',
'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=480&q=90',
'10:00 AM,11:30 AM,04:00 PM'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Aditi Kulkarni');

INSERT INTO doctors (name, specialization, fee, phone, photo_url, available_slots)
SELECT 'Dr. Rohan Mehta','Cardiologist',900,'9876543211',
'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=480&q=90',
'09:30 AM,12:00 PM,05:00 PM'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Rohan Mehta');

INSERT INTO doctors (name, specialization, fee, phone, photo_url, available_slots)
SELECT 'Dr. Neha Shah','Dermatologist',700,'9876543212',
'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=480&q=90',
'10:30 AM,01:00 PM,03:30 PM'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Neha Shah');

INSERT INTO doctors (name, specialization, fee, phone, photo_url, available_slots)
SELECT 'Dr. Kabir Desai','Neurologist',1000,'9876543213',
'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=480&q=90',
'09:00 AM,12:30 PM,04:30 PM'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Kabir Desai');

INSERT INTO doctors (name, specialization, fee, phone, photo_url, available_slots)
SELECT 'Dr. Meera Iyer','Pediatrician',650'9876543214',
'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=480&q=90',
'10:00 AM,01:30 PM,05:30 PM'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Meera Iyer');

INSERT INTO doctors (name, specialization, fee, phone, photo_url, available_slots)
SELECT 'Dr. Arjun Patil','Orthopedician',800,'9876543215',
'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=480&q=90',
'09:30 AM,11:00 AM,03:00 PM'
WHERE NOT EXISTS (SELECT 1 FROM doctors WHERE name='Dr. Arjun Patil');
