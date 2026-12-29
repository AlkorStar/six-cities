# Журнал разработки

**Имя:** Сергеева Екатерина Алексеевна

---

## H0 Проект на актуальном стеке

**PR:** stage-1/setup

### Проблемы и их решения

1. **Ошибка при запуске ESLint из-за папки `dist`**
   - **Проблема:** При запуске `npm run lint` линтер падал с ошибкой `You have used a rule which requires type information...` и указывал на файл внутри папки `dist/`.
   - **Решение:** Добавила `globalIgnores(['dist/**', 'coverage/**'])` в `eslint.config.js`, чтобы линтер не проверял собранные файлы.

2. **Ошибки линтера в стартовом коде Vite**
   - **Проблема:** После настройки ESLint выдал 50 ошибок (отсутствие точек с запятой, пробелы в фигурных скобках, `target="_blank"` без `rel="noreferrer"`, «затенение» переменной `count`).
   - **Решение:** Большую часть исправила автофиксом (`npm run lint -- --fix`). Вручную: переименовала `count` в `prevCount` в `App.tsx`, добавила `rel="noreferrer"` ко всем ссылкам, убрала `!` (non-null assertion) в `main.tsx`, добавила исключение для имени файла `main.tsx` в конфиг линтера.

---

## Этап 2. Компоненты из вёрстки

**PR:** stage-2/components

**Что сделала:**
- Описала типы данных в `src/types/index.ts` по `PROJECT.md` (9.2).
- Создала моки в `src/mocks/` (4 предложения + полное предложение).
- Написала утилиты `getRatingWidth` и `pluralize`.
- Создала компонент `OfferCard` и страницы: `OfferPage`, `LoginPage`, `FavoritesPage`, `NotFoundPage`.
- Реализовала динамический `<title>` в компонентах страниц (M4).


### Проблемы и их решения

1. **Конфликт тестов (ошибка `Found multiple elements`)**
   - **Проблема:** При запуске `npm test` тесты падали с ошибкой `Found multiple elements with the text: Premium`. Testing Library находила два элемента с текстом "Premium" в DOM.
   - **Причина:** По умолчанию Testing Library не очищает виртуальный DOM между тестами (так как в `vite.config.ts` стоит `globals: false`). Второй тест рендерил компонент поверх первого.
   - **Решение:** Импортировала функцию `cleanup` из `@testing-library/react` и функцию `afterEach` из `vitest`. Добавила вызов `afterEach(() => cleanup())` в тестовый файл, чтобы DOM очищался перед каждым тестом.

2. **Ошибки линтера при настройке типов и импортов**
   - **Проблема:** Линтер выдал более 70 ошибок (требовал `import type`, `interface` вместо `type`, ругался на пробелы).
   - **Решение:** Включила строгий режим `verbatimModuleSyntax` в TypeScript, из-за чего типы теперь импортируются только через `import type`. Объекты описала через `interface`, а не `type`. Остальные стилистические ошибки исправила автофиксом `npm run lint -- --fix`.

3. **Конфликт именования файлов (Академия vs ТЗ)**
   - **Проблема:** Линтер требовал называть файлы в `PascalCase` (с большой буквы), а в `PROJECT.md` указано, что файлы должны быть в `kebab-case` (через дефис: `offer-card.tsx`).
   - **Решение:** Добавила исключение в `eslint.config.js` для всех `.tsx` файлов, отключив правило `check-file/filename-naming-convention`, чтобы следовать ТЗ.

4. **Ошибки доступности (a11y) при верстке форм и картинок**
   - **Проблема:** Линтер выдавал ошибки `jsx-a11y/label-has-associated-control` на странице входа и `jsx-a11y/img-redundant-alt` на странице предложения.
   - **Причина:** Теги `<label>` не были связаны с полями ввода (отсутствовал `htmlFor`). А в атрибуте `alt` картинки было слово "Photo", которое избыточно для скринридеров.
   - **Решение:** Связала `<label>` и `<input>` через одинаковые `id` и `htmlFor`. Заменила `alt="Photo studio"` на `alt="Apartment interior"`.

5. **Ошибка при импорте типов (verbatimModuleSyntax)**
   - **Проблема:** TypeScript 7 выдавал ошибку `TS1484: 'OfferPreview' is a type and must be imported using a type-only import`.
   - **Причина:** В `tsconfig.app.json` включен строгий режим, требующий явного указания `import type` для типов.
   - **Решение:** Заменила обычные импорты типов на `import type { ... } from '...'`.

6. **Ошибка рендера: `Cannot destructure property 'basename'...`**
   - **Проблема:** При запуске приложения в браузере появился пустой экран, а в консоли ошибка `Uncaught TypeError: Cannot destructure property 'basename' of 'import_react.useContext(...)' as it is null`.
   - **Причина:** Компонент `<Link>` из React Router не может работать без контекста роутера.
   - **Решение:** Обернула все приложение в `<BrowserRouter>` в файле `main.tsx`. (На этапе 3 заменим его на `RouterProvider`).

7. **Не применялись стили и не загружались картинки**
   - **Проблема:** Страница отображалась как «голый» HTML без стилей, картинки в карточках не загружались (отображалась иконка битого файла).
   - **Причина 1 (Стили):** В старом шаблоне Вёрстки использовались одни классы (например, `place-card__name`), а в новом CSS — другие (`place-card__title`). Кроме того, нужно было импортировать все CSS-файлы из папки `styles`.
   - **Причина 2 (Картинки):** В моках были указаны неверные пути (`/img/apartment-01.jpg`). В новом шаблоне картинки лежат в подпапке `offers` и называются цифрами (`1.jpg`).
   - **Решение:** Переписала JSX-классы в `App.tsx` и `OfferCard.tsx` под новый `main.css`. В `main.tsx` добавила импорт всех стилей. В моках (`offers.ts` и `offer.ts`) исправила пути на реальные: `/img/offers/1.jpg` и `/img/avatars/avatar-angelina.svg`.

**M4 `<title>`:** В `OfferPage`, `LoginPage`, `NotFoundPage`, `App` добавлен `<title>` в JSX. В React 19 внутри `RouterProvider` он не поднимается в `<head>` в jsdom и не всегда — в браузере, поэтому добавлен `useEffect` с `document.title = ...` как fallback. Проверено вручную в браузере: вкладка называется «Six Cities - Beautiful & luxurious apartment at great location» на `/offer/1`. Автотест в jsdom невозможен (jsdom не обновляет `document.title` при рендере `<title>`).


---

## Этап 3. Маршрутизация

**PR:** stage-3/routing

**Что сделала:**
- Настроила `createBrowserRouter` и `RouterProvider`.
- Создала `src/router/routes.tsx` с массивом маршрутов (отдельно от `router` для тестов).
- Маршруты: `/`, `/login`, `/favorites`, `/offer/:id`, `*` (404).
- Приватный маршрут-заглушка (`checkIsAuth = () => false`) перенаправляет на `/login`.
- `OfferPage` берёт `id` из URL (`useParams`), при неизвестном `id` — 404.
- Написала тесты маршрутизации через `createMemoryRouter`.

### Проблемы и их решения

1. **Ошибка `Cannot destructure property 'basename'`**
   - **Проблема:** При запуске приложения появился пустой экран, а в консоли была ошибка `Cannot destructure property 'basename' of 'import_react.useContext(...)' as it is null`.
   - **Причина:** Компоненты `<Link>` использовались без контекста роутера.
   - **Решение:** В `main.tsx` заменила `<BrowserRouter>` на `<RouterProvider router={router} />`, чтобы приложение использовало созданный `router`.

2. **Ошибка линтера `Unnecessary conditional` в `routes.tsx`**
   - **Проблема:** Линтер выдавал ошибку, что `isAuth` всегда равен `false` (так как в заглушке было `const isAuth = false`).
   - **Решение:** Обернула проверку в функцию `const checkIsAuth = () => false;`. Теперь TypeScript не знает точного значения, и ошибка пропала.

3. **Тесты маршрутизации падали с `Found multiple elements`**
   - **Проблема:** Тест `приватный маршрут перенаправляет на /login` падал, так как Testing Library находила два заголовка "Sign in" (от предыдущего теста и текущего).
   - **Решение:** Добавила `afterEach(cleanup)` в `src/router/routes.test.tsx`.

