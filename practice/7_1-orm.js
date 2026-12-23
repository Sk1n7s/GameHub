var mongoose = require('mongoose');
var Example = mongoose.model('OrmGame', {title: String}, 'orm_games');
async function main() {
    try {
        await mongoose.connect(process.env.PRACTICE_MONGO_URL || 'mongodb://127.0.0.1:27017', {
            dbName: 'gamehub_practice'
        });
        var game = new Example({title: 'Cyberpunk 2077'});
        await game.save();
        var saved = await Example.findById(game._id);
        console.log('Из базы:', saved.title);
    } finally {
        await mongoose.disconnect();
    }
}
main().catch(function(err) { console.error(err); process.exitCode = 1; });
