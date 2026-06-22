-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : jeu. 18 juin 2026 à 17:19
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `medd_gestion`
--

-- --------------------------------------------------------

--
-- Structure de la table `approvals`
--

CREATE TABLE `approvals` (
  `id` int(11) NOT NULL,
  `leave_request_id` int(11) NOT NULL,
  `approver_id` int(11) NOT NULL,
  `approval_level` enum('rh','director','admin') NOT NULL,
  `status` enum('approved','rejected') NOT NULL,
  `comments` text DEFAULT NULL,
  `approved_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `audit_log`
--

CREATE TABLE `audit_log` (
  `id` bigint(20) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `action` varchar(100) NOT NULL,
  `table_name` varchar(50) DEFAULT NULL,
  `record_id` int(11) DEFAULT NULL,
  `old_value` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`old_value`)),
  `new_value` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`new_value`)),
  `ip_address` varchar(45) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `certificates`
--

CREATE TABLE `certificates` (
  `id` int(11) NOT NULL,
  `employee_id` int(11) NOT NULL,
  `certificate_number` varchar(50) NOT NULL,
  `certificate_type` enum('administrative','non_interruption','prise_service','conge_validation') NOT NULL,
  `issue_date` date DEFAULT NULL,
  `content_snapshot` text DEFAULT NULL,
  `pdf_path` varchar(255) DEFAULT NULL,
  `generated_by` int(11) DEFAULT NULL,
  `status` enum('generated','downloaded','printed','cancelled') DEFAULT 'generated',
  `download_count` int(11) DEFAULT 0,
  `print_count` int(11) DEFAULT 0,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `documents`
--

CREATE TABLE `documents` (
  `id` int(11) NOT NULL,
  `employee_id` int(11) NOT NULL,
  `generated_by` int(11) DEFAULT NULL,
  `document_type` enum('certificat_administratif','attestation_non_interruption','attestation_prise_service','certificat_conge','decision_conge','fiche_jouissance') NOT NULL,
  `reference_number` varchar(50) NOT NULL COMMENT 'Numéro officiel unique du document',
  `official_number` varchar(100) DEFAULT NULL COMMENT 'Numéro formaté pour impression (ex: 285-26/MEDD/SG/DRH)',
  `issue_date` date NOT NULL COMMENT 'Date d''émission du document',
  `effective_date` date DEFAULT NULL COMMENT 'Date d''effet (pour certificat de congé)',
  `title` varchar(200) DEFAULT NULL COMMENT 'Titre du document',
  `content_html` text NOT NULL COMMENT 'Contenu HTML généré pour le PDF',
  `content_text` text DEFAULT NULL COMMENT 'Contenu texte brut (pour recherche)',
  `pdf_path` varchar(255) DEFAULT NULL COMMENT 'Chemin vers le fichier PDF généré',
  `pdf_size` int(11) DEFAULT NULL COMMENT 'Taille du PDF en bytes',
  `signature_name` varchar(100) DEFAULT 'Gildas RANDRIANASOLOMANA' COMMENT 'Nom du signataire',
  `signature_date` datetime DEFAULT NULL COMMENT 'Date de signature électronique',
  `is_signed` tinyint(1) DEFAULT 0 COMMENT 'Document signé électroniquement',
  `status` enum('draft','generated','printed','archived','cancelled') DEFAULT 'generated',
  `print_count` int(11) DEFAULT 0 COMMENT 'Nombre d''impressions',
  `download_count` int(11) DEFAULT 0 COMMENT 'Nombre de téléchargements',
  `metadata` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Données supplémentaires (employé snapshot, etc.)' CHECK (json_valid(`metadata`)),
  `variables_used` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Variables substituées dans le template' CHECK (json_valid(`variables_used`)),
  `template_version` varchar(10) DEFAULT '1.0' COMMENT 'Version du template utilisé',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `documents`
--

INSERT INTO `documents` (`id`, `employee_id`, `generated_by`, `document_type`, `reference_number`, `official_number`, `issue_date`, `effective_date`, `title`, `content_html`, `content_text`, `pdf_path`, `pdf_size`, `signature_name`, `signature_date`, `is_signed`, `status`, `print_count`, `download_count`, `metadata`, `variables_used`, `template_version`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 4, 7, '', 'DOC-1781719208144-MEDD-004', 'DOC-1781719208144-MEDD-004/2026/MEDD/SG/DRH', '2026-06-17', NULL, 'VALIDATION_CONGE - Sophie ANDRIANA', '<p>Document généré pour Sophie ANDRIANA</p>', 'Document généré pour Sophie ANDRIANA', NULL, NULL, 'Gildas RANDRIANASOLOMANA', NULL, 0, 'generated', 0, 0, '{\"employee_snapshot\":{\"im\":\"MEDD-004\",\"full_name\":\"Sophie ANDRIANA\",\"fonction\":\"Chef Service RH\",\"direction\":\"Service RH\"},\"options\":{\"leave_id\":1}}', NULL, '1.0', '2026-06-17 18:00:08', '2026-06-17 18:00:08', NULL),
(2, 5, 7, '', 'DOC-1781720026081-MEDD-005', 'DOC-1781720026081-MEDD-005/2026/MEDD/SG/DRH', '2026-06-17', NULL, 'VALIDATION_CONGE - Lucien RAKOTOMALALA', '<p>Document généré pour Lucien RAKOTOMALALA</p>', 'Document généré pour Lucien RAKOTOMALALA', NULL, NULL, 'Gildas RANDRIANASOLOMANA', NULL, 0, 'generated', 0, 0, '{\"employee_snapshot\":{\"im\":\"MEDD-005\",\"full_name\":\"Lucien RAKOTOMALALA\",\"fonction\":\"Gestionnaire RH\",\"direction\":\"Service RH\"},\"options\":{\"leave_id\":2}}', NULL, '1.0', '2026-06-17 18:13:46', '2026-06-17 18:13:46', NULL),
(3, 5, 7, '', 'DOC-1781720054424-MEDD-005', 'DOC-1781720054424-MEDD-005/2026/MEDD/SG/DRH', '2026-06-17', NULL, 'VALIDATION_CONGE - Lucien RAKOTOMALALA', '<p>Document généré pour Lucien RAKOTOMALALA</p>', 'Document généré pour Lucien RAKOTOMALALA', NULL, NULL, 'Gildas RANDRIANASOLOMANA', NULL, 0, 'generated', 0, 0, '{\"employee_snapshot\":{\"im\":\"MEDD-005\",\"full_name\":\"Lucien RAKOTOMALALA\",\"fonction\":\"Gestionnaire RH\",\"direction\":\"Service RH\"},\"options\":{\"leave_id\":2}}', NULL, '1.0', '2026-06-17 18:14:14', '2026-06-17 18:14:14', NULL);

-- --------------------------------------------------------

--
-- Structure de la table `employees`
--

CREATE TABLE `employees` (
  `id` int(11) NOT NULL,
  `im` varchar(20) NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `corps` varchar(100) DEFAULT NULL,
  `categorie` varchar(10) DEFAULT 'VIII',
  `grade` varchar(100) DEFAULT NULL,
  `fonction` varchar(100) DEFAULT NULL,
  `direction` varchar(100) DEFAULT NULL,
  `indice` varchar(10) DEFAULT NULL,
  `date_entree` date NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `status` enum('active','inactive','retired','suspended') DEFAULT 'active',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `employees`
--

INSERT INTO `employees` (`id`, `im`, `full_name`, `corps`, `categorie`, `grade`, `fonction`, `direction`, `indice`, `date_entree`, `email`, `phone`, `status`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'MEDD-001', 'Jean RAKOTO', 'Administrateur Civil', 'I', 'Directeur Général', 'Directeur Général', 'Direction Générale', '850', '2005-06-01', NULL, NULL, 'active', '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL),
(2, 'MEDD-002', 'Marie RAZAFY', 'Administrateur Civil', 'I', 'Directeur', 'Directrice Administrative', 'Direction Administrative', '820', '2008-03-15', NULL, NULL, 'active', '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL),
(3, 'MEDD-003', 'Pierre RANDRIA', 'Administrateur Civil', 'II', 'Directeur', 'DRH', 'Direction RH', '780', '2010-09-01', NULL, NULL, 'active', '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL),
(4, 'MEDD-004', 'Sophie ANDRIANA', 'Technicien Supérieur', 'VIII', 'Chef de Service', 'Chef Service RH', 'Service RH', '450', '2015-01-10', NULL, NULL, 'active', '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL),
(5, 'MEDD-005', 'Lucien RAKOTOMALALA', 'Technicien', 'IX', 'Agent', 'Gestionnaire RH', 'Service RH', '380', '2018-04-20', NULL, NULL, 'active', '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL);

-- --------------------------------------------------------

--
-- Structure de la table `leave_balances`
--

CREATE TABLE `leave_balances` (
  `id` int(11) NOT NULL,
  `employee_id` int(11) NOT NULL,
  `year` int(11) NOT NULL DEFAULT 2026,
  `annual_leave_total` int(11) DEFAULT 30,
  `annual_leave_used` int(11) DEFAULT 0,
  `sick_leave_total` int(11) DEFAULT 15,
  `sick_leave_used` int(11) DEFAULT 0,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `leave_balances`
--

INSERT INTO `leave_balances` (`id`, `employee_id`, `year`, `annual_leave_total`, `annual_leave_used`, `sick_leave_total`, `sick_leave_used`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 1, 2026, 30, 15, 15, 0, '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL),
(2, 2, 2026, 30, 10, 15, 0, '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL),
(3, 3, 2026, 30, 8, 15, 0, '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL),
(4, 4, 2026, 30, 5, 15, 0, '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL),
(5, 5, 2026, 30, 3, 15, 0, '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL);

-- --------------------------------------------------------

--
-- Structure de la table `leave_requests`
--

CREATE TABLE `leave_requests` (
  `id` int(11) NOT NULL,
  `employee_id` int(11) NOT NULL,
  `start_date` datetime NOT NULL,
  `end_date` datetime NOT NULL,
  `reason` text DEFAULT NULL,
  `status` enum('pending','approved_by_rh','approved_by_director','validated','rejected','cancelled') NOT NULL DEFAULT 'pending',
  `rh_approval_date` datetime DEFAULT NULL,
  `rejection_reason` text DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `type` enum('annual','sick','maternity','paternity','unpaid','other') NOT NULL DEFAULT 'annual',
  `duration` int(11) NOT NULL COMMENT 'Nombre de jours de congé',
  `director_approval_date` datetime DEFAULT NULL,
  `attachment_url` varchar(255) DEFAULT NULL,
  `requested_by` int(11) NOT NULL,
  `approved_by_rh` int(11) DEFAULT NULL,
  `approved_by_director` int(11) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `leave_requests`
--

INSERT INTO `leave_requests` (`id`, `employee_id`, `start_date`, `end_date`, `reason`, `status`, `rh_approval_date`, `rejection_reason`, `created_at`, `updated_at`, `type`, `duration`, `director_approval_date`, `attachment_url`, `requested_by`, `approved_by_rh`, `approved_by_director`, `deleted_at`) VALUES
(1, 4, '2026-05-15 00:00:00', '2026-05-20 00:00:00', 'Vacances familiales', 'validated', NULL, NULL, '2026-06-14 03:57:00', '2026-06-14 03:57:00', 'annual', 0, NULL, NULL, 0, NULL, NULL, NULL),
(2, 5, '2026-05-10 00:00:00', '2026-05-12 00:00:00', 'Consultation médicale', 'validated', NULL, NULL, '2026-06-14 03:57:00', '2026-06-14 03:57:00', 'annual', 0, NULL, NULL, 0, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `employee_id` int(11) DEFAULT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','rh','directeur','user') DEFAULT 'user',
  `is_active` tinyint(1) DEFAULT 1,
  `last_login` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `employee_id`, `email`, `password`, `role`, `is_active`, `last_login`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 1, 'admin@medd.gov', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 1, NULL, '2026-06-14 03:57:00', '2026-06-16 18:30:26', NULL),
(2, 2, 'directeur@medd.gov', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'directeur', 1, NULL, '2026-06-14 03:57:00', '2026-06-16 17:29:26', NULL),
(3, 3, 'drh@medd.gov', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'rh', 1, NULL, '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL),
(4, 4, 'rh@medd.gov', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'rh', 1, NULL, '2026-06-14 03:57:00', '2026-06-14 03:57:00', NULL),
(5, NULL, 'admin@gmail.com', '$2b$10$gnaCMcoOuJvT7FKUZu3fuOjLrgFOS7Rp.c.ycInv2Fa23K6qH7am6', 'rh', 1, '2026-06-16 17:42:08', '2026-06-16 15:01:28', '2026-06-16 17:42:08', NULL),
(6, NULL, 'directeur@gmail.com', '$2b$10$vaTlNGRpMBtCBE3BUp6Cd.K5u8WVZigQmUxDZJYC/IQHanPgcVrjC', 'directeur', 1, '2026-06-16 17:31:41', '2026-06-16 17:30:37', '2026-06-16 17:31:41', NULL),
(7, NULL, 'jhonson@gmail.com', '$2b$10$bhROEv.txUHjM28zWmDZeODAkY.DNwMEFk4MJW7qMPS255f2x2Bdq', 'admin', 1, '2026-06-17 16:50:31', '2026-06-16 18:32:08', '2026-06-17 16:50:31', NULL),
(8, NULL, 'will@gmail.com', '$2b$10$l0okjDF4scw2q8Ys.9z1ruFhQUg.iRYtKb9C7VUeLWslUoP6XX5Qi', 'directeur', 1, NULL, '2026-06-17 12:17:45', '2026-06-17 12:17:45', NULL);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `approvals`
--
ALTER TABLE `approvals`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_approval_request` (`leave_request_id`),
  ADD KEY `approver_id` (`approver_id`);

--
-- Index pour la table `audit_log`
--
ALTER TABLE `audit_log`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_audit_user` (`user_id`),
  ADD KEY `idx_audit_action` (`action`),
  ADD KEY `idx_audit_created` (`created_at`);

--
-- Index pour la table `certificates`
--
ALTER TABLE `certificates`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `certificate_number` (`certificate_number`),
  ADD UNIQUE KEY `certificate_number_2` (`certificate_number`),
  ADD UNIQUE KEY `certificate_number_3` (`certificate_number`),
  ADD KEY `idx_certificate_employee` (`employee_id`),
  ADD KEY `idx_certificate_number` (`certificate_number`),
  ADD KEY `generated_by` (`generated_by`),
  ADD KEY `created_by` (`created_by`);

--
-- Index pour la table `documents`
--
ALTER TABLE `documents`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `reference_number` (`reference_number`),
  ADD UNIQUE KEY `documents_reference_number` (`reference_number`),
  ADD UNIQUE KEY `reference_number_2` (`reference_number`),
  ADD KEY `idx_document_employee` (`employee_id`),
  ADD KEY `idx_document_type` (`document_type`),
  ADD KEY `idx_document_reference` (`reference_number`),
  ADD KEY `idx_document_status` (`status`),
  ADD KEY `idx_document_issue_date` (`issue_date`),
  ADD KEY `idx_document_created` (`created_at`),
  ADD KEY `idx_document_composite` (`document_type`,`status`,`created_at`),
  ADD KEY `documents_employee_id` (`employee_id`),
  ADD KEY `documents_document_type` (`document_type`),
  ADD KEY `documents_status` (`status`),
  ADD KEY `documents_issue_date` (`issue_date`),
  ADD KEY `documents_created_at` (`created_at`),
  ADD KEY `documents_document_type_status_created_at` (`document_type`,`status`,`created_at`),
  ADD KEY `documents_employee_id_document_type` (`employee_id`,`document_type`),
  ADD KEY `generated_by` (`generated_by`);

--
-- Index pour la table `employees`
--
ALTER TABLE `employees`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `im` (`im`),
  ADD UNIQUE KEY `employees_im` (`im`),
  ADD UNIQUE KEY `im_2` (`im`),
  ADD UNIQUE KEY `im_3` (`im`),
  ADD UNIQUE KEY `im_4` (`im`),
  ADD UNIQUE KEY `im_5` (`im`),
  ADD UNIQUE KEY `im_6` (`im`),
  ADD UNIQUE KEY `im_7` (`im`),
  ADD UNIQUE KEY `im_8` (`im`),
  ADD KEY `idx_employee_im` (`im`),
  ADD KEY `idx_employee_name` (`full_name`),
  ADD KEY `idx_employee_status` (`status`),
  ADD KEY `employees_full_name` (`full_name`),
  ADD KEY `employees_status` (`status`);

--
-- Index pour la table `leave_balances`
--
ALTER TABLE `leave_balances`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_employee_year` (`employee_id`,`year`);

--
-- Index pour la table `leave_requests`
--
ALTER TABLE `leave_requests`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_leave_employee` (`employee_id`),
  ADD KEY `idx_leave_status` (`status`),
  ADD KEY `idx_leave_dates` (`start_date`,`end_date`),
  ADD KEY `leave_requests_employee_id` (`employee_id`),
  ADD KEY `leave_requests_status` (`status`),
  ADD KEY `leave_requests_start_date` (`start_date`),
  ADD KEY `leave_requests_end_date` (`end_date`),
  ADD KEY `requested_by` (`requested_by`),
  ADD KEY `approved_by_rh` (`approved_by_rh`),
  ADD KEY `approved_by_director` (`approved_by_director`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `email_2` (`email`),
  ADD UNIQUE KEY `email_3` (`email`),
  ADD UNIQUE KEY `email_4` (`email`),
  ADD UNIQUE KEY `email_5` (`email`),
  ADD UNIQUE KEY `email_6` (`email`),
  ADD UNIQUE KEY `email_7` (`email`),
  ADD UNIQUE KEY `email_8` (`email`),
  ADD KEY `idx_user_email` (`email`),
  ADD KEY `employee_id` (`employee_id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `approvals`
--
ALTER TABLE `approvals`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `audit_log`
--
ALTER TABLE `audit_log`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `certificates`
--
ALTER TABLE `certificates`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `documents`
--
ALTER TABLE `documents`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT pour la table `employees`
--
ALTER TABLE `employees`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `leave_balances`
--
ALTER TABLE `leave_balances`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `leave_requests`
--
ALTER TABLE `leave_requests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `approvals`
--
ALTER TABLE `approvals`
  ADD CONSTRAINT `approvals_ibfk_5` FOREIGN KEY (`leave_request_id`) REFERENCES `leave_requests` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `approvals_ibfk_6` FOREIGN KEY (`approver_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `audit_log`
--
ALTER TABLE `audit_log`
  ADD CONSTRAINT `audit_log_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `certificates`
--
ALTER TABLE `certificates`
  ADD CONSTRAINT `certificates_ibfk_5` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `certificates_ibfk_6` FOREIGN KEY (`generated_by`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `certificates_ibfk_7` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Contraintes pour la table `documents`
--
ALTER TABLE `documents`
  ADD CONSTRAINT `documents_ibfk_3` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `documents_ibfk_4` FOREIGN KEY (`generated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Contraintes pour la table `leave_balances`
--
ALTER TABLE `leave_balances`
  ADD CONSTRAINT `leave_balances_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `leave_requests`
--
ALTER TABLE `leave_requests`
  ADD CONSTRAINT `leave_requests_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `leave_requests_ibfk_2` FOREIGN KEY (`requested_by`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `leave_requests_ibfk_3` FOREIGN KEY (`approved_by_rh`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `leave_requests_ibfk_4` FOREIGN KEY (`approved_by_director`) REFERENCES `users` (`id`);

--
-- Contraintes pour la table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
