var MongoClient = require('mongodb').MongoClient;
var client = new MongoClient(process.env.PRACTICE_MONGO_URL || 'mongodb://127.0.0.1:27017');
async function main() {
    try {
        await client.connect();
        var games = client.db('gamehub_practice').collection('documents');
        await games.deleteMany({lesson: '6.1'});
        var result = await games.insertMany([
            {lesson: '6.1', title: 'Cyberpunk 2077'},
            {lesson: '6.1', title: 'Red Dead Redemption 2'},
            {lesson: '6.1', title: 'The Witcher 3'}
        ]);
        console.log('Добавлено документов:', result.insertedCount);
        console.log(await games.find({lesson: '6.1'}).toArray());
    } finally {
        await client.close();
    }
}
main().catch(function(err) { console.error(err); process.exitCode = 1; });
