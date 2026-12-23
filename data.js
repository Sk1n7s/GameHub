var games = [
    {
        "title": "Cyberpunk 2077",
        "nick": "cyberpunk",
        "appId": 1091500,
        "genre": "RPG",
        "developer": "CD Projekt Red",
        "year": 2020,
        "desc": "Найт-Сити — город будущего, где технологии и власть определяют судьбу каждого. Создайте своего персонажа и исследуйте открытый мир.",
        "review": "Атмосферный город, свобода выбора и насыщенные сюжетные задания.",
        "cpu": "Core i7-6700 / Ryzen 5 1600",
        "gpu": "GTX 1060 6 GB / RX 580 8 GB",
        "ram": "12 ГБ",
        "disk": "70 ГБ SSD"
    },
    {
        "title": "Red Dead Redemption 2",
        "nick": "rdr2",
        "appId": 1174180,
        "genre": "Приключения",
        "developer": "Rockstar Games",
        "year": 2019,
        "desc": "История Артура Моргана и банды Ван дер Линде на закате эпохи Дикого Запада. Исследуйте огромный мир и принимайте непростые решения.",
        "review": "Детализированный открытый мир и сильная история с неспешным темпом.",
        "cpu": "Core i5-2500K / FX-6300",
        "gpu": "GTX 770 / R9 280",
        "ram": "8 ГБ",
        "disk": "150 ГБ"
    },
    {
        "title": "The Witcher 3: Wild Hunt",
        "nick": "witcher",
        "appId": 292030,
        "genre": "RPG",
        "developer": "CD Projekt Red",
        "year": 2015,
        "desc": "Отправьтесь в путешествие вместе с ведьмаком Геральтом, ищите Цири, охотьтесь на чудовищ и исследуйте мир, полный легенд.",
        "review": "Запоминающиеся персонажи, интересные задания и богатый фэнтезийный мир.",
        "cpu": "Core i5-2500K / A10-5800K",
        "gpu": "GTX 660 / HD 7870",
        "ram": "6 ГБ",
        "disk": "50 ГБ"
    }
];

for (var i = 0; i < games.length; i++) {
    games[i].avatar = '/images/' + games[i].nick + '_header.jpg';
    games[i].banner = '/images/' + games[i].nick + '_library_hero.jpg';
}

module.exports.data = games;
