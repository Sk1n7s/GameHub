var User = require('./models/user').User;
var user = new User({username: 'example', password: 'study-password'});
user.validateSync();
console.log('Имя:', user.username);
console.log('Пароль сохранен открытым текстом:', !!user.toObject().password);
console.log('Хеш создан:', !!user.hashedPassword);
