var express = require('express');
var path = require('path');
var logger = require('morgan');
var cookieParser = require('cookie-parser');
var app = express();

app.engine('ejs', require('ejs-locals'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', require('./routes/index'));

app.use(function(req, res) {
    res.status(404).render('error', {title: '404', message: 'Страница не найдена'});
});
app.use(function(err, req, res, next) {
    console.error(err);
    res.status(500).send('Ошибка сервера');
});

module.exports = app;
