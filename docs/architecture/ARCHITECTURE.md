# Архитектура lhtmpcloud

> Фиксируется в M0, проходит апрув на демо M0. Расхождение с кодом разбирает `arch-auditor`.

Библиотека чистых функций: без состояния, ввода-вывода и runtime-зависимостей (SPEC, вводная).

## Стек

TypeScript (strict, ESM, target ES2023), сборки в JS нет: `build` = `tsc --noEmit`. Тулчейн — только
devDependencies: vitest, eslint, dependency-cruiser, jscpd, knip, Playwright (ADR-0002).

## Модули

| Модуль | Назначение | Владелец | Док |
| --- | --- | --- | --- |
| `stats` | статистика над массивами чисел: `median`, `mode`, `sum`, `range` | naezo | `docs/modules/stats.md` |
| `text` | функции над строками: `slugify` | naezo | `docs/modules/text.md` |

## Границы и контракты

- Публичный API модуля — экспорт `src/modules/<модуль>/index.ts`; общей точки входа у библиотеки нет.
- Модули общаются только через `src/contracts/` (INV-6, INV-7); описание — `docs/architecture/contracts/`.
- Сейчас модули друг от друга не зависят и контрактов не импортируют: в `src/contracts/index.ts` только
  заготовка шаблона `ModuleName`.

## Потоки данных

Нет: вызывающий код импортирует функцию, она возвращает результат и не меняет вход.

## Решения

См. `adr/`. Здесь — только итог, без истории.
