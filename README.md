# Six Cities

Учебное приложение на React 19 и TypeScript для поиска жилья в шести городах. Можно посмотреть предложения списком и на карте, отфильтровать по городу, отсортировать, открыть страницу предложения, сохранить его в избранное и оставить отзыв.

## Запуск

Нужен Node.js 24.15+.

```sh
npm ci
npm start
```

Откройте адрес из терминала. Для входа используйте уникальный выдуманный адрес на `example.com` и учебный пароль с буквой и цифрой. Отзывы на сервере Академии видят другие студенты.

Для [Яндекс Карт](https://yandex.ru/maps-api/docs/js-api/common/quickstart.html) задайте `VITE_YANDEX_MAPS_KEY` в `.env.local` и разрешите `localhost` в HTTP Referer ключа JavaScript API. Адрес учебного сервера можно изменить через `VITE_API_URL`.

`npm run lint` проверяет код, `npm run build` проверяет типы и собирает приложение, `npx vitest run --coverage --coverage.include=src/hooks` запускает тесты и считает покрытие хуков.

С помощью `npx vitest run --coverage --coverage.include=src/hooks --coverage.reporter=html` можно сформировать расширенные отчеты 

С помощью `npm run lint -- --fix` можно автоматически исправить некоторые ошибки и предупреждения, связанные с форматированием.

## Совместимость

Сайт рассчитан на Chrome, Firefox, Safari и Яндекс Браузер. В Chrome проверены ширины от 320 до 1440 px, загрузка Яндекс Карт и переходы по меткам. Для локальной проверки откройте сайт через `localhost`.

[Задание](https://github.com/AndreyOsipuk/six-cities-hooks-course) · [Вопросы к защите](QUESTIONS.md) · [Хуки](src/hooks/README.md) · [Журнал](JOURNAL.md) · [Замеры](PERF.md)

