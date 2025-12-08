var partidaModel = require("../models/partidaModel");

function armazenar(req, res) {
    var fkUsuario = req.body.fkUsuarioServer;
    var movimentos = req.body.movimentosServer;
    var tempoSegundos = req.body.tempoSegundosServer;
    var danoRecebido = req.body.danoRecebidoServer;
    var resultado = req.body.resultadoServer;

    partidaModel.armazenar(fkUsuario, movimentos, tempoSegundos, danoRecebido, resultado)
    .then(function(resultadoDB) {
        res.status(200).send(resultadoDB);
    }).catch(function(erro){
        res.status(500).json(erro.sqlMessage);
    });
}

function exibir(req, res) {
    partidaModel.exibir()
    .then(function(resultado){
           res.status(200).json(resultado);
    }).catch(function(erro){
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarUltimaPartida(req, res) {
  var fkUsuario = req.query.fkUsuario;

  partidaModel
    .buscarUltimaPartida(fkUsuario)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado[0]);
      } else {
        res.status(204).send("Nenhuma partida encontrada para este usuário.");
      }
    })
    .catch(function (erro) {
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarEstatisticas(req, res) {
  var fkUsuario = req.query.fkUsuario;

  partidaModel
    .buscarEstatisticas(fkUsuario)
    .then(function (resultado) {

      res.status(200).json(resultado[0]);
    })
    .catch(function (erro) {
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarHistorico(req, res) {
  var fkUsuario = req.query.fkUsuario;

  partidaModel
    .buscarHistorico(fkUsuario)
    .then(function (resultado) {
      res.status(200).json(resultado);
    })
    .catch(function (erro) {
      res.status(500).json(erro.sqlMessage);
    });
}

function contarResultados(req, res) {
  var fkUsuario = req.query.fkUsuario;

  partidaModel
    .contarResultado(fkUsuario)
    .then(function (resultado) {

      res.status(200).json(resultado[0]);
    })
    .catch(function (erro) {
      res.status(500).json(erro.sqlMessage);
    });
}

function TempoPartidas(req, res) {
  var fkUsuario = req.query.fkUsuario;

  partidaModel
    .tempopartidas(fkUsuario)
    .then(function (resultado) {
  
      res.status(200).json(resultado);
    })
    .catch(function (erro) {
      res.status(500).json(erro.sqlMessage);
    });
}

module.exports = {
  armazenar,
  exibir,
  buscarUltimaPartida,
  buscarEstatisticas,
  buscarHistorico,
  contarResultados,
  TempoPartidas
};
