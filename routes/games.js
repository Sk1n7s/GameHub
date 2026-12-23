var express = require('express');
var router = express.Router();
var data = require('../data').data;

router.get('/:nick', function(req, res) {
    var game = data.find(function(item) {
        return item.nick === req.params.nick;
    });
    if (!game) {
        return res.status(404).render('error', {title: '404', message: 'Игра не найдена'});
    }
    res.render('game', {title: game.title, picture: game.avatar, desc: game.desc});
});

module.exports = router;
