var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
    res.render('index', {title: 'Главная'});
});

router.get('/cyberpunk', function(req, res) {
    res.send('Cyberpunk 2077');
});
router.get('/rdr2', function(req, res) {
    res.send('Red Dead Redemption 2');
});
router.get('/witcher', function(req, res) {
    res.send('The Witcher 3: Wild Hunt');
});

module.exports = router;
