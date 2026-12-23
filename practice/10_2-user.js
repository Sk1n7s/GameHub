var mongoose = require('mongoose');
var User = require('../models/user').User;
async function main() {
    try {
        await mongoose.connect(process.env.PRACTICE_MONGO_URL || 'mongodb://127.0.0.1:27017', {
            dbName: 'gamehub_practice'
        });
        await User.deleteOne({username: 'practice-user'});
        var user = new User({username: 'practice-user', password: 'study-password'});
        await user.save();
        var saved = await User.findOne({username: 'practice-user'});
        console.log('Имя:', saved.username);
        console.log('Хеш и соль созданы:', !!saved.hashedPassword && !!saved.salt);
        console.log('Пароль верный:', saved.checkPassword('study-password'));
        console.log('Пароль неверный:', !saved.checkPassword('wrong-password'));
        console.log('Открытый пароль отсутствует:', !saved.toObject().password);
    } finally {
        await mongoose.disconnect();
    }
}
main().catch(function(err) { console.error(err); process.exitCode = 1; });
