# GameHub

Учебный каталог игр на Node.js, Express и EJS.

Репозиторий представляет собой реконструкцию этапов по пособию «Программирование: учебный проект на JavaScript» (Ю. П. Москалева, 2024) на основе существующего GameHub с помощью ИИ. Коммиты созданы при реконструкции, а не являются доказательством самостоятельной разработки в прошлом.

Начальный этап: пункт 4.1.
Запуск: `npm install`, затем `npm start`. Открыть http://localhost:3000.

## Дополнение после проверки пособия

Реальные примеры работы с MongoDB и Mongoose находятся в папке practice. При запущенной MongoDB запустите подходящий для ветки файл:


```bash
node practice/6_1-mongodb.js
node practice/7_1-orm.js
node practice/7_2-schema.js
node practice/7_3-model.js
node practice/10_2-user.js
```

Примеры записывают данные в отдельную базу gamehub_practice. Основной каталог gamehub не затрагивается. Параметр PRACTICE_MONGO_URL позволяет выбрать сервер MongoDB.
