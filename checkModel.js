var mongoose = require('mongoose');
var schema = new mongoose.Schema({title: String});
var Example = mongoose.model('Example', schema);
var example = new Example({title: 'GameHub'});

async function main() {
    try {
        await mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/gamehub');
        console.log(example.title);
        console.log('Поля схемы:', Object.keys(schema.paths));
    } catch (err) {
        console.error(err);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

main();
