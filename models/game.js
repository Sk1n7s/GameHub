var mongoose = require('mongoose');

var gameSchema = new mongoose.Schema({
    title: {type: String, required: true},
    nick: {type: String, unique: true, required: true},
    appId: Number,
    avatar: String,
    banner: String,
    genre: String,
    developer: String,
    year: Number,
    desc: String,
    review: String,
    cpu: String,
    gpu: String,
    ram: String,
    disk: String,
    created: {type: Date, default: Date.now}
});

module.exports.Game = mongoose.model('Game', gameSchema, 'games');
