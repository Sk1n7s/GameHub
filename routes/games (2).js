var express = require('express');
var router = express.Router();
var Game = require('../models/game').Game;
var checkAuth = require('../middlewares/checkAuth');

router.get('/:nick', checkAuth, async function(req, res, next) {
    try {
        var game = await Game.findOne({nick: req.params.nick});
        if (!game) {
            return res.status(404).render('error', {
                title: '404',
                message: 'Игра не найдена'
            });
        }
        res.render('game', {title: game.title, game: game});
    } catch (err) {
        next(err);
    }
});

module.exports = router;
