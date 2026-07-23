-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 23, 2026 at 03:12 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `soko`
--

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `CategoryID` int(11) NOT NULL,
  `CategoryName` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`CategoryID`, `CategoryName`) VALUES
(1, 'Textbooks & Study Materials'),
(2, 'Electronics & Tech Accessories'),
(3, 'Dorm & Home Essentials'),
(4, 'Clothing & Fashion'),
(5, 'Bikes & Transportation'),
(6, 'Tutoring & Student Services');

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `MessageID` int(11) NOT NULL,
  `SenderID` int(11) NOT NULL,
  `ReceiverID` int(11) NOT NULL,
  `ProductID` int(11) DEFAULT NULL,
  `Message` text NOT NULL,
  `SentAt` timestamp NOT NULL DEFAULT current_timestamp(),
  `IsRead` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `messages`
--

INSERT INTO `messages` (`MessageID`, `SenderID`, `ReceiverID`, `ProductID`, `Message`, `SentAt`, `IsRead`) VALUES
(1, 1, 2, 4, '🛍️ SPU CAMPUS ORDER PLACED! I have placed an order for \"Headphones\" (Ref: SPU-7192-ELE). Let\'s meet up at Student Union Cafeteria for handover. Payment method: Pay on Meetup (Cash/M-Pesa COD).', '2026-07-20 18:58:01', 1),
(2, 1, 6, NULL, 'hii', '2026-07-21 08:24:08', 1),
(3, 2, 6, NULL, '🛍️ SPU CAMPUS ORDER PLACED! I have placed an order for \"Bike\" (Ref: SPU-9616-BIK). Let\'s meet up at Science & Tech Complex for handover. Payment method: Pay on Meetup (Cash/M-Pesa COD).', '2026-07-21 09:12:00', 0);

-- --------------------------------------------------------

--
-- Table structure for table `orderitems`
--

