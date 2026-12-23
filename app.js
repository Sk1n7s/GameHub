var express = require('express');
var path = require('path');
var logger = require('morgan');
var cookieParser = require('cookie-parser');
var mongoose = require('mongoose');
var session = require('express-session');
var MongoStore = require('connect-mongo');
var app = express();
var url = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/gamehub';

app.engine('ejs', require('ejs-locals'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
    secret: process.env.SESSION_SECRET || 'gamehub-local-study',
    cookie: {maxAge: 60 * 60 * 1000, httpOnly: true, sameSite: 'lax'},
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({mongoUrl: url})
}));
app.use(function(req, res, next) {
    if (req.method === 'GET') {
        req.session.counter = (req.session.counter || 0) + 1;
    }
    next();
});
app.use(require('./middlewares/createMenu'));
app.use(require('./middlewares/createUser'));
app.use('/games', require('./routes/games'));
app.use('/', require('./routes/index'));

app.use(function(req, res) {
    res.status(404).render('error', {title: '404', message: 'Страница не найдена'});
});
app.use(function(err, req, res, next) {
    console.error(err);
    res.status(500).send('Ошибка сервера');
});

module.exports = app;
module.exports.connect = function() {
    return mongoose.connect(url, {serverSelectionTimeoutMS: 5000});
};