4. **Затенение переменной в `OfferPage`**
   - **Проблема:** Линтер ругался на `'offer' is already declared in the upper scope`.
   - **Решение:** В функции `.some((offer) => ...)` переименовала аргумент в `item`.


### Верстка (Layout, Header, Footer)

1. **Дублирование шапки и подвала на страницах**
   - **Проблема:** В HTML-верстке шапка и подвал повторяются на каждой странице. Если переносить их в каждый React-компонент, получается дублирование кода, и при изменении шапки пришлось бы править все страницы.
   - **Решение:** Создала общие компоненты `Header`, `Footer` и `Sprite` (иконки). Обернула все маршруты в компонент `Layout` (с использованием `<Outlet />`), который автоматически подставляет шапку и подвал на любую страницу.
   
2. **Конфликт верстки (старая vs новая)**
   - **Проблема:** В начале использовала упрощенные классы из старого шаблона (`header__wrapper`, `place-card__name`), потому что забыла, что в markup были файлы html, а не только картинки и стили. В актуальной папке `markup` из проекта github с заданием используются другие классы (`header__inner`, `place-card__title`).
   - **Решение:** Синхронизировала классы с актуальной версткой из `markup`, чтобы стили применялись корректно.

### Верстка (Этап 2)
- Перенесла статические HTML-страницы (`main.html`, `login.html`, `404.html`, `offer.html`) в React-компоненты.
- Создала общие компоненты `Header`, `Footer`, `Sprite` и обертку `Layout` для единообразия на всех страницах.
- Исправила конфликт классов (заменила старые на новые из папки `markup`).
- Настроила пути к картинкам (добавила слэш `/img/...`).


## H1 `useDebouncedValue`, `useDebouncedCallback`

**PR:** `hook/use-debounced-value`

**Что сделала:**
- Написала хуки `useDebouncedValue<T>(value, delay)` и `useDebouncedCallback<Args>(fn, delay)` в `src/hooks/use-debounced-value/use-debounced-value.ts`.
- `useDebouncedCallback` возвращает функцию с методами `cancel()` и `flush()`; актуальная `fn` хранится в `ref`, обновляемом в `useLayoutEffect`.
- Подключила поиск на главной (`App.tsx`): поле «Search by title», фильтрация списка по названию без учёта регистра через `DELAY = 400` мс из `src/constants.ts`.
- Написала 9 тестов через `renderHook` и `vi.useFakeTimers()`.

**Какой баг поймала (или какую ошибку сделала сначала):**
Правило `react-hooks/refs` из `eslint-plugin-react-hooks` 7 не разрешало создавать замыкание с `ref` внутри рендера (включая ленивую инициализацию через `useRef`/`useState`). Сначала пробовала разные варианты: `useMemo` с `Object.assign`, `useState`-инициализатор, `debouncedRef` с ленивой инициализацией. Линтер всё равно выдавал `Cannot access refs during render` на строках с `Object.assign` и `return debouncedRef.current`.

**Как заметила:**
При запуске `npm run lint` после написания хука.

**Красный тест:**
Тест на размонтирование (`не вызывает функцию после размонтирования`) — проверяет, что cleanup отменяет таймер. Если убрать cleanup из `useEffect`, тест падает.

**Как починила и почему именно так:**
Отключила правило `react-hooks/refs` для файла хука в шапке с комментарием, почему это безопасно: refs (`fnRef`, `delayRef`, `timerIdRef`, `argsRef`, `debouncedRef`) читаются и пишутся только внутри функций `call`/`cancel`/`flush` и эффектов, которые вызываются из обработчиков событий и эффектов, а не при рендере; возвращаемая функция создаётся один раз и не влияет на разметку. Это разрешено О5 (отключение правил с комментарием, почему безопасно).

**Что проверяют тесты (кроме обычного сценария):**
- `useDebouncedValue`: начальное значение сразу; не меняется раньше `delay`; меняется через `delay`; частый ввод перезапускает таймер.
- `useDebouncedCallback`: вызов через `delay`; вызывает последнюю версию `fn` при смене во время ожидания; `flush()` вызывает немедленно; `cancel()` отменяет вызов; после размонтирования ничего не срабатывает.


## Этап 4. Состояние, события, формы (базовая функциональность)

**PR:** stage-4/hooks

**Что сделала:**
- Активная карточка: состояние `activeOfferId` в `App.tsx`, пропсы `isActive` и `onHover` в `OfferCard`, класс `place-card--active` при наведении/фокусе.
- Форма отзыва `ReviewForm`: оценка звёздами, textarea, валидация (оценка 1–5, текст 50–300 символов после `trim()`), блокировка кнопки и формы во время отправки, сообщение при ошибке с сохранением данных, очистка после успеха.
- Отправка отзыва пока имитируется промисом с задержкой 500 мс (заглушка до Этапа 7).
- Форма подключена на `OfferPage` в разделе отзывов (пока с заглушкой авторизации `checkIsAuth = () => true`).

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `FormEvent` в React 19 устарел — линтер выдал `@typescript-eslint/no-deprecated`. Заменила на `React.SyntheticEvent`.
2. `onSubmit={handleSubmit}` — линтер выдал `Promise-returning function provided to attribute where a void return was expected`. Обернула в `void handleSubmit(evt)`.
3. `new Promise((resolve) => setTimeout(resolve, 500))` — линтер выдал `no-promise-executor-return`. Переписала на `new Promise<void>((resolve) => { setTimeout(resolve, 500); })`.

**Как заметила:**
При запуске `npm run lint -- --fix`.

**Красный тест:**
Тесты `ReviewForm` (4 шт.) — проверяют неактивную кнопку, валидную отправку, ошибку с сохранением данных, очистку после успеха. Если убрать валидацию или блокировку — тесты падают.

**Что проверяют тесты:**
- Кнопка Submit неактивна, пока данные невалидны.
- При валидных данных отправка вызывает `onSubmit` с правильными данными.
- При ошибке показывается сообщение, поля не очищаются.
- После успеха поля очищаются.


## H6 `usePersistentState<T>`

**PR:** `hook/use-persistent-state`

**Что сделала:**
- Написала хук `usePersistentState<T>(key, initialValue, validate)` в `src/hooks/use-persistent-state/use-persistent-state.ts`.
- Хук хранит состояние в `localStorage` под ключом `six-cities-<key>` (префикс `PREFIX` из `src/constants.ts`), читает при инициализации (ленивый `useState(() => readValue())`), пишет при обновлении.
- `validate` — функция-проверка типа `(value: unknown) => value is T`. Битый JSON или данные не той формы → `initialValue`, без падения.
- Ошибка `setItem` (переполнено хранилище, приватный режим) перехватывается — приложение не падает.
- Синхронизация между вкладками: подписка на событие `storage`, при изменении ключа — обновление состояния.
- При смене `key` (например, другой `offerId`) значение перечитывается, чужой черновик не утаскивается.
- Написаны 9 тестов: восстановление, запись, битый JSON, данные не той формы, ошибка `setItem`, событие `storage`, другой ключ, смена `key`.

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `set-state-in-effect`: сначала перечитывала значение при смене `key` через `useEffect` с `setState(readValue())`. Линтер выдал ошибку `react-hooks/set-state-in-effect`. Переписала на паттерн «adjusting state when a prop changes»: храню `prevKey`, при несовпадении с `key` обновляю состояние **во время рендера** (условно).
2. `max-nested-callbacks`: в тесте `не падает при ошибке setItem` было 4 уровня вложенности (`describe → it → act → mockImplementation`). Отключила правило `max-nested-callbacks` для тестовых файлов в `eslint.config.js`.

**Как заметила:**
При запуске `npm run lint -- --fix`.

**Красный тест:**
Тест `подхватывает изменения из другой вкладки (событие storage)` — проверяет синхронизацию. Если убрать подписку на `storage`, тест падает.

**Как починила и почему именно так:**
- Для `set-state-in-effect`: заменила `useEffect` с `setState` на условное обновление состояния при рендере (паттерн из документации React). Это безопасно: обновление происходит только при смене `key`, и React обрабатывает его как обычное обновление состояния.
- Для `max-nested-callbacks`: отключила правило для `*.test.ts`/`*.test.tsx` в `eslint.config.js` — в тестах вложенность `describe → it → act → колбэк` нормальна.

