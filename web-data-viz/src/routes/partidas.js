var express = require("express");
var router = express.Router();

var partidaController = require("../controllers/partidaController");

router.post("/armazenar", function (req,res) {
    partidaController.armazenar(req, res);
});

router.get("/exibir", function (req, res) {
    partidaController.exibir(req, res);
});

router.get("/ultimapartida", function (req, res) {
    partidaController.buscarUltimaPartida(req, res);
});

router.get("/geralpartidas", function (req, res) {
    partidaController.buscarEstatisticas(req, res);
});

router.get("/historico", function (req, res) {
    partidaController.buscarHistorico(req, res);
});

router.get("/contarresultado", function (req, res) {
    partidaController.contarResultados(req, res);
});

router.get("/tempopartidas", function (req, res) {
    partidaController.TempoPartidas(req, res);
});

module.exports = router;
