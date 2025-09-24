-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 23, 2025 at 01:10 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `homespot`
--

-- --------------------------------------------------------

--
-- Table structure for table `address`
--

CREATE TABLE `address` (
  `id` int(11) NOT NULL,
  `ward_id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `address`
--

INSERT INTO `address` (`id`, `ward_id`, `name`) VALUES
(1, 1, 'Maple Street'),
(2, 1, 'Oak Avenue'),
(3, 1, 'Pine Road'),
(4, 2, 'Lakeview Drive'),
(5, 2, 'Riverbend Lane'),
(6, 2, 'Forest Path'),
(7, 3, 'Highland Road'),
(8, 3, 'Cedar Lane'),
(9, 3, 'Summit Avenue'),
(10, 4, 'Broadway Street'),
(11, 4, 'Parkside Drive'),
(12, 4, 'Willow Way'),
(13, 5, 'Main Street'),
(14, 5, 'Market Road'),
(15, 5, 'Church Avenue'),
(16, 6, 'Dockside Street'),
(17, 6, 'Fisherman’s Lane'),
(18, 6, 'Lighthouse Road'),
(19, 7, 'Stonebridge Street'),
(20, 7, 'Mill Road'),
(21, 7, 'Heritage Avenue'),
(22, 8, 'Sunrise Boulevard'),
(23, 8, 'Meadow Lane'),
(24, 8, 'Elm Street'),
(25, 9, 'Bridgeview Road'),
(26, 9, 'Harborview Street'),
(27, 9, 'Bay Street'),
(28, 10, 'Palm Avenue'),
(29, 10, 'Coconut Road'),
(30, 10, 'Garden Street'),
(31, 11, 'Seaside Drive'),
(32, 11, 'Oceanfront Road'),
(33, 11, 'Cliffside Lane');

-- --------------------------------------------------------

--
-- Table structure for table `agent_history`
--

CREATE TABLE `agent_history` (
  `id` bigint(20) NOT NULL,
  `estate_id` int(11) NOT NULL,
  `agent_id` int(11) NOT NULL,
  `assigned_at` datetime NOT NULL DEFAULT current_timestamp(),
  `unassigned_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `agent_history`
--

INSERT INTO `agent_history` (`id`, `estate_id`, `agent_id`, `assigned_at`, `unassigned_at`) VALUES
(1, 1, 5, '2025-09-13 14:17:03', NULL),
(2, 2, 6, '2025-09-13 14:17:03', NULL),
(3, 3, 7, '2025-09-13 14:17:03', NULL),
(4, 4, 8, '2025-09-13 14:17:03', NULL),
(5, 5, 9, '2025-09-13 14:17:03', NULL),
(6, 6, 3, '2025-09-13 14:17:03', NULL),
(7, 7, 5, '2025-09-13 14:17:03', NULL),
(8, 8, 6, '2025-09-13 14:17:03', NULL),
(9, 9, 7, '2025-09-13 14:17:03', NULL),
(10, 10, 8, '2025-09-13 14:17:03', NULL),
(11, 11, 9, '2025-09-13 14:17:03', NULL),
(12, 12, 3, '2025-09-13 14:17:03', NULL),
(13, 13, 5, '2025-09-13 14:17:03', NULL),
(14, 14, 6, '2025-09-13 14:17:03', NULL),
(15, 15, 7, '2025-09-13 14:17:03', NULL),
(16, 16, 8, '2025-09-13 14:17:03', NULL),
(17, 17, 9, '2025-09-13 14:17:03', NULL),
(18, 18, 3, '2025-09-13 14:17:03', NULL),
(19, 19, 5, '2025-09-13 14:17:03', NULL),
(20, 20, 6, '2025-09-13 14:17:03', NULL),
(21, 48, 1, '2025-09-23 09:04:45', '2025-09-23 09:04:57'),
(22, 48, 1, '2025-09-23 09:04:57', '2025-09-23 09:15:44'),
(23, 48, 3, '2025-09-23 09:15:44', NULL),
(24, 47, 12, '2025-09-23 13:06:09', NULL),
(25, 45, 6, '2025-09-23 17:05:25', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `agent_profiles`
--

CREATE TABLE `agent_profiles` (
  `id` bigint(20) NOT NULL,
  `user_id` int(11) NOT NULL,
  `bio` text DEFAULT NULL,
  `experience_years` int(11) DEFAULT NULL,
  `successful_sales` int(11) DEFAULT 0,
  `profile_picture` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `agent_profiles`
--

INSERT INTO `agent_profiles` (`id`, `user_id`, `bio`, `experience_years`, `successful_sales`, `profile_picture`, `created_at`) VALUES
(1, 3, 'Passionate about helping families find their dream homes in the city center. Specializes in apartments and studios.', 3, 12, 'https://randomuser.me/api/portraits/women/44.jpg', '2025-09-23 04:35:44'),
(2, 5, 'Experienced agent with a focus on luxury houses and villas. Known for professional service and strong market knowledge.', 7, 34, 'https://randomuser.me/api/portraits/men/32.jpg', '2025-09-23 04:35:44'),
(3, 6, 'Dedicated to providing affordable housing solutions for students and young professionals. Friendly and approachable.', 2, 8, 'https://randomuser.me/api/portraits/women/65.jpg', '2025-09-23 04:35:44'),
(4, 7, 'Real estate agent specializing in commercial properties and office spaces. Strong background in business negotiations.', 5, 21, 'https://randomuser.me/api/portraits/men/45.jpg', '2025-09-23 04:35:44'),
(5, 8, 'Focused on modern apartments and shop houses. Known for quick response times and customer care.', 4, 15, 'https://randomuser.me/api/portraits/women/29.jpg', '2025-09-23 04:35:44'),
(6, 9, 'Trusted agent with over 10 years of experience in both rentals and sales. Reputation for closing deals smoothly.', 10, 56, 'https://randomuser.me/api/portraits/men/54.jpg', '2025-09-23 04:35:44'),
(7, 12, 'Tung Tung is an energetic agent known for creative marketing strategies and strong customer relationships. Specializes in modern houses and family-friendly neighborhoods.', 4, 18, 'https://randomuser.me/api/portraits/men/78.jpg', '2025-09-23 13:05:36');

-- --------------------------------------------------------

--
-- Table structure for table `agent_reviews`
--

CREATE TABLE `agent_reviews` (
  `id` bigint(20) NOT NULL,
  `agent_id` int(11) NOT NULL,
  `reviewer_id` int(11) NOT NULL,
  `rating` int(11) NOT NULL,
  `comment` text DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `agent_reviews`
--

INSERT INTO `agent_reviews` (`id`, `agent_id`, `reviewer_id`, `rating`, `comment`, `created_at`) VALUES
(1, 3, 1, 5, 'Alice was very helpful and patient. She found me the perfect studio in just a week.', '2025-09-23 04:38:53'),
(2, 3, 2, 4, 'Great service and good communication, though it took a bit longer than expected.', '2025-09-23 04:38:53'),
(3, 5, 10, 5, 'David is very professional and knows the market well. Highly recommended for luxury homes.', '2025-09-23 04:38:53'),
(4, 6, 11, 4, 'Emma helped me find an affordable apartment near my university. Very responsive.', '2025-09-23 04:38:53'),
(5, 6, 1, 5, 'Excellent service! Emma guided me through the whole process smoothly.', '2025-09-23 04:38:53'),
(6, 7, 2, 5, 'Frank is reliable and really good at negotiating. I got a great office space.', '2025-09-23 04:38:53'),
(7, 8, 4, 4, 'Grace was friendly and quick to respond. She found a nice shop house for my business.', '2025-09-23 04:38:53'),
(8, 9, 11, 5, 'Henry has years of experience, and it shows. He closed the deal faster than I expected.', '2025-09-23 04:38:53'),
(9, 9, 10, 5, 'Amazing service! Henry is trustworthy and very professional.', '2025-09-23 04:38:53');

-- --------------------------------------------------------

--
-- Table structure for table `amenities`
--

CREATE TABLE `amenities` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `amenities`
--

INSERT INTO `amenities` (`id`, `name`) VALUES
(9, 'Elevator'),
(2, 'Gym'),
(4, 'Hospital'),
(6, 'Park'),
(7, 'School'),
(8, 'Stadium'),
(5, 'Supermarket'),
(1, 'Swimming Pool'),
(3, 'Video Surveillance');

-- --------------------------------------------------------

--
-- Table structure for table `estate`
--

CREATE TABLE `estate` (
  `id` int(11) NOT NULL,
  `owner_id` int(11) NOT NULL,
  `estate_type_id` int(11) DEFAULT NULL,
  `address_id` int(11) NOT NULL,
  `area` decimal(38,2) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `agent_id` int(11) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `price` decimal(38,2) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `estate`
--

INSERT INTO `estate` (`id`, `owner_id`, `estate_type_id`, `address_id`, `area`, `created_at`, `agent_id`, `description`, `price`, `status`) VALUES
(1, 1, 1, 1, 75.50, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(2, 2, 1, 2, 68.20, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(3, 3, 1, 3, 82.75, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(4, 4, 2, 4, 150.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(5, 1, 2, 5, 180.30, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(6, 2, 2, 6, 200.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(7, 3, 3, 7, 40.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(8, 4, 3, 8, 38.50, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(9, 1, 3, 9, 45.20, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(10, 2, 4, 10, 120.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(11, 3, 4, 11, 95.75, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(12, 4, 4, 12, 110.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(13, 1, 5, 13, 160.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(14, 2, 5, 14, 145.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(15, 3, 5, 15, 170.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(16, 4, 6, 16, 300.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(17, 1, 6, 17, 500.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(18, 2, 6, 18, 420.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(19, 3, 1, 19, 85.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(20, 4, 2, 20, 210.00, '2025-09-13 14:13:06', NULL, NULL, NULL, NULL),
(45, 11, 1, 1, 1111.00, '2025-09-20 09:52:51', NULL, NULL, NULL, NULL),
(46, 11, 2, 1, 2222.00, '2025-09-20 10:04:25', NULL, NULL, NULL, NULL),
(47, 11, 2, 33, 1111.00, '2025-09-20 12:56:38', NULL, NULL, NULL, NULL),
(48, 11, 6, 14, 1233.98, '2025-09-23 09:00:57', NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `estate_amenities`
--

CREATE TABLE `estate_amenities` (
  `estate_id` int(11) NOT NULL,
  `amenity_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `estate_amenities`
--

INSERT INTO `estate_amenities` (`estate_id`, `amenity_id`) VALUES
(1, 2),
(1, 5),
(1, 7),
(2, 1),
(2, 4),
(2, 6),
(2, 9),
(3, 3),
(3, 5),
(3, 8),
(4, 2),
(4, 4),
(4, 7),
(4, 9),
(5, 1),
(5, 3),
(5, 6),
(6, 2),
(6, 5),
(6, 8),
(6, 9),
(7, 1),
(7, 4),
(7, 6),
(8, 3),
(8, 5),
(8, 7),
(8, 9),
(9, 2),
(9, 4),
(9, 8),
(10, 1),
(10, 3),
(10, 6),
(10, 7),
(11, 2),
(11, 5),
(11, 9),
(12, 1),
(12, 3),
(12, 4),
(12, 8),
(13, 2),
(13, 6),
(13, 7),
(14, 3),
(14, 5),
(14, 8),
(14, 9),
(15, 1),
(15, 2),
(15, 4),
(16, 5),
(16, 6),
(16, 7),
(16, 9),
(17, 2),
(17, 3),
(17, 8),
(18, 1),
(18, 4),
(18, 6),
(18, 7),
(19, 2),
(19, 5),
(19, 9),
(20, 3),
(20, 6),
(20, 7),
(20, 8),
(45, 3),
(45, 7),
(45, 9),
(46, 2),
(46, 4),
(46, 9),
(47, 3),
(47, 4),
(47, 8),
(48, 2),
(48, 8),
(48, 9);

-- --------------------------------------------------------

--
-- Table structure for table `estate_features`
--

CREATE TABLE `estate_features` (
  `estate_id` int(11) NOT NULL,
  `feature_id` int(11) NOT NULL,
  `value` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `estate_features`
--

INSERT INTO `estate_features` (`estate_id`, `feature_id`, `value`) VALUES
(1, 1, '2'),
(1, 4, '1'),
(1, 10, '1'),
(1, 14, '2'),
(1, 17, '1'),
(2, 2, '1'),
(2, 3, '2'),
(2, 5, '1'),
(2, 10, '1'),
(2, 15, '1'),
(3, 1, '1'),
(3, 2, '1'),
(3, 6, '1'),
(3, 11, '1'),
(3, 12, '1'),
(3, 16, '1'),
(4, 3, '2'),
(4, 4, '1'),
(4, 5, '1'),
(4, 9, '1'),
(4, 13, '2'),
(5, 1, '2'),
(5, 2, '1'),
(5, 7, '1'),
(5, 10, '1'),
(5, 14, '1'),
(5, 15, '1'),
(6, 2, '1'),
(6, 3, '2'),
(6, 5, '1'),
(6, 11, '1'),
(6, 16, '1'),
(7, 1, '1'),
(7, 4, '1'),
(7, 8, '1'),
(7, 12, '1'),
(7, 17, '1'),
(8, 2, '2'),
(8, 3, '1'),
(8, 5, '1'),
(8, 9, '1'),
(8, 13, '2'),
(9, 1, '2'),
(9, 2, '1'),
(9, 6, '1'),
(9, 10, '1'),
(9, 14, '1'),
(10, 3, '1'),
(10, 4, '2'),
(10, 7, '1'),
(10, 11, '1'),
(10, 15, '1'),
(11, 1, '1'),
(11, 2, '1'),
(11, 5, '1'),
(11, 12, '1'),
(11, 16, '1'),
(12, 3, '2'),
(12, 4, '1'),
(12, 6, '1'),
(12, 9, '1'),
(12, 13, '2'),
(13, 1, '1'),
(13, 2, '1'),
(13, 7, '1'),
(13, 10, '1'),
(13, 14, '1'),
(14, 3, '2'),
(14, 4, '1'),
(14, 5, '1'),
(14, 11, '1'),
(14, 15, '1'),
(15, 1, '1'),
(15, 2, '2'),
(15, 6, '1'),
(15, 12, '1'),
(15, 16, '1'),
(16, 3, '1'),
(16, 4, '1'),
(16, 7, '1'),
(16, 9, '1'),
(16, 13, '2'),
(17, 1, '2'),
(17, 2, '1'),
(17, 5, '1'),
(17, 10, '1'),
(17, 14, '1'),
(18, 3, '1'),
(18, 4, '2'),
(18, 6, '1'),
(18, 11, '1'),
(18, 15, '1'),
(19, 1, '1'),
(19, 2, '1'),
(19, 7, '1'),
(19, 12, '1'),
(19, 16, '1'),
(20, 3, '2'),
(20, 4, '1'),
(20, 5, '1'),
(20, 9, '1'),
(20, 13, '2'),
(45, 1, '11'),
(45, 2, '11'),
(45, 3, '11'),
(46, 1, '22'),
(46, 2, '22'),
(46, 3, '22'),
(47, 1, '13'),
(47, 2, '13'),
(47, 3, '13'),
(48, 1, '9'),
(48, 2, '9'),
(48, 3, '9');

-- --------------------------------------------------------

--
-- Table structure for table `estate_images`
--

CREATE TABLE `estate_images` (
  `id` int(11) NOT NULL,
  `estate_id` int(11) NOT NULL,
  `image_url` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `estate_images`
--

INSERT INTO `estate_images` (`id`, `estate_id`, `image_url`) VALUES
(1, 1, 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?cs=srgb&dl=pexels-binyamin-mellish-106399.jpg&fm=jpg'),
(2, 2, 'https://img.freepik.com/premium-photo/home-house-building-exterior-interior-design_1040413-203.jpg'),
(3, 3, 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?cs=srgb&dl=architecture-bungalow-daylight-1396122.jpg&fm=jpg'),
(4, 4, 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?cs=srgb&dl=pexels-binyamin-mellish-106399.jpg&fm=jpg'),
(5, 5, 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?cs=srgb&dl=architecture-bungalow-daylight-1396122.jpg&fm=jpg'),
(6, 6, 'https://img.freepik.com/premium-photo/home-house-building-exterior-interior-design_1040413-203.jpg'),
(7, 7, 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?cs=srgb&dl=pexels-binyamin-mellish-106399.jpg&fm=jpg'),
(8, 8, 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?cs=srgb&dl=architecture-bungalow-daylight-1396122.jpg&fm=jpg'),
(9, 9, 'https://img.freepik.com/premium-photo/home-house-building-exterior-interior-design_1040413-203.jpg'),
(10, 10, 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?cs=srgb&dl=pexels-binyamin-mellish-106399.jpg&fm=jpg'),
(11, 11, 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?cs=srgb&dl=architecture-bungalow-daylight-1396122.jpg&fm=jpg'),
(12, 12, 'https://img.freepik.com/premium-photo/home-house-building-exterior-interior-design_1040413-203.jpg'),
(13, 13, 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?cs=srgb&dl=pexels-binyamin-mellish-106399.jpg&fm=jpg'),
(14, 14, 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?cs=srgb&dl=architecture-bungalow-daylight-1396122.jpg&fm=jpg'),
(15, 15, 'https://img.freepik.com/premium-photo/home-house-building-exterior-interior-design_1040413-203.jpg'),
(16, 16, 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?cs=srgb&dl=pexels-binyamin-mellish-106399.jpg&fm=jpg'),
(17, 17, 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?cs=srgb&dl=architecture-bungalow-daylight-1396122.jpg&fm=jpg'),
(18, 18, 'https://img.freepik.com/premium-photo/home-house-building-exterior-interior-design_1040413-203.jpg'),
(19, 19, 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?cs=srgb&dl=pexels-binyamin-mellish-106399.jpg&fm=jpg'),
(20, 20, 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?cs=srgb&dl=architecture-bungalow-daylight-1396122.jpg&fm=jpg'),
(43, 45, 'https://jooinn.com/images/house-1.jpg'),
(44, 46, 'https://images.pexels.com/photos/2155202/pexels-photo-2155202.jpeg?cs=srgb&dl=architecture-bicycle-broom-2155202.jpg&fm=jpg'),
(45, 47, 'https://tse3.mm.bing.net/th/id/OIP.SpxfdJQCDIcqfseP2gbVogHaE9?rs=1&pid=ImgDetMain&o=7&rm=3'),
(46, 1, 'https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg?cs=srgb&dl=pexels-luis-yanez-57302-206172.jpg&fm=jpg'),
(47, 48, 'https://tse3.mm.bing.net/th/id/OIP.sAKf3xK3Z8xWhmEmvCY7_QHaE7?w=626&h=417&rs=1&pid=ImgDetMain&o=7&rm=3');

-- --------------------------------------------------------

--
-- Table structure for table `estate_types`
--

CREATE TABLE `estate_types` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `estate_types`
--

INSERT INTO `estate_types` (`id`, `name`) VALUES
(1, 'Apartment'),
(2, 'House'),
(5, 'Land'),
(4, 'Office'),
(6, 'Shop House'),
(3, 'Studio');

-- --------------------------------------------------------

--
-- Table structure for table `favorites`
--

CREATE TABLE `favorites` (
  `user_id` int(11) NOT NULL,
  `post_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `favorites`
--

INSERT INTO `favorites` (`user_id`, `post_id`) VALUES
(11, 7),
(11, 11),
(11, 15);

-- --------------------------------------------------------

--
-- Table structure for table `features`
--

CREATE TABLE `features` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `features`
--

INSERT INTO `features` (`id`, `name`) VALUES
(1, 'Bed'),
(2, 'Wardrobe'),
(3, 'Table'),
(4, 'Sofa'),
(5, 'Desk'),
(6, 'Dishwasher'),
(7, 'Stove'),
(8, 'Fridge'),
(9, 'Microwave'),
(10, 'Air Conditioner'),
(11, 'Washing Machine'),
(12, 'Bathtub'),
(13, 'Balcony'),
(14, 'Bathroom'),
(15, 'Bedroom'),
(16, 'Living Room'),
(17, 'Kitchen');

-- --------------------------------------------------------

--
-- Table structure for table `house_number`
--

CREATE TABLE `house_number` (
  `id` int(11) NOT NULL,
  `address_id` int(11) NOT NULL,
  `number` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `house_number`
--

INSERT INTO `house_number` (`id`, `address_id`, `number`) VALUES
(1, 1, '12'),
(2, 1, '14'),
(3, 1, '16'),
(4, 2, '101'),
(5, 2, '103'),
(6, 2, '105'),
(7, 3, '22'),
(8, 3, '24'),
(9, 3, '26'),
(10, 4, '33'),
(11, 4, '35'),
(12, 4, '37'),
(13, 5, '44'),
(14, 5, '46'),
(15, 5, '48'),
(16, 6, '50'),
(17, 6, '52'),
(18, 6, '54'),
(19, 7, '60'),
(20, 7, '62'),
(21, 7, '64'),
(22, 8, '70'),
(23, 8, '72'),
(24, 8, '74'),
(25, 9, '80'),
(26, 9, '82'),
(27, 9, '84'),
(28, 10, '90'),
(29, 10, '92'),
(30, 10, '94'),
(31, 11, '100'),
(32, 11, '102'),
(33, 11, '104'),
(34, 12, '110'),
(35, 12, '112'),
(36, 12, '114'),
(37, 13, '120'),
(38, 13, '122'),
(39, 13, '124'),
(40, 14, '130'),
(41, 14, '132'),
(42, 14, '134'),
(43, 15, '140'),
(44, 15, '142'),
(45, 15, '144'),
(46, 16, '150'),
(47, 16, '152'),
(48, 16, '154'),
(49, 17, '160'),
(50, 17, '162'),
(51, 17, '164'),
(52, 18, '170'),
(53, 18, '172'),
(54, 18, '174'),
(55, 19, '180'),
(56, 19, '182'),
(57, 19, '184'),
(58, 20, '190'),
(59, 20, '192'),
(60, 20, '194'),
(61, 21, '200'),
(62, 21, '202'),
(63, 21, '204'),
(64, 22, '210'),
(65, 22, '212'),
(66, 22, '214'),
(67, 23, '220'),
(68, 23, '222'),
(69, 23, '224'),
(70, 24, '230'),
(71, 24, '232'),
(72, 24, '234'),
(73, 25, '240'),
(74, 25, '242'),
(75, 25, '244'),
(76, 26, '250'),
(77, 26, '252'),
(78, 26, '254'),
(79, 27, '260'),
(80, 27, '262'),
(81, 27, '264'),
(82, 28, '270'),
(83, 28, '272'),
(84, 28, '274'),
(85, 29, '280'),
(86, 29, '282'),
(87, 29, '284'),
(88, 30, '290'),
(89, 30, '292'),
(90, 30, '294'),
(91, 31, '300'),
(92, 31, '302'),
(93, 31, '304'),
(94, 32, '310'),
(95, 32, '312'),
(96, 32, '314'),
(97, 33, '320'),
(98, 33, '322'),
(99, 33, '324');

-- --------------------------------------------------------

--
-- Table structure for table `post`
--

CREATE TABLE `post` (
  `id` int(11) NOT NULL,
  `estate_id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `price` decimal(38,2) DEFAULT NULL,
  `post_at` datetime DEFAULT current_timestamp(),
  `expired_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `post`
--

INSERT INTO `post` (`id`, `estate_id`, `title`, `description`, `price`, `post_at`, `expired_at`) VALUES
(1, 1, 'Cozy Apartment in Green Area', 'A beautiful apartment with modern design and great lighting.', 120000.00, '2025-09-13 14:34:04', '2025-12-12 14:34:04'),
(2, 2, 'Luxury House with Garden', 'Spacious house with private garden and swimming pool.', 250000.00, '2025-09-13 14:34:04', '2026-03-12 14:34:04'),
(3, 3, 'Modern Studio Downtown', 'Compact studio ideal for singles, close to public transport.', 80000.00, '2025-09-13 14:34:04', NULL),
(4, 4, 'Office Space Near Business Center', 'Perfect office location with ample parking.', 180000.00, '2025-09-13 14:34:04', '2025-11-12 14:34:04'),
(5, 5, 'Charming Shop House', 'Great shop house for small business, high foot traffic.', 200000.00, '2025-09-13 14:34:04', '2026-01-11 14:34:04'),
(6, 6, 'Family Apartment', 'Comfortable apartment with 3 bedrooms and balcony.', 130000.00, '2025-09-13 14:34:04', NULL),
(7, 7, 'Villa with Private Pool', 'Luxury villa with private pool, garden, and garage.', 450000.00, '2025-09-13 14:34:04', '2026-02-10 14:34:04'),
(8, 8, 'Compact Studio', 'Affordable studio for students or single tenants.', 70000.00, '2025-09-13 14:34:04', NULL),
(9, 9, 'Office Suite in Business District', 'Modern office suite with meeting rooms.', 190000.00, '2025-09-13 14:34:04', '2025-12-12 14:34:04'),
(10, 10, 'Townhouse with Garage', '3-floor townhouse with garage and small backyard.', 220000.00, '2025-09-13 14:34:04', '2026-01-11 14:34:04'),
(11, 11, 'Penthouse Apartment', 'Top-floor apartment with panoramic city views.', 350000.00, '2025-09-13 14:34:04', NULL),
(12, 12, 'Suburban House', 'Quiet neighborhood, 4 bedrooms, large backyard.', 240000.00, '2025-09-13 14:34:04', '2026-03-12 14:34:04'),
(13, 13, 'Studio Near University', 'Affordable and convenient studio for students.', 75000.00, '2025-09-13 14:34:04', '2025-11-12 14:34:04'),
(14, 14, 'Small Office Space', 'Compact office suitable for startup companies.', 90000.00, '2025-09-13 14:34:04', NULL),
(15, 15, 'Shop House in Market Area', 'High visibility shop house, ideal for retail.', 210000.00, '2025-09-13 14:34:04', '2026-02-10 14:34:04'),
(16, 16, 'Modern Apartment with Balcony', '2-bedroom apartment with great lighting and balcony.', 140000.00, '2025-09-13 14:34:04', '2025-12-12 14:34:04'),
(17, 17, 'Spacious Family Home', '5-bedroom house perfect for large families.', 300000.00, '2025-09-13 14:34:04', NULL),
(18, 18, 'Cozy Studio', 'Comfortable studio, ideal for working professionals.', 85000.00, '2025-09-13 14:34:04', '2025-11-12 14:34:04'),
(19, 19, 'Corporate Office Building', 'Large office space for corporate use.', 500000.00, '2025-09-13 14:34:04', '2026-03-12 14:34:04'),
(20, 20, 'Shop House with Storage', 'Shop house with attached storage room, high potential.', 230000.00, '2025-09-13 14:34:04', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `province`
--

CREATE TABLE `province` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `province`
--

INSERT INTO `province` (`id`, `name`) VALUES
(1, 'Greenfield Province'),
(2, 'Riverside Province'),
(3, 'Sunset Province');

-- --------------------------------------------------------

--
-- Table structure for table `reports`
--

CREATE TABLE `reports` (
  `id` int(11) NOT NULL,
  `post_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `reason` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `roles`
--

CREATE TABLE `roles` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `roles`
--

INSERT INTO `roles` (`id`, `name`) VALUES
(1, 'Admin'),
(3, 'Agent'),
(2, 'Support'),
(4, 'User');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `phone`, `password`, `created_at`) VALUES
(1, 'John Doe', 'john@example.com', '1234567890', '$2a$10$e0MYzXyjpJS7Pd0RVvHwHeFX5Fh4kDdW55W8j1fQzzF1K1k.2Jaq.', '2025-09-13 13:57:37'),
(2, 'Jane Smith', 'jane@example.com', '0987654321', '$2a$10$Dow1qxB79omNYto6ZTJYOu8QF2.9rPdnheLC6rMuw7ivytvo1pYlK', '2025-09-13 13:57:37'),
(3, 'Alice Brown', 'alice@example.com', '1112223333', '$2a$10$8qQTSIXmASU/.qfRo3Xt..a0tJumLrQwXqtNHXMqPppUKlo1X8Udi', '2025-09-13 13:57:37'),
(4, 'Admin', 'admin@gmail.com', '0987654321', '$2a$10$4bkgizIAYTwbMMDM1CTxCeWljJNgOCWcXD/jjZ.3eXxxCozx62Iau', '2025-09-13 14:00:53'),
(5, 'David', 'david@gmail.com', '0911222333', '$2a$10$Q3rNqB6kP8tA5twr4m5RueF0G4EJbmVgBGr/gOnTQkZcVz3FksKqC', '2025-09-13 14:14:59'),
(6, 'Emma', 'emma@gmail.com', '0911333444', '$2a$10$7cK7lZs3S3sK7lZs3S3sKeS3R8zP7QzVbC8TQyE9wX8CjMSpC8VfO', '2025-09-13 14:14:59'),
(7, 'Frank', 'frank@gmail.com', '0911444555', '$2a$10$yDg4fQmN4dR8hJt6uO6hDeX3P2lBvE9d7yZfXnKqP4sM1wL9vQdZ2', '2025-09-13 14:14:59'),
(8, 'Grace', 'grace@gmail.com', '0911555666', '$2a$10$KjTn5mE7cQw9xZn5rD8jMeQxY9b9lT8xEwX7cM9qL2hP5nC6uF3wO', '2025-09-13 14:14:59'),
(9, 'Henry', 'henry@gmail.com', '0911666777', '$2a$10$MzQ9nKjP3qW8vRl5cT7fWeR5hJ4uS9nQeVxF7uD9gM3cP6kXoU1aG', '2025-09-13 14:14:59'),
(10, 'testacc', 'testacc1@gmail.com', '0987654321', '$2a$10$zxwcQs/ViUbfl/KK2dxCcujZ1zJ5Sj8SxRjeG/Ln6Fr/vKSF3Ki9W', '2025-09-16 20:11:19'),
(11, 'testacc2', 'testacc2@gmail.com', '0987654321', '$2a$10$JSVBmJTNWZvFE/.pb1VIxO1iwUN5pnBEdNxXoeJFmCWUlg5MwRVAW', '2025-09-20 09:03:11'),
(12, 'tung tung', 'agent1@gmail.com', '0987654321', '$2a$10$b7kjoPYS2DqDkTmiV/rUS.rAocElyeOVOkLNWz2xwuOZTeOdalyeS', '2025-09-23 11:01:56');

-- --------------------------------------------------------

--
-- Table structure for table `user_roles`
--

CREATE TABLE `user_roles` (
  `user_id` int(11) NOT NULL,
  `role_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_roles`
--

INSERT INTO `user_roles` (`user_id`, `role_id`) VALUES
(1, 4),
(2, 2),
(2, 4),
(3, 3),
(3, 4),
(4, 1),
(4, 4),
(5, 1),
(5, 3),
(6, 1),
(6, 3),
(7, 1),
(7, 3),
(8, 1),
(8, 3),
(9, 1),
(9, 3),
(10, 4),
(11, 4),
(12, 3),
(12, 4);

-- --------------------------------------------------------

--
-- Table structure for table `ward`
--

CREATE TABLE `ward` (
  `id` int(11) NOT NULL,
  `province_id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `ward`
--

INSERT INTO `ward` (`id`, `province_id`, `name`) VALUES
(1, 1, 'Northwood Ward'),
(2, 1, 'Lakeside Ward'),
(3, 1, 'Hilltop Ward'),
(4, 1, 'Eastview Ward'),
(5, 2, 'Riverside Central'),
(6, 2, 'Harbor Ward'),
(7, 2, 'Old Town Ward'),
(8, 3, 'Sunset Heights'),
(9, 3, 'Golden Gate Ward'),
(10, 3, 'Palm Grove Ward'),
(11, 3, 'Seaview Ward');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `address`
--
ALTER TABLE `address`
  ADD PRIMARY KEY (`id`),
  ADD KEY `ward_id` (`ward_id`);

--
-- Indexes for table `agent_history`
--
ALTER TABLE `agent_history`
  ADD PRIMARY KEY (`id`),
  ADD KEY `estate_id` (`estate_id`),
  ADD KEY `agent_id` (`agent_id`);

--
-- Indexes for table `agent_profiles`
--
ALTER TABLE `agent_profiles`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `agent_reviews`
--
ALTER TABLE `agent_reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `agent_id` (`agent_id`),
  ADD KEY `reviewer_id` (`reviewer_id`);

--
-- Indexes for table `amenities`
--
ALTER TABLE `amenities`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `estate`
--
ALTER TABLE `estate`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_estate_estatetype` (`estate_type_id`),
  ADD KEY `fk_estate_address` (`address_id`),
  ADD KEY `FKcu6bqiy4ursjcdvqgk2p3u0t3` (`owner_id`);

--
-- Indexes for table `estate_amenities`
--
ALTER TABLE `estate_amenities`
  ADD PRIMARY KEY (`estate_id`,`amenity_id`),
  ADD KEY `amentity_id` (`amenity_id`);

--
-- Indexes for table `estate_features`
--
ALTER TABLE `estate_features`
  ADD PRIMARY KEY (`estate_id`,`feature_id`),
  ADD KEY `feature_id` (`feature_id`);

--
-- Indexes for table `estate_images`
--
ALTER TABLE `estate_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_estate_images_estate` (`estate_id`);

--
-- Indexes for table `estate_types`
--
ALTER TABLE `estate_types`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `favorites`
--
ALTER TABLE `favorites`
  ADD PRIMARY KEY (`user_id`,`post_id`),
  ADD KEY `post_id` (`post_id`);

--
-- Indexes for table `features`
--
ALTER TABLE `features`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `house_number`
--
ALTER TABLE `house_number`
  ADD PRIMARY KEY (`id`),
  ADD KEY `address_id` (`address_id`);

--
-- Indexes for table `post`
--
ALTER TABLE `post`
  ADD PRIMARY KEY (`id`),
  ADD KEY `estate_id` (`estate_id`);

--
-- Indexes for table `province`
--
ALTER TABLE `province`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `reports`
--
ALTER TABLE `reports`
  ADD PRIMARY KEY (`id`),
  ADD KEY `post_id` (`post_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `user_roles`
--
ALTER TABLE `user_roles`
  ADD PRIMARY KEY (`user_id`,`role_id`),
  ADD KEY `role_id` (`role_id`);

--
-- Indexes for table `ward`
--
ALTER TABLE `ward`
  ADD PRIMARY KEY (`id`),
  ADD KEY `province_id` (`province_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `address`
--
ALTER TABLE `address`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `agent_history`
--
ALTER TABLE `agent_history`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `agent_profiles`
--
ALTER TABLE `agent_profiles`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `agent_reviews`
--
ALTER TABLE `agent_reviews`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `amenities`
--
ALTER TABLE `amenities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `estate`
--
ALTER TABLE `estate`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=49;

--
-- AUTO_INCREMENT for table `estate_images`
--
ALTER TABLE `estate_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=48;

--
-- AUTO_INCREMENT for table `estate_types`
--
ALTER TABLE `estate_types`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `features`
--
ALTER TABLE `features`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `house_number`
--
ALTER TABLE `house_number`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=100;

--
-- AUTO_INCREMENT for table `post`
--
ALTER TABLE `post`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `province`
--
ALTER TABLE `province`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `reports`
--
ALTER TABLE `reports`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `roles`
--
ALTER TABLE `roles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `ward`
--
ALTER TABLE `ward`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `address`
--
ALTER TABLE `address`
  ADD CONSTRAINT `address_ibfk_1` FOREIGN KEY (`ward_id`) REFERENCES `ward` (`id`);

--
-- Constraints for table `agent_history`
--
ALTER TABLE `agent_history`
  ADD CONSTRAINT `agent_history_ibfk_1` FOREIGN KEY (`estate_id`) REFERENCES `estate` (`id`),
  ADD CONSTRAINT `agent_history_ibfk_2` FOREIGN KEY (`agent_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `agent_profiles`
--
ALTER TABLE `agent_profiles`
  ADD CONSTRAINT `agent_profiles_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `agent_reviews`
--
ALTER TABLE `agent_reviews`
  ADD CONSTRAINT `agent_reviews_ibfk_1` FOREIGN KEY (`agent_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `agent_reviews_ibfk_2` FOREIGN KEY (`reviewer_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `estate`
--
ALTER TABLE `estate`
  ADD CONSTRAINT `FKcu6bqiy4ursjcdvqgk2p3u0t3` FOREIGN KEY (`owner_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `fk_estate_address` FOREIGN KEY (`address_id`) REFERENCES `address` (`id`),
  ADD CONSTRAINT `fk_estate_estatetype` FOREIGN KEY (`estate_type_id`) REFERENCES `estate_types` (`id`);

--
-- Constraints for table `estate_amenities`
--
ALTER TABLE `estate_amenities`
  ADD CONSTRAINT `estate_amenities_ibfk_1` FOREIGN KEY (`estate_id`) REFERENCES `estate` (`id`),
  ADD CONSTRAINT `estate_amenities_ibfk_2` FOREIGN KEY (`amenity_id`) REFERENCES `amenities` (`id`);

--
-- Constraints for table `estate_features`
--
ALTER TABLE `estate_features`
  ADD CONSTRAINT `estate_features_ibfk_1` FOREIGN KEY (`estate_id`) REFERENCES `estate` (`id`),
  ADD CONSTRAINT `estate_features_ibfk_2` FOREIGN KEY (`feature_id`) REFERENCES `features` (`id`);

--
-- Constraints for table `estate_images`
--
ALTER TABLE `estate_images`
  ADD CONSTRAINT `fk_estate_images_estate` FOREIGN KEY (`estate_id`) REFERENCES `estate` (`id`);

--
-- Constraints for table `favorites`
--
ALTER TABLE `favorites`
  ADD CONSTRAINT `favorites_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `favorites_ibfk_2` FOREIGN KEY (`post_id`) REFERENCES `post` (`id`);

--
-- Constraints for table `house_number`
--
ALTER TABLE `house_number`
  ADD CONSTRAINT `house_number_ibfk_1` FOREIGN KEY (`address_id`) REFERENCES `address` (`id`);

--
-- Constraints for table `post`
--
ALTER TABLE `post`
  ADD CONSTRAINT `post_ibfk_1` FOREIGN KEY (`estate_id`) REFERENCES `estate` (`id`);

--
-- Constraints for table `reports`
--
ALTER TABLE `reports`
  ADD CONSTRAINT `reports_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `post` (`id`),
  ADD CONSTRAINT `reports_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `user_roles`
--
ALTER TABLE `user_roles`
  ADD CONSTRAINT `user_roles_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `user_roles_ibfk_2` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`);

--
-- Constraints for table `ward`
--
ALTER TABLE `ward`
  ADD CONSTRAINT `ward_ibfk_1` FOREIGN KEY (`province_id`) REFERENCES `province` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
