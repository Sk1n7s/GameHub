var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
    res.render('index', {title: 'Главная'});
});

router.get('/cyberpunk', function(req, res) {
    res.render('game', {
        title: 'Cyberpunk 2077',
        picture: '/images/cyberpunk_header.jpg',
        desc: 'Ролевая игра в открытом мире Найт-Сити.'
    });
});
router.get('/rdr2', function(req, res) {
    res.render('game', {
        title: 'Red Dead Redemption 2',
        picture: '/images/rdr2_header.jpg',
        desc: 'Приключения на Диком Западе.'
    });
});
router.get('/witcher', function(req, res) {
    res.render('game', {
        title: 'The Witcher 3: Wild Hunt',
        picture: '/images/witcher_header.jpg',
        desc: 'Приключения ведьмака Геральта.'
    });
});

module.exports = router;
