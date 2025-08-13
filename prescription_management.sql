-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 13, 2025 at 02:44 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `prescription_management`
--

-- --------------------------------------------------------

--
-- Table structure for table `prescription_table`
--

CREATE TABLE `prescription_table` (
  `prescription_id` varchar(10) NOT NULL,
  `patient_name` varchar(200) NOT NULL,
  `age` varchar(150) NOT NULL,
  `phone_no` varchar(150) NOT NULL,
  `gender` varchar(150) NOT NULL,
  `patient_type` varchar(150) NOT NULL,
  `location` varchar(150) NOT NULL,
  `dr_name` varchar(150) NOT NULL,
  `prescription_date` varchar(50) NOT NULL,
  `spo2` varchar(150) NOT NULL,
  `weight` varchar(150) NOT NULL,
  `hospital_name` varchar(150) NOT NULL,
  `temperature` varchar(150) NOT NULL,
  `bp` varchar(150) NOT NULL,
  `instruction` varchar(150) NOT NULL,
  `advice` varchar(150) NOT NULL,
  `follow_up` varchar(150) NOT NULL,
  `diagnosis` varchar(150) NOT NULL,
  `medicine` varchar(150) NOT NULL,
  `medicine_type` varchar(150) NOT NULL,
  `duration` varchar(150) NOT NULL,
  `intake` varchar(150) NOT NULL,
  `med_instruction` varchar(150) NOT NULL,
  `morning` varchar(150) NOT NULL,
  `afternoon` varchar(150) NOT NULL,
  `night` varchar(150) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `prescription_table`
--

INSERT INTO `prescription_table` (`prescription_id`, `patient_name`, `age`, `phone_no`, `gender`, `patient_type`, `location`, `dr_name`, `prescription_date`, `spo2`, `weight`, `hospital_name`, `temperature`, `bp`, `instruction`, `advice`, `follow_up`, `diagnosis`, `medicine`, `medicine_type`, `duration`, `intake`, `med_instruction`, `morning`, `afternoon`, `night`, `created_at`) VALUES
('PID001', 'Deepak', '54', '7895612301', 'Male', 'New', 'chennai', 'Dr.Alexandar', '2025-08-05', 'Testing', '60', 'Kauvery Hospital', '90', '170\\25', 'Testing', 'Testing', 'Testing', 'Testing', 'METOPROLOL 25 MG,ENALAPRIL 2.5 MG', 'mg,dl', '2,4', 'before_food,after_food', 'Testing,Testing', '1,1', '1,0', '1,1', '2025-08-12 10:23:14'),
('PID002', 'John', '54', '7895612301', 'Male', 'New', 'chennai', 'Dr.Alexandar', '2025-08-05', 'Testing', '60', 'Kauvery Hospital', '90', '170\\25', 'Testing', 'Testing', 'Testing', 'Testing', 'METOPROLOL 25 MG,BETADINE OINTMENT 15GM', 'mg,dl', '2 ,4', 'before_food,after_food', 'Testing,Testing', '1,1', '1,0', '1,1', '2025-08-13 07:23:40');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `prescription_table`
--
ALTER TABLE `prescription_table`
  ADD PRIMARY KEY (`prescription_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