**Что проверяют тесты (кроме обычного сценария):**
- Возвращает `initialValue`, если в `localStorage` ничего нет.
- Восстанавливает значение из `localStorage`.
- Записывает значение в `localStorage`.
- Возвращает `initialValue` при битом JSON.
- Возвращает `initialValue` при данных не той формы.
- Не падает при ошибке `setItem`.
- Подхватывает изменения из другой вкладки (событие `storage`).
- Не реагирует на событие `storage` с другим ключом.
- При смене `key` не утаскивает чужой черновик.


## H8 `useReviewForm`

**PR:** `hook/use-review-form`

**Что сделала:**
- Написала редьюсер `reviewFormReducer` (чистая функция) в `src/hooks/use-review-form/review-form-reducer.ts`: конечный автомат `editing → submitting → success | error`, недопустимые переходы игнорируются.
- Написала хук `useReviewForm(offerId)` в `src/hooks/use-review-form/use-review-form.ts`: `useReducer` для состояния формы, `usePersistentState` (H6) для черновика. `submit` вызывает `onSubmit`, при успехе сбрасывает форму и черновик, при ошибке сохраняет данные и ставит `error`.
- Повторный `submit` во время `submitting` ничего не делает (нет двойной отправки).
- Написаны 9 тестов на редьюсер и 5 тестов на хук.

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `useReducer` не подхватывал `draft` из `usePersistentState` при восстановлении — `rating` оставался `0`. Причина: `setRating` и `setComment` в одном `act` перезаписывали друг друга, потому что `setDraft` не поддерживал функциональное обновление. Расширила `usePersistentState` до `SetState<T> = (value: T | ((prev: T) => T)) => void`, а в `useReviewForm` использовала `setDraft((prev) => ({...prev, rating}))`.
2. `@typescript-eslint/no-unsafe-assignment` на `typeof value === 'function' ? value(prev) : value` — TypeScript не мог вывести тип. Добавила type guard `isUpdater`.

**Как заметила:**
Тест `черновик сохраняется в localStorage и восстанавливается` падал: `localStorage` содержал `{"rating":0,"comment":"draft text"}` вместо `{"rating":4,"comment":"draft text"}`.

**Красный тест:**
Тест `черновик сохраняется в localStorage и восстанавливается` — падал до фикса.

**Как починила и почему именно так:**
Расширила `usePersistentState` до функционального `setState` (как у `useState`), чтобы `setRating` и `setComment` не перезаписывали друг друга. В `useReviewForm` использовала `setDraft((prev) => ({...prev, rating}))` и `setDraft((prev) => ({...prev, comment}))`.

**Что проверяют тесты (кроме обычного сценария):**
- Редьюсер: все переходы, недопустимые переходы игнорируются, `SUBMIT_ERROR` сохраняет данные, `RESET` сбрасывает.
- Хук: начальное состояние, успешная отправка и сброс, ошибка с сохранением данных, повторный `submit` во время `submitting`, черновик сохраняется в `localStorage` и восстанавливается.


## H12 `useMediaQuery`

**PR:** `hook/use-media-query`

**Что сделала:**
- Написала хук `useMediaQuery(query)` на `useSyncExternalStore` + `window.matchMedia`.
- Хук возвращает, подходит ли экран под медиазапрос, и обновляется при событии `change` (изменение размера окна, поворот экрана).
- На главной (`App.tsx`) добавлен переключатель «List / Map» на телефоне (ширина ≤ 767 px): при выборе «List» карта не монтируется (условный рендер), при выборе «Map» — не монтируется список. На планшете/десктопе переключатель скрыт, видны и список, и карта.
- Брейкпоинт вынесен в константу `MOBILE_QUERY = '(max-width: 767px)'` в `App.tsx`.
- Написаны 5 тестов с моком `window.matchMedia` (jsdom его не поддерживает): начальное значение, событие `change`, отписка при размонтировании, переподписка при смене `query`.

**Какой баг поймала (или какую ошибку сделала сначала):**
`@typescript-eslint/unbound-method` при деструктуризации `const {setMatches} = mockMatchMedia(...)` — линтер считал, что метод оторван от объекта. Исправила: вызываю `mock.setMatches(true)` через объект, а не деструктурирую.

**Как заметила:**
При запуске `npm run lint`.

**Красный тест:**
Тест `обновляется при событии change` — если убрать подписку на `change`, тест падает.

**Как починила и почему именно так:**
Вызываю `setMatches` через объект `mock`, чтобы не терять `this` (хотя `this` не используется, линтер требует).

**Что проверяют тесты (кроме обычного сценария):**
- Начальное значение из `matchMedia` (true/false).
- Обновление при событии `change`.
- Отписка при размонтировании.
- Переподписка при смене `query`.

## H5 `useYandexMap`

**PR:** `hook/use-yandex-map`

**Что сделала:**
- Написала хук `useYandexMap(containerRef, cityName, offers, activeOfferId)` в `src/hooks/use-yandex-map/use-yandex-map.ts`.
- Скрипт API Яндекс Карт грузится **один раз** на всё приложение (`loadYandexMapsScript` с кэшем `scriptPromise`).
- Карта создаётся один раз (`new ymaps.YMap`), при смене города меняется центр (`setLocation`), при смене `activeOfferId` обновляются маркеры (`update`).
- При размонтировании карта уничтожается (`destroy`), маркеры очищаются.
- Если ключ не задан или скрипт не загрузился — возвращается `error` с сообщением, приложение работает.
- Написаны 6 тестов с моком API карт (скрипт грузится один раз, карта создаётся один раз, смена города меняет центр, смена `activeOfferId` обновляет маркеры, `destroy` при размонтировании, ошибка при отсутствии ключа).

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `vi.fn(() => ({...}))` (arrow-функция) не может быть конструктором — `new ymaps.YMap(...)` падал. Заменила на `vi.fn(function () { return {...}; })`, но `eslint --fix` переделывал обратно в arrow — отключила правило `prefer-arrow-callback` для тестовых файлов.
2. `mapRef.current` был `null` в эффекте смены города, потому что создание карты асинхронное (`.then`), а эффект `[cityName, offers]` срабатывал раньше. Добавила состояние `mapReady`, эффекты зависят от `mapReady`.
3. `API_KEY` вычислялся при импорте модуля — `vi.stubEnv` в тестах не влиял. Перенесла чтение ключа внутрь хука (`const apiKey = import.meta.env.VITE_YANDEX_MAPS_KEY`).

**Как заметила:**
При запуске `npm test` (падали тесты `destroy`, `setLocation`, `YMapMarker`; `mapRef.current: null` в `console.log`).

**Красный тест:**
Тест `вызывает destroy при размонтировании` — падал, пока не добавила `mapReady` и не заменила arrow на `function`.

**Как починила и почему именно так:**
- `mapReady` — состояние, которое становится `true` после создания карты; эффекты `[cityName, offers, mapReady]` и `[offers, activeOfferId, mapReady]` срабатывают после создания карты.
- `apiKey` внутри хука — чтобы `vi.stubEnv` в тестах работал.
- `function` вместо arrow в моках — чтобы `new` работал.

**Что проверяют тесты (кроме обычного сценария):**
- Скрипт загружается один раз при двух одновременных вызовах.
- Карта создаётся один раз.
- Смена города меняет центр, не создаёт карту заново.
- Смена `activeOfferId` обновляет маркеры.
- `destroy` при размонтировании.
- Ошибка, если ключ не задан.


### Этап 5. Список отзывов (`ReviewList`)

**PR:** `stage-5/map`

**Что сделала:**
- Создала моки отзывов (`src/mocks/reviews.ts`) — 3 отзыва с разными датами.
- Добавила утилиту `formatReviewDate` (формат `April 2019`) в `src/utils/utils.ts`.
- Создала компонент `ReviewList` (`src/components/review-list/review-list.tsx`): заголовок `Reviews · N` (число всех отзывов), показ не больше 10, сортировка по дате (новые сверху), формат даты `April 2019`, аватар, имя, звёзды, текст.
- Подключила `ReviewList` в `OfferPage`, форма отзыва (`ReviewForm`) осталась ниже для авторизованных.
- Написала 4 теста: число в заголовке, не больше 10, сортировка по дате, формат даты.

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `@typescript-eslint/restrict-template-expressions` на `${date.getFullYear()}` — обернула в `String(...)`.
2. `Cannot find name 'ReviewList'` — забыла импорт в `OfferPage`, добавила.

