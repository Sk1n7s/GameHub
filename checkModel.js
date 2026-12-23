var mongoose = require('mongoose');
var Game = require('./models/game').Game;
var data = require('./data').data;
var game = new Game(data[0]);

async function main() {
    try {
        await mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/gamehub');
        await game.validate();
        console.log('Модель игры:', game.title, game.nick);
    } catch (err) {
        console.error(err);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

main();
