-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: catalogo_jogos
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `jogos`
--

DROP TABLE IF EXISTS `jogos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jogos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `titulo` varchar(100) NOT NULL,
  `genero` varchar(50) NOT NULL,
  `plataforma` varchar(50) NOT NULL,
  `ano_lancamento` int NOT NULL,
  `desenvolvedora` varchar(100) NOT NULL,
  `nota` decimal(3,1) NOT NULL,
  `descricao` text,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jogos`
--

LOCK TABLES `jogos` WRITE;
/*!40000 ALTER TABLE `jogos` DISABLE KEYS */;
INSERT INTO `jogos` VALUES (1,'The Legend of Zelda: Breath of the Wild','Aventura','Nintendo Switch',2017,'Nintendo',9.8,'Exploracao em mundo aberto com foco em descoberta e combate.'),(2,'Ready or Not','Tático','PC',2023,'VOID Interactive',10.0,'Los Sueños — O LSPD relata um intenso aumento de crimes violentos na região da grande Los Sueños. Equipes da SWAT foram despachadas para desarmar cenários de alto risco, incluindo situações com reféns, ameaças de bomba, suspeitos cercados e mais.'),(3,'Sonic Unleashed','Plataforma','Playstation 3',2008,'SEGA',8.0,'Sonic transforma-se à noite, para o dobro da diversão - ágil e veloz, ou selvagem e poderoso!'),(5,'Pokémon Conquest','RPG Tatico','Nintendo DS',2012,'Koei Tecmo',6.0,'Neste jogo de estratégia baseado em turnos único, jogue como um Senhor da Guerra e crie um vínculo com seus Pokémon para se tornar mais poderoso e intimidar seus inimigos! Lute contra outros Guerreiros e Senhores da Guerra — e seus Pokémon — para conquistar tudo à sua frente e unir a vasta região de Ransei!\n'),(6,'METAL GEAR SOLID 2: Sons of Liberty','Furtivo','Playstation 2',2001,'Konami',10.0,'A Hideo Kojima Game. O quarto jogo na série METAL GEAR : ambientado em dois incidentes em 2007 e 2009, destaca o Solid Snake e Raiden, e apresenta novos recursos de jogabilidade furtiva.');
/*!40000 ALTER TABLE `jogos` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-09 17:14:41
