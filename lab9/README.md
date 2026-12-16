# Лабораторна робота № 9 – Контейнеризація та CI/CD (варіант 4)

Набір ЛР8 (Swag Labs, Page Object Model) у контейнері Docker і в конвеєрі GitHub Actions.
Варіант 4: кешування браузерів Playwright між прогонами без контейнера й порівняння часу
з контейнерним варіантом (`.github/workflows/browsers-cache.yml`).

## Локально

```bash
npm ci
npx playwright install chromium
npm run test:smoke          # лише @smoke
npm run test:regression     # усе, крім @smoke
npm test                    # повний набір
npm run allure:generate && npm run allure:open
```

Локальний стенд: `npm run stand`, далі `BASE_URL=http://localhost:3000 npm test`.

## Docker

```bash
docker build -t shop-tests .
docker run --rm \
  -v "$(pwd)/playwright-report:/app/playwright-report" \
  -v "$(pwd)/test-results:/app/test-results" \
  shop-tests
```

Тег образу `mcr.microsoft.com/playwright:v1.63.0-noble` збігається з `@playwright/test` 1.63.0
(версію зафіксовано точно, без `^`).

## Конвеєр (`.github/workflows/tests.yml`)

`quick` (ESLint + tsc) → `smoke` (@smoke, контейнер) → `regression` (4 шарди, blob) → `report`
(об'єднаний HTML + Allure, `if: always()`).
Захист `main`: обов'язкові перевірки `quick (lint + types)` і `smoke (@smoke)`.
