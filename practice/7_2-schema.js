var mongoose = require('mongoose');
var schema = new mongoose.Schema({title: String, genre: String});
schema.methods.describe = function() {
    return this.title + ' — ' + this.genre;
};
var Example = mongoose.model('SchemaGame', schema, 'schema_games');
async function main() {
    try {
        await mongoose.connect(process.env.PRACTICE_MONGO_URL || 'mongodb://127.0.0.1:27017', {
            dbName: 'gamehub_practice'
        });
        var game = new Example({title: 'The Witcher 3', genre: 'RPG'});
        await game.save();
        var saved = await Example.findById(game._id);
        console.log(saved.describe());
    } finally {
        await mongoose.disconnect();
    }
}
main().catch(function(err) { console.error(err); process.exitCode = 1; });