CREATE TABLE `orderitems` (
  `OrderItemID` int(11) NOT NULL,
  `OrderID` int(11) NOT NULL,
  `ProductID` int(11) NOT NULL,
  `Quantity` int(11) NOT NULL,
  `Price` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orderitems`
--

INSERT INTO `orderitems` (`OrderItemID`, `OrderID`, `ProductID`, `Quantity`, `Price`) VALUES
(1, 1, 4, 1, 2000.00),
(3, 3, 4, 1, 2000.00),
(6, 6, 9, 1, 999.00);

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `OrderID` int(11) NOT NULL,
  `BuyerID` int(11) NOT NULL,
  `TotalAmount` decimal(10,2) NOT NULL,
  `Status` enum('Pending','Processing','Shipped','Delivered','Completed','Cancelled') DEFAULT 'Pending',
  `OrderDate` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`OrderID`, `BuyerID`, `TotalAmount`, `Status`, `OrderDate`) VALUES
(1, 1, 2000.00, 'Completed', '2026-07-20 18:58:00'),
(2, 1, 1000.00, 'Pending', '2026-07-20 21:05:50'),
(3, 7, 2000.00, 'Delivered', '2026-07-21 07:45:20'),
(4, 9, 10000.00, 'Delivered', '2026-07-21 08:46:26'),
(5, 2, 30000.00, 'Pending', '2026-07-21 09:12:00'),
(6, 12, 999.00, 'Delivered', '2026-07-21 10:52:59');

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `PaymentID` int(11) NOT NULL,
  `OrderID` int(11) NOT NULL,
  `PaymentMethod` varchar(50) NOT NULL,
  `Amount` decimal(10,2) NOT NULL,
  `Status` enum('Pending','Paid','Failed') DEFAULT 'Pending',
  `PaymentDate` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`PaymentID`, `OrderID`, `PaymentMethod`, `Amount`, `Status`, `PaymentDate`) VALUES
(1, 1, 'Pay on Meetup (Cash/M-Pesa COD)', 2000.00, 'Paid', '2026-07-20 18:58:00'),
(2, 2, 'Pay on Meetup (Cash/M-Pesa COD)', 1000.00, 'Paid', '2026-07-20 21:05:50'),
(3, 3, 'Pay on Meetup (Cash/M-Pesa COD)', 2000.00, 'Paid', '2026-07-21 07:45:20'),
(4, 4, 'Pay on Meetup (Cash/M-Pesa COD)', 10000.00, 'Paid', '2026-07-21 08:46:26'),
(5, 5, 'Pay on Meetup (Cash/M-Pesa COD)', 30000.00, 'Paid', '2026-07-21 09:12:00'),
(6, 6, 'Pay on Meetup (Cash/M-Pesa COD)', 999.00, 'Paid', '2026-07-21 10:52:59');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `ProductID` int(11) NOT NULL,
  `SellerID` int(11) NOT NULL,
  `CategoryID` int(11) NOT NULL,
  `ProductName` varchar(255) NOT NULL,
  `Description` text DEFAULT NULL,
  `ImageURL` varchar(255) DEFAULT NULL,
  `Location` varchar(255) DEFAULT NULL,
  `Price` decimal(10,2) NOT NULL,
  `Quantity` int(11) DEFAULT 1,
  `ProductCondition` varchar(50) DEFAULT 'Used',
  `Status` enum('Active','Sold','Inactive') DEFAULT 'Active',
  `DatePosted` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`ProductID`, `SellerID`, `CategoryID`, `ProductName`, `Description`, `ImageURL`, `Location`, `Price`, `Quantity`, `ProductCondition`, `Status`, `DatePosted`) VALUES
(4, 2, 2, 'Headphones', 'Noise cancelling', 'uploads/product_6a5e6f049825b.jpg', 'Student Union Cafeteria', 2000.00, 0, 'New', 'Sold', '2026-07-20 18:55:00'),
(9, 2, 4, 'Bracelet', 'Kenyan flag bracelet', '', 'Science & Tech Complex', 999.00, 0, 'Like New', 'Sold', '2026-07-21 09:15:34');

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `ReviewID` int(11) NOT NULL,
  `ProductID` int(11) NOT NULL,
  `BuyerID` int(11) NOT NULL,
  `SellerID` int(11) NOT NULL,
  `Rating` int(11) NOT NULL CHECK (`Rating` >= 1 and `Rating` <= 5),
  `Comment` text DEFAULT NULL,
  `ReviewDate` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `reviews`
--

INSERT INTO `reviews` (`ReviewID`, `ProductID`, `BuyerID`, `SellerID`, `Rating`, `Comment`, `ReviewDate`) VALUES
(1, 4, 1, 2, 5, 'smooth transaction', '2026-07-20 19:06:42');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `UserID` int(11) NOT NULL,
  `FullName` varchar(255) NOT NULL,
  `Email` varchar(255) NOT NULL,
  `Password` varchar(255) NOT NULL,
  `Role` enum('admin','buyer','seller') DEFAULT 'buyer',
  `ProfileImage` varchar(255) DEFAULT NULL,
  `Phone` varchar(20) DEFAULT NULL,
  `Status` enum('Active','Suspended') DEFAULT 'Active',
  `CreatedAt` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`UserID`, `FullName`, `Email`, `Password`, `Role`, `ProfileImage`, `Phone`, `Status`, `CreatedAt`) VALUES
(1, 'Biar Deng', 'biarr006@gmail.com', '$2y$10$MRlUJh9Q8nU7.u2K399bmONZ9aHEov89hEk33Hq5AqgShToeEEOKC', '', NULL, NULL, 'Suspended', '2026-07-20 18:35:20'),
(2, 'Alexis', 'alex@gmail.com', '$2y$10$0dhOCYqkNrCYq.BXXRxpkenMa9zSYk2Eg4FzQqxn2enS4SB8S674e', 'seller', NULL, NULL, 'Active', '2026-07-20 18:42:47'),
(3, 'Admin', 'admin@soko.com', '$2y$10$yS8.6/LgdeRI7NoHoLvyUOeVAEaRnD5JJKlwVzyuJdBPYReIc3noq', 'admin', NULL, NULL, 'Active', '2026-07-20 19:17:11'),
(5, 'Emmanuel', 'emmanuel@gmail.com', '$2y$10$FsvTaTi9y1Ng7ES/Z2pemuxjMJaeOVtICuqRdJu03MYEez.YZ552K', 'seller', NULL, NULL, 'Active', '2026-07-20 20:06:50'),
(6, 'Lawrence', 'law@gmail.com', '$2y$10$bUKn.c0zBLTorLNopgIvsOzDSpxuNaOz9Be3xcvaafVyoHc71vyqO', 'seller', NULL, NULL, 'Active', '2026-07-20 20:11:28'),
(7, 'Johan', 'j004@gmail.com', '$2y$10$QYJanNiVyoDePEVLtLdr3Oon36jAsnLYqwAv45Tm/2Typ1ceG0QlG', 'buyer', 'uploads/profiles/profile_6a5f395fe773b_profile_6a5cbe485c790_WhatsApp Image 2026-07-19 at 15.06.58.jpeg', NULL, 'Active', '2026-07-20 22:16:46'),
(8, 'Daniel Mureti', 'dmureti9@gmail.com', '$2y$10$y1gpwDikCeuCcWA8j4Hjl.lhn3/XMrhIr9SpJ3d7ucnug.Pn5z.n.', 'buyer', NULL, NULL, 'Active', '2026-07-21 08:43:07'),
(9, 'Emmanuel David', 'hillarynyakune@gmail.com', '$2y$10$Vu8cYJcvQ1A5V.kW8wTo7e5S/i54NmXdqX/M8iJNWHokso7jnXHly', 'buyer', NULL, NULL, 'Active', '2026-07-21 08:45:06'),
(10, 'Denzel Otunga', 'muretidaniel48@gmail.com', '$2y$10$G6rB.jEcgF/lhYRSJjdx8eS6gxgJa56oEBnonuk4XNgYs5kJ6NlTK', 'buyer', NULL, NULL, 'Active', '2026-07-21 09:00:44'),
(11, 'Denzel', 'den@gmail.com', '$2y$10$a/cFhxlrjDrUxTmbsV0OHuIT.KhYiVTBT6JWzLhcF0bhvY1WINS/.', 'buyer', NULL, NULL, 'Active', '2026-07-21 10:19:52'),
(12, 'Denzel Otunga', 'bobitlmr@spu.ac.ke', '$2y$10$QJt.PyiDzmUplmWI0HG/deLsnre7fQqoL/X4kMTVLM8MQ4mim2Un6', 'buyer', NULL, NULL, 'Active', '2026-07-21 10:50:41');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`CategoryID`);

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`MessageID`),
  ADD KEY `SenderID` (`SenderID`),
  ADD KEY `ReceiverID` (`ReceiverID`),
  ADD KEY `ProductID` (`ProductID`);

--
-- Indexes for table `orderitems`
--
ALTER TABLE `orderitems`
  ADD PRIMARY KEY (`OrderItemID`),
  ADD KEY `OrderID` (`OrderID`),
  ADD KEY `ProductID` (`ProductID`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`OrderID`),
  ADD KEY `BuyerID` (`BuyerID`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`PaymentID`),
  ADD KEY `OrderID` (`OrderID`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`ProductID`),
  ADD KEY `SellerID` (`SellerID`),
  ADD KEY `CategoryID` (`CategoryID`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`ReviewID`),
  ADD KEY `ProductID` (`ProductID`),
  ADD KEY `BuyerID` (`BuyerID`),
  ADD KEY `SellerID` (`SellerID`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`UserID`),
  ADD UNIQUE KEY `Email` (`Email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `CategoryID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `messages`
--
ALTER TABLE `messages`
  MODIFY `MessageID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `orderitems`
--
ALTER TABLE `orderitems`
  MODIFY `OrderItemID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `OrderID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `PaymentID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `ProductID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `ReviewID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `UserID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `messages`
--
ALTER TABLE `messages`
  ADD CONSTRAINT `messages_ibfk_1` FOREIGN KEY (`SenderID`) REFERENCES `users` (`UserID`) ON DELETE CASCADE,
  ADD CONSTRAINT `messages_ibfk_2` FOREIGN KEY (`ReceiverID`) REFERENCES `users` (`UserID`) ON DELETE CASCADE,
  ADD CONSTRAINT `messages_ibfk_3` FOREIGN KEY (`ProductID`) REFERENCES `products` (`ProductID`) ON DELETE SET NULL;

--
-- Constraints for table `orderitems`
--
ALTER TABLE `orderitems`
  ADD CONSTRAINT `orderitems_ibfk_1` FOREIGN KEY (`OrderID`) REFERENCES `orders` (`OrderID`) ON DELETE CASCADE,
  ADD CONSTRAINT `orderitems_ibfk_2` FOREIGN KEY (`ProductID`) REFERENCES `products` (`ProductID`) ON DELETE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`BuyerID`) REFERENCES `users` (`UserID`) ON DELETE CASCADE;

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`OrderID`) REFERENCES `orders` (`OrderID`) ON DELETE CASCADE;

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`SellerID`) REFERENCES `users` (`UserID`) ON DELETE CASCADE,
  ADD CONSTRAINT `products_ibfk_2` FOREIGN KEY (`CategoryID`) REFERENCES `categories` (`CategoryID`) ON DELETE CASCADE;

--
-- Constraints for table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`ProductID`) REFERENCES `products` (`ProductID`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`BuyerID`) REFERENCES `users` (`UserID`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_ibfk_3` FOREIGN KEY (`SellerID`) REFERENCES `users` (`UserID`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
