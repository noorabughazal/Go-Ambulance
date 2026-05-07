DROP DATABASE IF EXISTS ambulance_go;
CREATE DATABASE ambulance_go;
USE ambulance_go;
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    role ENUM('patient','driver','admin') DEFAULT 'patient',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE hospitals (
    hospital_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    location VARCHAR(200) NOT NULL,
    capacity INT DEFAULT 0
);
CREATE TABLE ambulances (
    ambulance_id INT AUTO_INCREMENT PRIMARY KEY,
    plate_no VARCHAR(20) UNIQUE NOT NULL,
    driver_name VARCHAR(100) NOT NULL,
    status ENUM('available','busy','maintenance') DEFAULT 'available',
    hospital_id INT,
    FOREIGN KEY (hospital_id) REFERENCES hospitals(hospital_id)
);
CREATE TABLE requests (
    request_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    ambulance_id INT,
    hospital_id INT,
    pickup_location VARCHAR(200) NOT NULL,
    drop_location VARCHAR(200),
    status ENUM('pending','accepted','completed','canceled') DEFAULT 'pending',
    requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (ambulance_id) REFERENCES ambulances(ambulance_id),
    FOREIGN KEY (hospital_id) REFERENCES hospitals(hospital_id)
);
CREATE TABLE logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    request_id INT,
    action VARCHAR(150),
    log_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (request_id) REFERENCES requests(request_id)
);
