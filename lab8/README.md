# Лабораторна робота № 8 – Page Object Model, фікстури, тестові дані (варіант 4)

Рефакторинг набору ЛР6 для Swag Labs: сторінкові й компонентні об'єкти, фікстури,
збережений стан автентифікації, фабрики даних Faker з фіксованим seed.
Варіант 4: користувач `problem_user` має окремий файл стану `.auth/problem.json`
і окремий проєкт `problem-user` у конфігурації.

## Запуск

```bash
npm install
npx playwright install chromium
npx playwright test                              # проти https://www.saucedemo.com
npx playwright test --workers=4 --repeat-each=5  # перевірка ізоляції
```

Локальний стенд (якщо saucedemo.com недоступний):

```bash
node stand/server.mjs
BASE_URL=http://localhost:3000 npx playwright test
```

## Структура

```
tests/
├── pages/        login, inventory, cart, checkout
├── components/   header, product-card
├── fixtures/     index.ts – сторінкові фікстури й auto-фікстура seedFaker
├── data/         factories.ts (makeCustomer), users.ts
├── auth.setup.ts вхід standard_user і problem_user, збереження стану
└── *.spec.ts
```

Каталог `.auth/` у `.gitignore` – файли стану містять сесійні дані.
