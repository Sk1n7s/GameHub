var MongoClient = require('mongodb').MongoClient;
var data = require('./data').data;
var client = new MongoClient('mongodb://127.0.0.1:27017');

async function main() {
    try {
        await client.connect();
        var db = client.db('gamehub');
        var games = db.collection('games');
        for (var game of data) {
            await games.updateOne({nick: game.nick}, {$set: game}, {upsert: true});
        }
        console.log('Игры добавлены');
    } catch (err) {
        console.error(err);
        process.exitCode = 1;
    } finally {
        await client.close();
    }
}

main();