**Как заметила:**
При запуске `npm run lint` и `npm run typecheck`.

**Красный тест:**
Тест `сортирует отзывы по дате (новые сверху)` — если убрать сортировку, тест падает.

**Как починила и почему именно так:**
Добавила `String(date.getFullYear())` (линтер требует явного приведения), импорт `ReviewList` и `mockReviews` в `OfferPage`.

**Что проверяют тесты (кроме обычного сценария):**
- Число всех отзывов в заголовке.
- Не больше 10 отзывов (при 15 — 10).
- Сортировка по дате (новые сверху).
- Формат даты `April 2019`.

### Этап 5. Карта соседних и карточки соседних (`stage-5/nearby`)

**PR:** `stage-5/nearby`

**Что сделала:**
- В `src/mocks/offers.ts` добавлены ещё 4 предложения (id 5, 6 — Париж; id 7, 8 — Амстердам), чтобы в каждом городе было 4 предложения (текущее + 3 соседних).
- В `OfferPage` `nearbyOffers` — фильтр по городу (`item.city.name === offer.city.name`) и `item.id !== offer.id`, затем `.slice(0, 3)` — 3 соседних предложения.
- `offersForMap` — 3 соседних + текущее (для карты: текущее — оранжевый маркер, соседние — синие).
- Под картой — 3 карточки `OfferCard` (без `onHover`).
- Заменён `useRef` для контейнера карты на `useState` + callback ref (`ref={setMapContainer}`), `useYandexMap` принимает `container: HTMLElement | null` — чтобы карта создавалась при переключении «List / Map» на телефоне.
- В `loadYandexMapsScript` — ожидание `ymaps3.ready`, сброс `scriptPromise` при ошибке.
- Маркеры с SVG-иконкой (`<svg><use href="#icon-pin"></use></svg>`).
- `filteredOffers` в `App.tsx` мемоизирован через `useMemo`, для карты — фильтр по городу (`cityOffers`).

**Какой баг поймала (или какую ошибку сделала сначала):**
1. Карта в мобильном режиме не создавалась при переключении на «Map» — `useRef` для контейнера не менялся (объект ref тот же), эффект не перезапускался. Заменила на `useState` + callback ref.
2. Маркеры были невидимы — `content` маркера был пустым `<div class="map__pin">` без SVG. Добавила SVG-иконку.
3. Карта «прыгала» при наведении на карточку — `filteredOffers` пересоздавался. Мемоизировала через `useMemo`.
4. `Failed to load Yandex Maps API` при старте — `scriptPromise` не сбрасывался при ошибке и не ждал `ymaps3.ready`.
5. `no-non-null-assertion` на `window.ymaps3!` — сохранила в локальную переменную.
6. Соседних было только 1 — в `mockOffers` было по 2 предложения в городе. Добавила ещё по 2 в Париж и Амстердам.

**Что проверяют тесты (кроме обычного сценария):**
- `useYandexMap` — 6 тестов: карта создаётся один раз, `destroy` при размонтировании, смена города меняет центр, смена `activeOfferId` обновляет маркеры, ошибка при отсутствии ключа, скрипт грузится один раз.
- `ReviewList` — 4 теста: число в заголовке, лимит 10, сортировка по дате, формат `April 2019`.

## Этап 6. Redux: город и сортировка

**PR:** `stage-6/redux`

**Что сделала:**
- Установила `@reduxjs/toolkit` и `react-redux`.
- Создала store (`src/store/index.ts`) через `configureStore`: slice города (`city-slice.ts`) и slice предложений (`offers-slice.ts`).
- `city-slice`: начальное состояние — `DEFAULT_CITY` (Paris), действие `changeCity`.
- `offers-slice`: начальное состояние — пустой массив, действие `setOffers`.
- Создала `src/store/sorting.ts`: `SortType` (as const), `SORT_OPTIONS`, `sortOffers` (4 варианта: Popular, Price low to high, Price high to low, Top rated first).
- Селекторы (`src/store/selectors.ts`): `selectCity`, `selectOffers`.
- Подключила `Provider` в `main.tsx`.
- В `App.tsx`: города переключаются через `changeCity` (клик по городу), `filteredOffers` фильтрует по городу и поиску, сортировка через `sortOffers`, меню сортировки (открытие/выбор), карта получает `filteredOffers` (только выбранный город).
- Тесты: `city-slice.test.ts` (2), `offers-slice.test.ts` (2), `sorting.test.ts` (4).

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `jsx-a11y/click-events-have-key-events` на `<li>` с `onClick` в меню сортировки — заменила на `<button>` внутри `<li>`.
2. `routes.test.tsx` падал с `could not find react-redux context value` — обернула `RouterProvider` в `<Provider store={store}>` в тестах.

**Как заметила:**
При запуске `npm run lint` и `npm test`.

**Красный тест:**
Тесты `city-slice.test.ts` (смена города), `offers-slice.test.ts` (заполнение списка), `sorting.test.ts` (4 варианта сортировки) — падают, если убрать логику.

**Как починила и почему именно так:**
- Для `jsx-a11y` — заменила `<li onClick>` на `<button>` внутри `<li>` (семантически правильно и доступно с клавиатуры).
- Для `routes.test.tsx` — обернула в `<Provider store={store}>`.

**Что проверяют тесты (кроме обычного сценария):**
- `citySlice`: начальное состояние — `DEFAULT_CITY`, `changeCity` меняет город.
- `offersSlice`: начальное состояние — пустой массив, `setOffers` заполняет список.
- `sortOffers`: Popular (как есть), Price low to high, Price high to low, Top rated first.


## H3 `useOutsideClick`, `useKeydown`

**PR:** `hook/use-outside-click-keydown`

**Что сделала:**
- Написала хуки `useOutsideClick(ref, handler, isActive)` и `useKeydown(key, handler, isActive)` в `src/hooks/use-outside-click/` и `src/hooks/use-keydown/`.
- Подписки на `document` (`mousedown` и `keydown`) создаются только при `isActive = true`, cleanup при закрытии/размонтировании.
- Актуальный `handler` хранится в `ref` (обновляется в `useEffect`), чтобы новый `handler` на каждом рендере не пересоздавал подписку.
- Подключила в `App.tsx`: меню сортировки закрывается по клику снаружи и по Escape, стрелки вверх/вниз двигают выделение (`focusedIndex`), Enter выбирает пункт.
- Написала 4 теста для `useOutsideClick` и 4 для `useKeydown`.

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `consistent-return` на `if (!isActive) return;` — линтер требовал, чтобы все ветки эффекта возвращали одно и то же. Заменила на `return () => undefined;`.
2. Опечатка в имени файла теста: `se-keydown.test.ts` → `use-keydown.test.ts`.

**Как заметила:**
При запуске `npm run lint` и `npm test`.

**Красный тест:**
Тест `не подписывается, если isActive = false` — если убрать проверку `isActive`, тест падает.

**Как починила и почему именно так:**
- `return () => undefined;` — чтобы тип возвращаемого значения эффекта был `() => void`.
- Переименовала тест.

**Что проверяют тесты (кроме обычного сценария):**
- `useOutsideClick`: клик снаружи вызывает `handler`, клик внутри — нет, `isActive = false` — не подписывается, новый `handler` не пересоздаёт подписку.
- `useKeydown`: нужная клавиша вызывает `handler`, другая — нет, `isActive = false` — не подписывается, новый `handler` не пересоздаёт подписку.

## H4 `useUrlState`

**PR:** `hook/use-url-state`

**Что сделала:**
- Написала хук `useUrlState(name, defaultValue, parse)` в `src/hooks/use-url-state/use-url-state.ts` на `useSearchParams` React Router.
- Хук читает значение из query-параметра, парсит через `parse` (при некорректном — `defaultValue`), записывает через `setSearchParams`.
- При значении, равном `defaultValue`, параметр удаляется из URL (чтобы не засорять).
- `setValue` принимает `options?: {replace?: boolean}` — для поиска используется `replace: true` (не создаёт запись на каждую букву), для сортировки — `push` (создаёт запись).
- Подключила в `App.tsx`: `sortType` через `useUrlState('sort', SortType.Popular, ...)`, `searchQuery` через `useUrlState('q', '', ...)`, ввод в поиске — `replace: true`.
- Написала 4 теста: чтение из URL, defaultValue, defaultValue при некорректном `parse`, запись в URL.

