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