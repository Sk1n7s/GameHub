var mongoose = require('mongoose');

async function main() {
    try {
        await mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/gamehub');
        console.log('Mongoose подключен');
    } catch (err) {
        console.error(err);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

main();
