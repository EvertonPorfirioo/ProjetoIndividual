var database = require("../database/config")

function armazenar(fkUsuario, movimentos, tempoSegundos, danoRecebido, resultado) {
    var instrucao = `
    INSERT INTO 
    Partida (fkUsuario, movimentos, tempoSegundos, danoRecebido, resultado)
    VALUES
    ('${fkUsuario}','${movimentos}','${tempoSegundos}','${danoRecebido}','${resultado}');
    `;
     console.log("Executando a instrução SQL: \n" + instrucao);
    return database.executar(instrucao);
}

function exibir() {
    var instrucao = `
    SELECT * from Partida;
    `;
     console.log("Executando a instrução SQL: \n" + instrucao);
    return database.executar(instrucao);
}

function buscarUltimaPartida(fkUsuario) {
    var instrucao = `
    SELECT 
        movimentos, 
        tempoSegundos, 
        danoRecebido, 
        resultado
    FROM Partida
    WHERE fkUsuario = ${fkUsuario}
    ORDER BY idPartida DESC
    LIMIT 1;
    `;
    console.log("Executando a instrução SQL: \n" + instrucao);
    return database.executar(instrucao);
}

function buscarEstatisticas(fkUsuario) {
    var instrucao = `
    SELECT 
        COUNT(idPartida) AS totalPartidas,
        SUM(CASE WHEN resultado = 1 THEN 1 ELSE 0 END) AS totalVitorias,
        SUM(danoRecebido) AS totalDanoRecebido,
        AVG(movimentos) AS mediaMovimentos,
        AVG(tempoSegundos) AS mediaTempo
    FROM Partida
    WHERE fkUsuario = ${fkUsuario};
    `;
    console.log("Executando a instrução SQL: \n" + instrucao);
    return database.executar(instrucao);
}

function buscarHistorico(fkUsuario) {
    var instrucao = `
    SELECT
        idPartida,
        movimentos, 
        tempoSegundos, 
        danoRecebido, 
        resultado
    FROM Partida
    WHERE fkUsuario = ${fkUsuario}
    ORDER BY idPartida DESC
    LIMIT 10; -- Get 6 for the line chart and table
    `;
    console.log("Executando a instrução SQL: \n" + instrucao);
    return database.executar(instrucao);
}

function contarResultado(fkUsuario) {
    var instrucao = `
    SELECT
        SUM(CASE WHEN resultado = 1 THEN 1 ELSE 0 END) AS totalVitorias,
        SUM(CASE WHEN resultado = 0 THEN 1 ELSE 0 END) AS totalDerrotas
    FROM Partida
    WHERE fkUsuario = ${fkUsuario};
    `;
    console.log("Executando a instrução SQL: \n" + instrucao);
    return database.executar(instrucao);
}

function tempopartidas(fkUsuario) {
    var instrucao = `
    SELECT 
    idPartida,
    tempoSegundos
    FROM Partida
    WHERE fkUsuario = ${fkUsuario}
    ORDER BY idPartida Desc
    LIMIT 5;`;
    console.log("Executando a instrução SQL: \n" + instrucao);
    return database.executar(instrucao);
}


module.exports = {
    armazenar,
    exibir,
    buscarUltimaPartida,
    buscarEstatisticas,
    buscarHistorico,
    contarResultado,
    tempopartidas
};