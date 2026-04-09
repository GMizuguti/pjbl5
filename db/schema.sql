CREATE DATABASE IF NOT EXISTS catalogo_jogos;
USE catalogo_jogos;

CREATE TABLE IF NOT EXISTS jogos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(100) NOT NULL,
  genero VARCHAR(50) NOT NULL,
  plataforma VARCHAR(50) NOT NULL,
  ano_lancamento INT NOT NULL,
  desenvolvedora VARCHAR(100) NOT NULL,
  nota DECIMAL(3,1) NOT NULL,
  descricao TEXT
);

INSERT INTO jogos (titulo, genero, plataforma, ano_lancamento, desenvolvedora, nota, descricao)
VALUES
  ('The Legend of Zelda: Breath of the Wild', 'Aventura', 'Nintendo Switch', 2017, 'Nintendo', 9.8, 'Exploracao em mundo aberto com foco em descoberta e combate.'),
  ('God of War Ragnarok', 'Acao', 'PlayStation 5', 2022, 'Santa Monica Studio', 9.5, 'A jornada de Kratos e Atreus em meio a mitologia nordica.'),
  ('Forza Horizon 5', 'Corrida', 'Xbox Series X', 2021, 'Playground Games', 9.2, 'Festival de corrida em mundo aberto ambientado no Mexico.');
