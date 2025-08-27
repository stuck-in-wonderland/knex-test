# Шаблон для выполнения тестового задания

## Описание

Шаблон подготовлен для того, чтобы попробовать сократить трудоемкость выполнения тестового задания.

В шаблоне настроены контейнеры для `postgres` и приложения на `nodejs`.  
Для взаимодействия с БД используется `knex.js`.

Перед сборкой необходимо создать Google Service Account, создать для него файл с ключом (Credentials), добавить в папку и указать к нему путь в переменной GOOGLE_KEY_FILE_PATH. Также необходимо задать переменные API_ENDPOINT и API_KEY (ключ API Wildberries)

Добавить Spreadsheets можно только с помощью команды knex add_spreadsheet или же с помощью сид spreadsheets.js.

Важно!!! Чтобы Service account мог изменять таблицу, его необходимо добавить в пользователей таблицы. Увы, у меня не получилось завести аккаунт Google Cloud Platform, из-за ограничений их API пришлось так выкручиваться (т.е. пользователь создает таблицу, делится ею с Service account, а потом с помощью команды knex add_spreadsheet добавляет в БД).

## Команды:

Запуск базы данных:

```bash
docker compose up -d --build postgres
```

Для выполнения миграций и сидов не из контейнера:

```bash
npm run knex:dev migrate latest
```

```bash
npm run knex:dev seed run
```

Для добавления spreadsheet_id таблицы, которая будет обновляться полученными данными:

```bash
npm run knex add_spreadsheet {spreadsheet_id}
```

Для запуска приложения в режиме разработки:

```bash
npm run dev
```

Запуск проверки самого приложения:

```bash
docker compose up -d --build app
```
