# Свои хуки

Таблица всех хуков проекта. Сигнатура, что возвращает, какие граничные случаи учтены.

| Хук | Сигнатура | Что возвращает | Граничные случаи |
|-----|-----------|----------------|------------------|
| `useDebouncedValue` | `useDebouncedValue<T>(value: T, delay: number): T` | Отложенное значение `T`, которое обновляется через `delay` мс после последнего изменения `value`. | Частый ввод перезапускает таймер; при размонтировании таймер очищается (cleanup в `useEffect`); начальное значение возвращается сразу. |
| `useDebouncedCallback` | `useDebouncedCallback<Args extends unknown[]>(fn: (...args: Args) => void, delay: number): DebouncedFunction<Args>` | Функцию с методами `cancel()` и `flush()`. Вызов всегда использует последнюю версию `fn` через `ref`, обновляемый в `useLayoutEffect`. | Смена `fn` во время ожидания — вызывается новая; `cancel()` отменяет запланированный вызов; `flush()` вызывает немедленно; после размонтирования ничего не срабатывает; повторный вызов перезапускает таймер. |
| `usePersistentState` | `usePersistentState<T>(key: string, initialValue: T, validate: (value: unknown) => value is T): [T, (value: T) => void]` | Состояние, синхронизированное с `localStorage` под ключом `six-cities-<key>`; возвращает `[state, setState]`. | Битый JSON; данные не той формы; ошибка `setItem`; событие `storage` из другой вкладки; смена `key` не утаскивает чужой черновик; префикс из `constants.ts`. |