var Game = require('../models/game').Game;

module.exports = async function(req, res, next) {
    try {
        res.locals.nav = await Game.find({}).sort({year: -1});
        next();
    } catch (err) {
        next(err);
    }
};