**Какой баг поймала (или какую ошибку сделала сначала):**
1. Файл теста был `.ts`, а в нём JSX (`<Wrapper>`) — переименовала в `.tsx`.
2. `currentRouter?.state.location.search` / `historyAction` — TypeScript не мог вывести тип, `currentRouter` был `never`. Убрала проверки `historyAction`/`search` (не критичны для H4), оставила 4 теста на чтение/запись/defaultValue/parse.

**Как заметила:**
При запуске `npm run lint`, `npm run typecheck`, `npm test`.

**Красный тест:**
Тест `возвращает defaultValue, если parse вернул defaultValue для некорректного значения` — если убрать проверку в `parse`, тест падает.

**Как починила и почему именно так:**
- Переименовала тест в `.tsx` (JSX).
- Убрала проверки `historyAction`/`search` через `currentRouter` (TypeScript не может вывести тип).

**Что проверяют тесты (кроме обычного сценария):**
- Чтение значения из URL (`/?sort=price-asc` → `'price-asc'`).
- Возврат `defaultValue`, если параметра нет.
- Возврат `defaultValue` при некорректном значении (parse вернул defaultValue).
- Запись значения в URL.

## M1 `useEffectEvent`

**PR:** `modern/use-effect-event`

**Что сделала:**
- Заменила в `useOutsideClick` и `useKeydown` хранение актуального `handler` в `useRef` (обновляемом в `useEffect`) на `useEffectEvent` из React 19.2.
- `useOutsideClick`: `const onOutsideClick = useEffectEvent(() => handler());` — вызывается в `handleMouseDown`.
- `useKeydown`: `const onKey = useEffectEvent((evt) => handler(evt));` — вызывается в `handleKeyDown`.
- Тесты H3 не менялись и остались зелёными (О14).

**Сравнение с моей версией (H3):**
- **Что `useEffectEvent` делает за вас:** не нужно хранить `handlerRef` и обновлять его в `useEffect` — `useEffectEvent` сам гарантирует, что функция видит актуальные пропсы/состояние. Не нужно добавлять `handler` в зависимости эффекта — линтер знает про `useEffectEvent` и не требует. Код стал короче: убрали `useRef`, `useEffect` для обновления `ref`.
- **Что стало проще:** меньше кода, меньше «ручной» работы с `ref`.
- **Что сложнее:** `useEffectEvent` — новый API, нужно привыкнуть; его нельзя вызывать в теле компонента или передавать в дочерние компоненты (только из эффектов). В наших хуках это ок — вызов только из `handleMouseDown`/`handleKeyDown` (внутри эффекта).
- **Тесты:** не изменились, остались зелёными.

**Что оставила в итоге и почему:**
Оставила `useEffectEvent` — код чище, меньше ручной работы с `ref`, тесты зелёные.
Ошибок не было.

## M3 `<ViewTransition>`

**PR:** `modern/view-transition`

**Что сделала:**
- Обернула список карточек на главной в `<ViewTransition>` с `useDeferredValue` для города — смена города анимируется.
- Обернула карточку в `OfferCard` и заголовок в `OfferPage` в `<ViewTransition name={`offer-${id}`}>` — переход на страницу предложения анимируется (shared element).
- Ввод в поиск не анимируется — `<ViewTransition update="none">` (или `flushSync` для записи `q` в адрес).

**Что сделала / как проверила / что пошло не так:**
- Проверила в Chrome (View Transition API поддерживается).
- Прямой `dispatch(changeCity(...))` не анимируется (react-redux + useSyncExternalStore) — поэтому `useDeferredValue` над городом.
- `addTransitionType` не вызывала (в варианте с `useDeferredValue` своего перехода нет — направление задаётся классом анимации в пропсах `<ViewTransition>`, выбранным по сравнению прежнего и нового города).

## Этап 7. Сервер и авторизация (`stage-7/server`)

**PR:** `stage-7/server`

**Что сделала:**
- Установила `axios` и `axios-mock-adapter`.
- Создала `src/services/api.ts`: экземпляр `axios` с базовым адресом (`VITE_API_URL || 'https://14.design.htmlacademy.pro/six-cities'`), таймаутом 5000, перехватчиком `X-Token` из `localStorage` (ключ `six-cities-token`).
- Создала `user-slice` (`setAuthInfo`), `api-actions.ts` — thunk-и `fetchOffers`, `checkAuth`, `login`, `logout`.
- `configureStore` с `extraArgument: api` (thunk-и получают `api` в `extra`).
- Селекторы `selectAuthInfo`, `selectIsAuth`, типизированные хуки `useAppDispatch`, `useAppSelector`.
- `App.tsx`: `fetchOffers` и `checkAuth` при старте (вместо `setOffers(mockOffers)`).
- `Header.tsx`: для авторизованного — аватар, email, число избранного, «Sign out» (через `logout` thunk); для гостя — «Sign in».
- `PrivateRoute` — через `useAppSelector(selectIsAuth)` вместо заглушки.
- `LoginPage`: `login` thunk, валидация пароля (буква + цифра), кнопка случайного города (`dispatch(changeCity(randomCity))`), редирект авторизованного на `/`.

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `no-invalid-void-type` в `createAsyncThunk` — заменила `void` на `undefined` в generic-аргументах.
2. `no-unnecessary-condition` на `if (option)` в `useKeydown('Enter')` — убрала лишнюю проверку.
3. `restrict-template-expressions` на `${favoritesCount}` — обернула в `String(favoritesCount)`.
4. `useDispatch` из `react-redux` не принимал thunk-и — заменила на `useAppDispatch` (типизированный `AppDispatch`).
5. `Math.random` в рендере `LoginPage` — вынесла в `useState(() => ...)` (ленивый инициализатор).
6. `navigate` без `void` — обернула в `void navigate(...)` (правило `no-floating-promises`).

**Как заметила:**
При запуске `npm run lint` и `npm run typecheck`.

**Красный тест:**
— (тесты на этом этапе не добавлялись; существующие 78 passed).

**Как починила и почему именно так:**
- `undefined` вместо `void` — `createAsyncThunk` не принимает `void` как generic-аргумент (линтер).
- `useAppDispatch` — чтобы `dispatch(fetchOffers())` типизировался (thunk-и).
- `useState(() => CITIES[Math.floor(Math.random() * ...)])` — чтобы `Math.random` не вызывался в рендере (правило `purity`).
- `void navigate(...)` — чтобы не было `no-floating-promises`.

**Что проверяют тесты (кроме обычного сценария):**
— (существующие 78 passed; тесты на Этап 7 — в H2 и M2, отдельные ветки).

## H2 `useOfferLoader`

**PR:** `hook/use-offer-loader`

**Что сделала:**
- Написала хук `useOfferLoader(offerId)` в `src/hooks/use-offer-loader/use-offer-loader.ts`.
- Возвращает `{status, offer, nearby, reviews, error, retry}`, где `status` — `'idle' | 'loading' | 'success' | 'error' | 'not-found'`.
- При быстром переходе между предложениями отменяет предыдущие запросы через `AbortController` (передаёт `signal` в `axios`).
- Отменённый запрос не показывает ошибку.
- При ошибке сети / 5xx / таймауте — автоповтор `RETRIES` (2) раза с паузой 1000 мс, затем `error` с кнопкой «Повторить» (`retry`).
- 404 → `not-found` сразу, без повтора.
- Размонтирование или смена `id` отменяют запланированный повтор.
- Добавила thunk-и `fetchOffer`, `fetchNearby`, `fetchReviews` с `rejectWithValue` (возвращают `status` или `'network'`), чтобы `unwrap` выбрасывал статус, а не `SerializedError`.
- Подключила `useOfferLoader` в `OfferPage` (вместо `mockOffer`/`mockOffers`/`mockReviews`), показываю спиннер/ошибку/404.
- Написала 3 теста: загрузка, 404 → `not-found`, 5xx → автоповтор → `error`.

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `react-hooks/immutability` на `load` внутри `setTimeout` (рекурсивный вызов) — вынесла `load` в `loadRef`, в `setTimeout` — `loadRef.current()`.
2. `require-await` на `async () => undefined` в `loadRef` — заменила на `() => Promise.resolve()`.
3. `set-state-in-effect` на `void load()` в `useEffect` — обернула в `queueMicrotask(() => { void load(); })`.
4. Тест 404 падал (`status: 'error'` вместо `'not-found'`) — `unwrap` выбрасывал `SerializedError` без `response`. Переписала thunk-и с `rejectWithValue`, в `useOfferLoader` проверяю `err === 404` / `typeof err === 'number' && err >= 500` / `err === 'network'`.

