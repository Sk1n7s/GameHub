var express = require('express');
var router = express.Router();
var Game = require('../models/game').Game;

router.get('/', async function(req, res, next) {
    try {
        var games = await Game.find({}).sort({year: -1});
        res.cookie('greeting', 'GameHub', {maxAge: 60 * 60 * 1000, sameSite: 'lax'});
        res.render('index', {title: 'Главная', nav: games});
    } catch (err) {
        next(err);
    }
});

router.get('/games', async function(req, res, next) {
    try {
        var query = String(req.query.q || '');
        var genre = String(req.query.genre || '');
        var games = await Game.find({}).sort({year: -1});
        var results = games.filter(function(game) {
            var matchesName = game.title.toLowerCase().includes(query.toLowerCase());
            var matchesGenre = !genre || game.genre === genre;
            return matchesName && matchesGenre;
        });
        res.render('catalog', {title: 'Каталог', query: query, genre: genre, results: results});
    } catch (err) {
        next(err);
    }
});

router.get('/genres', async function(req, res, next) {
    try {
        var games = await Game.find({});
        res.render('genres', {title: 'Жанры', nav: games});
    } catch (err) {
        next(err);
    }
});

router.get('/reviews', async function(req, res, next) {
    try {
        var games = await Game.find({});
        res.render('reviews', {title: 'Обзоры', nav: games});
    } catch (err) {
        next(err);
    }
});

module.exports = router;
