# Модуль stats

- Владелец: naezo (см. OWNERS)
- Пути: `src/modules/stats/`, `tests/stats/`
- Контракты: нет
- Связанные ADR: ADR-0002

## Назначение

Чистые функции статистики над массивами чисел (SPEC §1, §1.1).

## Публичный API

Экспорт — из `src/modules/stats/index.ts`. Вход не меняется.

- `median(values: readonly number[]): number | null` — медиана; при чётной длине — среднее двух средних;
  пустой массив — `null`.
- `mode(values: readonly number[]): number | null` — самое частое число; при равенстве — меньшее;
  пустой массив — `null`.
- `sum(values: readonly number[]): number` — сумма; пустой массив — `0`.
- `range(values: readonly number[]): number | null` — разница максимума и минимума; пустой массив — `null`.

## Зависит от

Ничего.