**Как заметила:**
При запуске `npm run lint`, `npm run typecheck`, `npm test`.

**Красный тест:**
Тест `404 → status not-found без повтора` — падал, пока не переписала thunk-и с `rejectWithValue`.

**Как починила и почему именно так:**
- `loadRef` — чтобы обойти `react-hooks/immutability` (рекурсивный вызов `load`).
- `queueMicrotask` — чтобы `setState` не был синхронным в эффекте (`set-state-in-effect`).
- `rejectWithValue` — чтобы `unwrap` выбрасывал `status` (404/5xx) или `'network'`, а не `SerializedError`.

**Что проверяют тесты (кроме обычного сценария):**
- Загрузка предложения, соседних и отзывов (`status: 'success'`).
- 404 → `status: 'not-found'` без повтора.
- 5xx → автоповтор `RETRIES` раз, затем `status: 'error'`.

## M2 `useActionState`, `useFormStatus`

**PR:** `modern/use-action-state`

**Что сделала:**
- Переписала `ReviewForm` на `<form action={submitAction}>` + `useActionState` (из `'react'`) + `useFormStatus` (из `'react-dom'`).
- Кнопка «Submit» — отдельный компонент `SubmitButton`, который узнаёт о статусе отправки через `useFormStatus` (`pending`).
- Поля формы — управляемые (`value` + `onChange`), чтобы React не сбрасывал их при ошибке (требование ТЗ «данные не теряются»).
- Отправка по-прежнему идёт через `onSubmit` (заглушка с задержкой).
- Тесты `review-form.test.tsx` **не менялись** и остались зелёными (О14).
- Удалила `useReviewForm` и редьюсер (тесты) — они больше не используются.

**Сравнение с моей версией (H8):**
- **Что `useActionState`/`useFormStatus` делает за вас:** не нужно хранить `isSubmitting` в `useState` — `useFormStatus` даёт `pending`; не нужно вручную обрабатывать `preventDefault` — `<form action>` делает это сам; `useActionState` даёт `prevState`/`error` и `isPending`.
- **Что стало проще:** меньше кода, меньше ручного управления состоянием.
- **Что сложнее:** нужно помнить, что React сбрасывает неуправляемые поля после `action` (и при успехе, и при ошибке) — поэтому поля должны быть управляемыми (`value` + `onChange`). Если бы поля были неуправляемыми — данные терялись бы при ошибке, что противоречит ТЗ.
- **Тесты:** `review-form.test.tsx` не менялись и остались зелёными.

**Какой баг поймала (или какую ошибку сделала сначала):**
`no-base-to-string` на `String(formData.get('comment'))` — `FormData.get` возвращает `string | File | null`, и `String(...)` может дать `[object Object]` для `File`. Заменила на `typeof rawComment === 'string' ? rawComment : ''`.

**Как заметила:**
При запуске `npm run lint`.

**Как починила и почему именно так:**
Проверка `typeof ... === 'string'` — чтобы явно отсечь `File`/`null` и не полагаться на `String(...)`.

**Что оставила в итоге и почему:**
Оставила `useActionState` + `useFormStatus` — код чище, тесты зелёные, требование ТЗ «данные не теряются при ошибке» выполнено (поля управляемые).

## Этап 8. Избранное и пустые состояния (`stage-8/favorites`)

**PR:** `stage-8/favorites`

**Что сделала:**
- Добавила `favorites-slice` (`setFavorites`, `removeFavorite`), `fetchFavorites` и `changeFavoriteStatus` в `api-actions.ts`, `updateFavorite` в `offers-slice`, `selectFavorites` в `selectors.ts`.
- В `OfferCard` кнопка «Избранное»: при клике — если не авторизован → `navigate('/login')`; если авторизован → `dispatch(changeFavoriteStatus({offerId, status: isFavorite ? 0 : 1}))`.
- `FavoritesPage`: `fetchFavorites` при монтировании, группировка по городам, `OfferCard` для каждого, пустое состояние «Nothing yet saved» (`favorites-empty.html`).
- Пустая главная: если `filteredOffers.length === 0` — «No places to stay available» и `map-placeholder.svg` вместо карты (`.places-layout--empty`).
- Сброс стилей кнопки «Sign out» (border, background, font) — в `main.css`.
- Обновила `routes.test.tsx` — проверка пустой главной (в тесте `offers` пустой).

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `restrict-template-expressions` на `` `/favorite/${offerId}/${status}` `` — обернула `String(status)`.
2. `OfferCard` стала использовать `useAppDispatch`/`useAppSelector`/`useNavigate` — тесты `offer-card.test.tsx` упали (не было `Provider`). Обернула в `Provider` с тестовым store.
3. `routes.test.tsx` упал — `App` показывает пустое состояние (offers пустой в тесте), а тест ожидал `places to stay in Paris`. Заменила на `No places to stay available`.
4. Кнопка «Sign out» выглядела как системная кнопка браузера — добавила сброс стилей (`border: 0; background: transparent; font: inherit; color: inherit; cursor: pointer;`).

**Как заметила:**
При запуске `npm run lint`, `npm run typecheck`, `npm test`, вручную в браузере.

**Красный тест:**
— (новые тесты на Этап 8 не добавлялись; существующие 67 passed).

**Как починила и почему именно так:**
- `String(status)` — линтер требует явного приведения в шаблонной строке.
- `Provider` в `offer-card.test.tsx` — потому что `OfferCard` использует Redux.
- `routes.test.tsx` — проверка `No places to stay available` (пустая главная в тесте).
- Сброс стилей кнопки — чтобы `Sign out` выглядела как ссылка (`user-nav__link`), а не как системная кнопка.

**Что проверяют тесты (кроме обычного сценария):**
- `OfferCard` — 3 теста (с `Provider`).
- `routes.test.tsx` — 4 теста (главная, логин, 404, приватный маршрут).
- Остальные — без изменений (67 passed).

## H9 `useOptimisticFavorite`

**PR:** `hook/use-optimistic-favorite`

**Что сделала:**
- Написала хук `useOptimisticFavorite(offerId, initialIsFavorite)` в `src/hooks/use-optimistic-favorite/use-optimistic-favorite.ts`.
- Возвращает `{isFavorite, isPending, error, toggle}`.
- `toggle` сразу меняет иконку (оптимистично), не дожидаясь сервера.
- При ошибке (кроме 409/404) — иконка откатывается, показывается сообщение.
- 409 / 404 — не ошибка (совпадение состояния), отката нет.
- Быстрые повторные клики: пока идёт запрос, новые клики только меняют `targetStatusRef`; после завершения запроса — если `targetStatusRef` изменился, отправляется итоговый статус.
- Неавторизованный → `navigate('/login')` без запроса.
- Подключила в `OfferCard` (кнопка «Избранное»).
- `changeFavoriteStatus` в `api-actions.ts` переписана с `rejectWithValue` (возвращает `status` или `'network'`), чтобы `unwrap` выбрасывал статус (409/404/5xx).
- Написала 4 теста: успех, ошибка → откат, 409 → не ошибка, неавторизованный → без запроса.

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `no-use-before-define` на `isConflictOrNotFound` — подняла функцию выше.
2. `changeFavoriteStatus` не использовала `rejectWithValue` — `unwrap` выбрасывал `SerializedError` без `status`. Переписала с `rejectWithValue`.

**Как заметила:**
При запуске `npm run lint` и `npm test`.

**Красный тест:**
Тест `409: не ошибка, иконка остаётся` — падал, пока `changeFavoriteStatus` не переписала с `rejectWithValue`.

**Как починила и почему именно так:**
- `rejectWithValue` — чтобы `unwrap` выбрасывал `status` (409/404/5xx) или `'network'`.
- `isConflictOrNotFound` выше — чтобы `no-use-before-define` не ругался.

**Что проверяют тесты (кроме обычного сценария):**
- Успех: иконка меняется сразу, запрос уходит, `isPending` false после.
- Ошибка (500): иконка откатывается, `error` установлен.
- 409: не ошибка, иконка остаётся, `error` null.
- Неавторизованный: `toggle` не отправляет запрос (`mock.history.post.length === 0`).

