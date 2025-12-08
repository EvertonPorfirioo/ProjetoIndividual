CREATE DATABASE projetoindividual;
USE projetoindividual;

-- Tabela usuario
CREATE TABLE usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50),
    email VARCHAR(50),
    senha VARCHAR(50)
);

-- Tabela partida
CREATE TABLE partida (
    idPartida INT AUTO_INCREMENT PRIMARY KEY,
    fkUsuario INT,
    movimentos INT,
    tempoSegundos INT,
    danoRecebido INT,
    resultado VARCHAR(10),
    FOREIGN KEY (fkUsuario) REFERENCES usuario(id)
);
