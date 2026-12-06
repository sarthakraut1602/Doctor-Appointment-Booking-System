USE clinic_management;
SHOW TABLES;
SELECT id, name, specialization, fee, phone, available_slots
FROM doctors ORDER BY id;