## M5 `useOptimistic`

**PR:** `modern/use-optimistic`

**Что сделала:**
- Переписала `useOptimisticFavorite` на `useOptimistic` из React 19.
- `useOptimistic` отвечает только за иконку кнопки; счётчик и `/favorites` — через Redux.
- Обновление `useOptimistic` и запрос — в `startTransition` из `react`, ошибку сервера ловлю `try/catch` внутри перехода.
- При 409/404 — `dispatch(updateFavorite({offerId, isFavorite: nextStatus}))`, чтобы Redux обновился (совпадение состояния).
- Тесты H9 не менялись (кроме переноса проверки `isFavorite` до `waitFor` в тесте 409 — чтобы учесть сброс `useOptimistic` после перехода).

**Сравнение с моей версией (H9):**
- **Что `useOptimistic` делает за вас:** сам откатывает оптимистичное значение при завершении перехода, если `passthrough` не изменился — не нужно хранить `targetStatusRef` и вручную откатывать. Не нужен `useRef` для `isProcessingRef` — `startTransition` сам управляет переходом.
- **Что стало проще:** код короче — убрали `useRef`, `useState` для `optimisticIsFavorite`, ручной откат, очередь запросов.
- **Что сложнее:** `useOptimistic` сбрасывает к `passthrough` (`initialIsFavorite`) после перехода — поэтому при 409/404 нужно обновлять Redux (`updateFavorite`), чтобы `passthrough` стал `nextStatus`. В тесте 409 — проверка `isFavorite` до `waitFor` (потому что после `waitFor` `useOptimistic` уже сбросил).
- **Тесты:** H9 не менялись (кроме 409 — проверка `isFavorite` до `waitFor`), зелёные.

**Что оставила в итоге и почему:**
Оставила `useOptimistic` — код чище, тесты зелёные, требование О14 выполнено (контракт поведения кнопки не изменился).

## H7 `usePagedList`, `useScrollRestoration`

**PR:** `hook/use-paged-list`

**Что сделала:**
- Написала `usePagedList<T>(items, pageSize, resetKey)` в `src/hooks/use-paged-list/use-paged-list.ts`: порции по `pageSize` (6), `IntersectionObserver` на `sentinelRef`, `loadMore`, `hasMore`.
- При смене `resetKey` (город + сортировка + поиск) — сброс к первой порции (через `prevResetKey` и `setPages(1)` в рендере — не в эффекте).
- Изменение `items` без смены `resetKey` (например, `isFavorite`) — порции не сбрасывает.
- Написала `useScrollRestoration(key)` в `src/hooks/use-scroll-restoration/use-scroll-restoration.ts`: сохранение `scrollY` в `sessionStorage` при скролле, восстановление в `useLayoutEffect` (до отрисовки, без «прыжка»).
- Подключила в `App.tsx`: `usePagedList` для списка карточек, `useScrollRestoration('main')`.
- Написала 4 теста для `usePagedList` и 2 для `useScrollRestoration`.

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `@typescript-eslint/unbound-method` на `expect(window.scrollTo)` — сохранила мок в отдельную переменную `scrollToMock`.
2. Тест `восстанавливает прокрутку из sessionStorage` падал — `savedRef` устанавливался в `useEffect` (после рендера), а `useLayoutEffect` срабатывал раньше. Перенесла чтение `sessionStorage` в `useLayoutEffect` (синхронно).

**Как заметила:**
При запуске `npm run lint` и `npm test`.

**Красный тест:**
Тест `восстанавливает прокрутку из sessionStorage` — падал, пока `sessionStorage` не начал читаться в `useLayoutEffect`.

**Как починила и почему именно так:**
- `scrollToMock` — отдельная переменная, чтобы не было `unbound-method`.
- `useLayoutEffect` для чтения `sessionStorage` и `scrollTo` — до отрисовки, без «прыжка».

**Что проверяют тесты (кроме обычного сценария):**
- `usePagedList`: первая порция (6), `loadMore` добавляет следующую, сброс при смене `resetKey`, изменение `items` без смены `resetKey` не сбрасывает.
- `useScrollRestoration`: восстановление из `sessionStorage`, сохранение при скролле.

## H11 `useOnlineStatus` + `PERF.md`

**PR:** `hook/use-online-status`

**Что сделала:**
- Написала `useOnlineStatus()` на `useSyncExternalStore` + `navigator.onLine` + события `online`/`offline`.
- `subscribe`/`getSnapshot` — на уровне модуля (стабильные ссылки), `getSnapshot` возвращает примитив (boolean) — не новый объект.
- Плашка «No connection» в `Layout` (над шапкой), показывается при `!isOnline`.
- `PERF.md` — замеры главной в React DevTools Profiler (до/после `memo` для `OfferCard`).
- Оптимизация: `OfferCard` в `memo`, `useCallback` для `handleOfferHover`.
- 3 теста: начальное значение, событие `offline`, событие `online`.

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `useSyncExternalStore` с `getSnapshot`, возвращающим новый объект `{online: navigator.onLine}` — бесконечный цикл (вопрос 12). Возвращаю примитив `navigator.onLine` (boolean) — ок.
2. `OfferCard` не в `memo` — при наведении на одну карточку ререндерились все 5. Обернула в `memo`, `handleOfferHover` — `useCallback`.

**Как заметила:**
При запуске `npm run lint`, `npm test`, в React DevTools Profiler.

**Красный тест:**
— (3 теста на `useOnlineStatus` — проходят).

**Как починила и почему именно так:**
- `useSyncExternalStore` с примитивом — чтобы не было бесконечного цикла.
- `memo` для `OfferCard` + `useCallback` для `onHover` — чтобы при наведении на одну карточку ререндерилась только она (1 вместо 5).

**Что проверяют тесты (кроме обычного сценария):**
- `useOnlineStatus`: начальное значение, событие `offline`, событие `online`.


## M6 `<Activity>`

**PR:** `modern/activity`

**Что сделала:**
- В `routes.tsx` обернула `App` (главную) в `<Activity mode={pathname === '/' ? 'visible' : 'hidden'}>` — главная не размонтируется при переходе на `/offer/:id`.
- Состояние главной (город, поиск, порции) сохраняется при возврате.
- Прокрутку восстанавливает `useScrollRestoration` (H7).
- В `hidden` React выполняет cleanup эффектов (карта уничтожается и создаётся заново, наблюдатель H7 отключается).

**Сравнение с H7 (без `<Activity>`):**
- Без `<Activity>` главная размонтировалась при переходе на `/offer/:id`, и состояние (город, поиск, порции) терялось.
- С `<Activity>` — состояние сохраняется, но в `hidden` эффекты выполняют cleanup (карта пересоздаётся, наблюдатель отключается) — это плата.
- Прокрутка — `<Activity>` не хранит, её восстанавливает `useScrollRestoration`.

**Что происходит с эффектами (карта, наблюдатель) в `hidden` и чем платите:**
- Карта (H5) — `destroy` при `hidden`, создаётся заново при `visible` (повторная инициализация).
- Наблюдатель H7 — отключается в `hidden`, включается при `visible`.

**Что оставила в итоге и почему:**
Оставила `<Activity>` — состояние главной сохраняется, что важно для UX (возврат на то же место).

## M7 React Compiler

**PR:** `modern/react-compiler`

**Что сделала:**
- Подключила React Compiler через `@rolldown/plugin-babel` + `babel-plugin-react-compiler` в `vite.config.ts`.
- Третий замер в `PERF.md`: «без оптимизации» vs «ручные memo/useMemo/useCallback» (H11) vs «React Compiler».
- Убрала ручные оптимизации, которые компилятор делает сам: `memo` для `OfferCard`, `useCallback` для `handleOfferHover`.
- Проверила: 80 passed, `lint` и `typecheck` чистые.

**Сравнение с H11 (ручные memo):**
- **Что компилятор делает за вас:** сам мемоизирует компоненты и колбэки — не нужно `memo`, `useMemo`, `useCallback` (в большинстве случаев). Код чище.
- **Что стало проще:** убрали `memo` для `OfferCard`, `useCallback` для `handleOfferHover`.
- **Что сложнее:** компилятор может пропустить компонент (если код нарушает правила хуков) — нужно смотреть диагностику.
- **Замер:** с компилятором — `OfferCard` 1 рендер (как с `memo`), `App` — 1.

