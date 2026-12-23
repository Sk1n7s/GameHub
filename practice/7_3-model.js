var mongoose = require('mongoose');
var Game = require('../models/game').Game;
async function main() {
    try {
        await mongoose.connect(process.env.PRACTICE_MONGO_URL || 'mongodb://127.0.0.1:27017', {
            dbName: 'gamehub_practice'
        });
        try {
            await new Game({title: 'Учебный пример'}).save();
            throw new Error('Валидация nick не сработала');
        } catch (err) {
            if (err.name !== 'ValidationError' || !err.errors.nick) throw err;
            console.log('Ошибка валидации: nick обязателен');
        }
        await Game.deleteOne({nick: 'practice-game'});
        var game = new Game({title: 'Учебный пример', nick: 'practice-game', genre: 'RPG'});
        await game.save();
        var saved = await Game.findOne({nick: 'practice-game'});
        console.log('Игра сохранена:', saved.title, saved.nick, saved.created);
    } finally {
        await mongoose.disconnect();
    }
}
main().catch(function(err) { console.error(err); process.exitCode = 1; });
