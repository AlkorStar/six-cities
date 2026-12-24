# Замеры производительности (H11)

Замеры главной страницы в React DevTools Profiler: до и после оптимизации (`memo`, `useMemo`, `useCallback`). Скриншоты — в `docs/perf/`.

## Сценарий 1: наведение на карточку

### До оптимизации
- `OfferCard` — 5 рендеров (все карточки) при наведении на одну.
- `Header` — 1 рендер (в списке «What caused this update?»).
- `App` — 1 рендер.
- Скриншот: `docs/perf/hover-before.png`.

### После оптимизации (`OfferCard` в `memo`, `onHover` в `useCallback`)
- `OfferCard` — 1 рендер (активная; остальные — `Memo` bailout, серые).
- `Header` — не рендерился.
- `App` — 1 рендер.
- Скриншот: `docs/perf/hover-after.png`.

## Сценарий 2: смена города (Paris → Amsterdam)

### До/после
- `App` — 1 рендер, `OfferCard` — перерисовываются (новые карточки).
- Оптимизация не требуется (карточки новые, рендерятся по делу).

## Сценарий 3: смена сортировки (Popular → Price: low to high)

### До/после
- `App` — 1 рендер, `OfferCard` — перерисовываются (порядок изменился).
- Оптимизация не требуется.

## Что оптимизировали
- `OfferCard` — обёрнут в `memo` (чтобы не ререндерились все карточки при наведении на одну).
- `handleOfferHover` в `App.tsx` — `useCallback` (чтобы `onHover` был стабильным — `memo` работает).

## Что не дало эффекта (и убрано)
- замер показал, что достаточно `memo` для `OfferCard`

## Сценарий: наведение на карточку (React Compiler)

### С компилятором
- `OfferCard` — 1 рендер (активная; остальные — компилятор мемоизировал, значок `✨ Memo` в Profiler).
- `App` — 1 рендер.
- `Layout`, `MainRoute` — `✨ Memo` (компилятор).
- Скриншот: `docs/perf/hover-compiler.png` и `docs/perf/hover-compiler2.png`.

### Сравнение
| Вариант | OfferCard рендеров |
|---|---|
| Без оптимизации | 5 |
| `memo` + `useCallback` (H11) | 1 |
| React Compiler | 1 |

**Вывод:** React Compiler даёт тот же результат, что и ручные `memo`/`useCallback`, но код чище — ручные оптимизации убраны.