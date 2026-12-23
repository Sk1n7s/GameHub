var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
    res.render('index', {title: 'Главная'});
});

router.get('/cyberpunk', function(req, res) {
    res.render('game', {
        title: 'Cyberpunk 2077',
        picture: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg',
        desc: 'Ролевая игра в открытом мире Найт-Сити.'
    });
});
router.get('/rdr2', function(req, res) {
    res.render('game', {
        title: 'Red Dead Redemption 2',
        picture: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg',
        desc: 'Приключения на Диком Западе.'
    });
});
router.get('/witcher', function(req, res) {
    res.render('game', {
        title: 'The Witcher 3: Wild Hunt',
        picture: 'https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg',
        desc: 'Приключения ведьмака Геральта.'
    });
});

module.exports = router;
