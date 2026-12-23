var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
    req.session.greeting = 'GameHub';
    res.render('index', {title: 'Главная', counter: req.session.counter});
});

router.get('/games', function(req, res) {
    var query = String(req.query.q || '');
    var genre = String(req.query.genre || '');
    var results = res.locals.nav.filter(function(game) {
        var matchesName = game.title.toLowerCase().includes(query.toLowerCase());
        var matchesGenre = !genre || game.genre === genre;
        return matchesName && matchesGenre;
    });
    res.render('catalog', {title: 'Каталог', query: query, genre: genre, results: results});
});

router.get('/genres', function(req, res) {
    res.render('genres', {title: 'Жанры'});
});

router.get('/reviews', function(req, res) {
    res.render('reviews', {title: 'Обзоры'});
});

router.get('/logreg', function(req, res) {
    res.render('logreg', {title: 'Вход'});
});

router.post('/logreg', function(req, res) {
    var username = String(req.body.username || '').trim();
    var password = String(req.body.password || '');
    if (!username || !password) {
        return res.status(400).send('Заполните имя и пароль.');
    }
    res.send('Данные формы получены.');
});

module.exports = router;