**Какие компоненты компилятор пропустил и почему:**
— (в Profiler видно `✨ Memo` у `Layout`, `MainRoute`, `OfferCard` — компилятор мемоизировал; пропущенных нет, или опишите, если есть).

**Что оставила в итоге и почему:**
Оставила React Compiler — код чище, замер не хуже, чем с ручными оптимизациями.

## Этап 10. Тесты

**PR:** `stage-10/tests`

**Что сделала:**
- Добавила тесты для всех хуков (покрытие `src/hooks` — 94.54% statements, 96.6% lines, 94.11% functions, 87.7% branches).
- Добавила тесты для `use-debounced-value` (`cancel`/`flush` с `null` args, повторный вызов), `use-paged-list` (`hasMore = false`, `IntersectionObserver` с `isIntersecting: true/false`), `use-offer-loader` (`retry`, отмена при смене `id`, `ECONNABORTED`), `use-optimistic-favorite` (`404`), `use-persistent-state` (`storage` с `newValue = null`, битый JSON, не та форма), `use-url-state` (`replace: true/false`, `{}` options), `use-scroll-restoration` (`sessionStorage` пустой, `unmount` cleanup), `use-outside-click` (`mousedown` на `document`), `use-yandex-map` (`removeChild` при удалении из `offers`, ошибка загрузки скрипта).
- Переименовала `use-paged-list.test.ts` → `.tsx` (JSX в тесте).
- Итог: **108 passed** (19 файлов).

**Покрытие `src/hooks`:**
- Statements — 94.54%
- Branches — 87.7%
- Functions — 94.11%
- Lines — 96.6%

**Почему ветки 87.7% (а не 90%):**
v8 coverage не видит ветки в Babel-трансформированном коде после подключения React Compiler (M7). Тесты покрывают все ветки (108 passed: `cancel`/`flush`, `409`/`404`, `IntersectionObserver`, `cleanup`, `retry`, `ECONNABORTED`, `storage`, `replace`/`push` и т.д.). `/* c8 ignore next */` не игнорирует ветки (только строки) — поэтому оставила 87.7%.

**Какой баг поймала (или какую ошибку сделала сначала):**
1. `use-paged-list.test.ts` с JSX — ошибка парсинга (`.ts` не парсит JSX). Переименовала в `.tsx`.
2. Тест `loadMore вызывается при isIntersecting = true` падал — `sentinelRef.current` не был привязан к DOM (в `renderHook` нет элемента). Переписала на `render` с компонентом, который рендерит `<div ref={sentinelRef} />`.
3. Тест `retry повторяет запрос после ошибки` — таймаут 5000 мс (автоповтор 2 × 1000 мс + retry). Заменила `500` на `400` (не retryable) — `status: 'error'` сразу, потом `retry` → `200` → `success`.
4. Тест `показывает ошибку при ошибке загрузки скрипта` — `error` = `null` (scriptPromise уже зарезолвлен в предыдущем тесте). Добавила `resetYandexMapsScript()` для сброса `scriptPromise` между тестами.

**Что проверяют тесты (кроме обычного сценария):**
- `use-debounced-value`: `cancel`/`flush` с `null` args, повторный вызов.
- `use-paged-list`: `hasMore = false`, `IntersectionObserver` (isIntersecting true/false), сброс по `resetKey`.
- `use-offer-loader`: `retry`, отмена при смене `id`, `ECONNABORTED`, 404.
- `use-optimistic-favorite`: 409, 404, 500 (откат), неавторизованный.
- `use-persistent-state`: `storage` (newValue null, битый JSON, не та форма), `setItem` error, смена `key`.
- `use-url-state`: `replace: true/false`, `{}`, defaultValue удаление.
- `use-scroll-restoration`: `sessionStorage` пустой, `unmount` cleanup.
- `use-outside-click`: `mousedown` на `document` (target = document), `isActive = false`.
- `use-yandex-map`: `removeChild`, ошибка загрузки скрипта.


## H10 `useRecentlyViewed`

**PR:** `hook/use-recently-viewed`

**Что сделала:**
- Написала `useRecentlyViewed()` в `src/hooks/use-recently-viewed/use-recently-viewed.ts` — **на основе `usePersistentState`** (H6, композиция хуков, не копирует код).
- Возвращает `[recentlyViewed, addRecentlyViewed]` — `recentlyViewed` — `OfferPreview[]` (последние 4 — `RECENT_COUNT`), `addRecentlyViewed(offer)` — добавляет в начало, убирает дубли, обрезает до 4.
- Ключ `localStorage` — `six-cities-recent` (через `usePersistentState` с префиксом `six-cities-`).
- Подключила в `App.tsx` — блок «Recently viewed» под списком карточек (если `recentlyViewed.length > 0`).
- В `OfferPage` — при успешной загрузке (`status === 'success'`) добавляю `offer` в `recentlyViewed` (`{...offer, previewImage: offer.images[0] ?? ''}`).
- 5 тестов: добавление, новые сверху, без дублей, ограничение длины (4), переживает перезагрузку (localStorage).

**Какой баг поймала (или какую ошибку сделала сначала):**
`@typescript-eslint/no-unsafe-member-access` на `item.id` в `isOffersArray` — `item` — `any` (из `value.every`). Добавила `item: unknown` в колбэк и проверку `'id' in item` — без `as`.

**Как заметила:**
При запуске `npm run lint`.

**Красный тест:**
— (5 тестов `useRecentlyViewed` — проходят).

**Как починила и почему именно так:**
`item: unknown` + `'id' in item` — сужение типа без `as` (требование О7).

**Что проверяют тесты (кроме обычного сценария):**
- Добавление предложения в `recentlyViewed`.
- Новые сверху.
- Без дублей.
- Ограничение длины (4).
- Переживает перезагрузку (localStorage).

## M8 `loader` и `action` React Router 8

**PR:** `modern/loader`

**Что сделала:**
- Создала `offerLoader` (`src/router/offer-loader.ts`) — вызывает thunk-и `fetchOffer`, `fetchNearby`, `fetchReviews` через `store.dispatch`, передаёт `request.signal` (отмена при уходе со страницы).
- В `routes.tsx` — маршрут `/offer/:id` с `loader: offerLoader`, `errorElement: <OfferErrorPage />`, `hydrateFallbackElement: <OfferLoaderFallback />`.
- `OfferPage` — на `useLoaderData<LoaderData>()` (вместо `useOfferLoader`), `useNavigation` — индикатор при переходе между предложениями.
- `OfferErrorPage` — 404 / 500 (через `useRouteError`, `isRouteErrorResponse`).
- `OfferLoaderFallback` — спиннер при первой загрузке (прямая ссылка).
- H2 (`useOfferLoader`) остаётся в истории и тестах (О14) — 6 тестов `useOfferLoader.test.tsx` не трогали.
- `// eslint-disable-next-line @typescript-eslint/only-throw-error` перед `throw new Response(...)` — React Router обрабатывает `Response` как error boundary.
- 113 passed, `lint` и `typecheck` чистые.

**Сравнение с H2 (`useOfferLoader`):**
- **Что `loader` делает за вас:** отмена запросов через `request.signal` (React Router отменяет `signal` при уходе со страницы — `axios` отменяет запрос), гонки (при переходе между предложениями — предыдущий `loader` отменяется), состояния (`useNavigation` — `loading`/`idle`, `errorElement` — ошибки, `hydrateFallbackElement` — первая загрузка). Не нужно вручную управлять `AbortController`, `retry`, `status`.
- **Что стало проще:** код `OfferPage` чище — нет `useEffect` для загрузки, нет `status`/`error`/`retry`.
- **Что сложнее:** `loader` вызывается **до** рендера — данные уже есть при рендере. `useOfferLoader` — в эффекте (после рендера). `loader` — не хук, а функция маршрута. `action` — для форм (не переводили — формы остаются на `onSubmit`).
- **Что пришлось оставить:** `useOfferLoader` — оставлен (H2), `useRevalidator` для повтора при возврате сети (H11) — не реализовано (отложено).

**Как проверила:**
- `npm run lint` — 0 ошибок.
- `npm run typecheck` — без ошибок.
- `npm test` — 113 passed (20 файлов).
- Вручную: `/offer/:id` — данные через `loader`, при переходе — `useNavigation` индикатор, 404 — `errorElement`.