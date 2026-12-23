var assert = require('node:assert/strict');
var spawn = require('node:child_process').spawn;
var execFileSync = require('node:child_process').execFileSync;
var MongoClient = require('mongodb').MongoClient;

// Проверки используют отдельную временную БД, а не каталог пользователя.
var url = new URL(process.env.TEST_MONGO_URL || 'mongodb://127.0.0.1:27017');
url.pathname = '/gamehub_test_' + Date.now();
var port = process.env.TEST_PORT || '3101';
var env = {...process.env, MONGO_URL: url.toString(), PORT: port};
var client = new MongoClient(url.toString(), {serverSelectionTimeoutMS: 5000});
var server;
var cookie = '';

async function request(path, status, pattern, options) {
    options = options || {};
    var response = await fetch('http://127.0.0.1:' + port + path, {
        ...options,
        redirect: 'manual',
        headers: {...options.headers, cookie: cookie}
    });
    var body = await response.text();
    var newCookie = response.headers.get('set-cookie');
    if (newCookie) cookie = newCookie.split(';')[0];
    assert.equal(response.status, status);
    if (pattern) assert.match(body, pattern);
    console.log('OK:', path, status);
    return {body: body, location: response.headers.get('location')};
}

function login(username, password) {
    return {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: new URLSearchParams({username: username, password: password})
    };
}

async function startServer() {
    await new Promise(function(resolve, reject) {
        server = spawn(process.execPath, ['bin/www'], {env: env, stdio: ['ignore', 'pipe', 'pipe']});
        var timer = setTimeout(function() {
            reject(new Error('Сервер не запустился'));
        }, 10000);
        server.stdout.on('data', function(chunk) {
            if (String(chunk).includes('http://localhost:')) {
                clearTimeout(timer);
                resolve();
            }
        });
        server.stderr.on('data', function(chunk) { console.error(String(chunk)); });
        server.on('error', function(err) {
            clearTimeout(timer);
            reject(err);
        });
        server.on('exit', function() {
            clearTimeout(timer);
            reject(new Error('Сервер завершился'));
        });
    });
}

async function main() {
    try {
        await client.connect();
        execFileSync(process.execPath, ['createDB.js'], {env: env, stdio: 'inherit'});
        execFileSync(process.execPath, ['createDB.js'], {env: env, stdio: 'inherit'});
        assert.equal(await client.db().collection('games').countDocuments(), 3);
        assert.equal(await client.db().collection('games').countDocuments({created: {$type: 'date'}}), 3);
        await startServer();

        await request('/', 200, /Cyberpunk/);
        var catalog = await request('/games', 200, /The Witcher/);
        assert.match(catalog.body, /\/images\/cyberpunk_header\.jpg/);
        for (var image of ['cyberpunk', 'rdr2', 'witcher']) {
            for (var suffix of ['header', 'library_hero']) {
                var path = '/images/' + image + '_' + suffix + '.jpg';
                var response = await fetch('http://127.0.0.1:' + port + path);
                assert.equal(response.status, 200);
                assert.match(response.headers.get('content-type'), /image\/jpeg/);
                assert((await response.arrayBuffer()).byteLength > 1000);
                console.log('OK:', path, 200);
            }
        }
        var search = await request('/games?q=witcher', 200, /The Witcher/);
        assert.equal((search.body.match(/class="game-card"/g) || []).length, 1);
        var trimmedSearch = await request('/games?q=%20WITCHER%20&genre=RPG', 200, /The Witcher/);
        assert.equal((trimmedSearch.body.match(/class="game-card"/g) || []).length, 1);
        await request('/games?q=witcher&genre=none', 200, /Игры не найдены/);
        var genre = await request('/games?genre=RPG', 200, /The Witcher/);
        assert.equal((genre.body.match(/class="game-card"/g) || []).length, 2);
        await request('/games?q=none-found', 200, /Игры не найдены/);
        await request('/genres', 200, /Жанры/);
        await request('/reviews', 200, /Обзоры игр/);
        await request('/stylesheets/style.css', 200, /\.hero/);

        assert.equal((await request('/games/cyberpunk', 302)).location, '/logreg');
        assert.equal((await request('/profile', 302)).location, '/logreg');
        await request('/logreg', 200, /Регистрация и вход/);
        await request('/logreg', 400, /Проверьте имя и пароль/, login('', ''));
        assert.equal((await request('/logreg', 302, null, login(' TestStudent ', 'password123'))).location, '/');
        await request('/profile', 200, /TestStudent/);
        await request('/games/cyberpunk', 200, /Системные требования/);
        await request('/games/not-real', 404, /Игра не найдена/);
        await request('/not-real', 404, /Страница не найдена/);

        var user = await client.db().collection('users').findOne({username: 'TestStudent'});
        assert(user && user.salt && user.hashedPassword && !user.password);
        assert.notEqual(user.hashedPassword, 'password123');
        assert.equal(await client.db().collection('sessions').countDocuments(), 1);
        await request('/logout', 302, null, {method: 'POST'});
        assert.equal((await request('/profile', 302)).location, '/logreg');
        await request('/logreg', 401, /Пароль неверный/, login('TestStudent', 'wrong'));
        await request('/logreg', 302, null, login('TestStudent', 'password123'));
        await request('/profile', 200, /TestStudent/);

        console.log('Все проверки пройдены.');
    } finally {
        if (server && server.exitCode === null) {
            await new Promise(function(resolve) {
                server.once('exit', resolve);
                server.kill();
            });
        }
        try {
            // Имя сформировано этим скриптом, основная БД не затрагивается.
            await client.db().dropDatabase();
        } finally {
            await client.close();
        }
    }
}

main().catch(function(err) {
    console.error(err);
    process.exitCode = 1;
});
