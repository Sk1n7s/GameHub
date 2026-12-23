var MongoClient = require('mongodb').MongoClient;
var data = require('./data').data;
var client = new MongoClient(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/gamehub');

async function main() {
    try {
        await client.connect();
        var db = client.db();
        await db.command({ping: 1});
        console.log('Подключение к MongoDB выполнено');
        console.log(data);
    } catch (err) {
        console.error(err);
        process.exitCode = 1;
    } finally {
        await client.close();
    }
}

main();
