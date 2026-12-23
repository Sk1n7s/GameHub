var express = require('express');
var router = express.Router();
var User = require('../models/user').User;
var checkAuth = require('../middlewares/checkAuth');

router.get('/', function(req, res) {
    req.session.greeting = 'GameHub';
    res.render('index', {title: 'Главная', counter: req.session.counter});
});

router.get('/games', function(req, res) {
    var query = String(req.query.q || '').trim();
    var genre = String(req.query.genre || '');
    var results = [];
    var games = res.locals.nav;
    var search = query.toLowerCase();

    for (var i = 0; i < games.length; i++) {
        var game = games[i];
        var matchesName = game.title.toLowerCase().includes(search);
        var matchesGenre = genre === '' || game.genre === genre;

        if (matchesName && matchesGenre) {
            results.push(game);
        }
    }

    res.render('catalog', {title: 'Каталог', query: query, genre: genre, results: results});
});

router.get('/genres', function(req, res) {
    res.render('genres', {title: 'Жанры'});
});

router.get('/reviews', function(req, res) {
    res.render('reviews', {title: 'Обзоры'});
});

router.get('/logreg', function(req, res) {
    res.render('logreg', {title: 'Вход', error: null});
});

router.post('/logreg', async function(req, res, next) {
    try {
        var username = String(req.body.username || '').trim();
        var password = String(req.body.password || '');
        if (!username || !password || username.length > 50 || password.length > 128) {
            return res.status(400).render('logreg', {title: 'Вход', error: 'Проверьте имя и пароль'});
        }
        var user = await User.findOne({username: username});
        if (!user) {
            user = new User({username: username, password: password});
            await user.save();
        } else if (!user.checkPassword(password)) {
            return res.status(401).render('logreg', {title: 'Вход', error: 'Пароль неверный'});
        }
        req.session.regenerate(function(err) {
            if (err) return next(err);
            req.session.user_id = user._id;
            req.session.save(function(err) {
                if (err) return next(err);
                res.redirect('/');
            });
        });
    } catch (err) {
        next(err);
    }
});

router.post('/logout', function(req, res, next) {
    req.session.destroy(function(err) {
        if (err) return next(err);
        res.clearCookie('connect.sid');
        res.redirect('/');
    });
});

router.get('/profile', checkAuth, function(req, res) {
    res.render('profile', {title: 'Профиль', counter: req.session.counter});
});

module.exports = router;
