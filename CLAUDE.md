# Mail GenAIrator

Веб-сервис, который генерирует email-письма с помощью AI. Тестовое задание на роль
**Vibe Coder / AI-First Developer** (MVP за 48 часов).

## Стек

| Слой            | Технология                                      |
| --------------- | ----------------------------------------------- |
| Фреймворк       | Next.js (App Router) + TypeScript (strict)      |
| Стили / UI      | Tailwind CSS + shadcn/ui                         |
| Auth + БД       | Supabase (Auth + Postgres)                       |
| AI              | Google Gemini — модель `gemini-3.1-flash-lite`  |
| Деплой          | Vercel                                           |

## Принципы (обязательны к соблюдению)

- **Строгий TypeScript** — `strict: true`, без `any`, явные типы на границах модулей.
- **Разделение компонентов** — мелкие компоненты с одной зоной ответственности;
  логика в `lib/` и хуках, а не в JSX.
- **Никаких белых экранов** — все ошибки перехватываются и показываются пользователю
  (error boundaries, состояния загрузки/ошибки, toast-уведомления).
- **Полная адаптивность** — корректная работа на desktop / tablet / mobile.
- **AI за абстракцией** — провайдер AI скрыт за интерфейсом, чтобы mock и реальный
  Gemini были взаимозаменяемы без изменения вызывающего кода.
- **Журнал промптов** — каждый значимый промпт пользователя добавлять в
  `ESSENTIAL_PROMPTS.md` (основа для AI Development Report).

## Обязательный функционал задания

1. **Landing page** — hero, описание сервиса, преимущества, FAQ, CTA, адаптив.
2. **Авторизация** — регистрация / вход / выход (Supabase).
3. **Dashboard** — поле темы письма, выбор тона, выбор длины, кнопка Generate, вывод результата.
4. **AI Generation** — Gemini с возможностью переключения на mock-режим.
5. **Premium** — страница Pricing + кнопка Upgrade (красивый flow, без обязательного Stripe).
6. **Profile** — страница профиля (минимальная допустима).
7. **Error handling** — отсутствие белых экранов, корректный показ ошибок.
8. **Responsive** — desktop / tablet / mobile.
9. **Deploy** — опубликован на Vercel, в отклике рабочий URL.

## Что приложить к отклику

- Ссылка на открытый GitHub-репозиторий.
- Ссылка на работающий проект (проверить перед отправкой).
- README: запуск, технологии, структура, принятые решения.
- **AI Development Report** (важнейшая часть): какие AI-инструменты и модели,
  как строился процесс, 10–20 ключевых промптов, что бы улучшил при наличии времени.

## Планируемая структура папок

```
mail geairator/
├── CLAUDE.md                  # этот файл — контекст между сессиями
├── README.md
├── AI_REPORT.md               # AI Development Report
├── .env.local                 # секреты (в .gitignore)
├── .env.example               # шаблон переменных окружения
├── components.json            # конфиг shadcn/ui
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── public/                    # статика, favicon, og-image
└── src/
    ├── app/
    │   ├── layout.tsx          # корневой layout
    │   ├── page.tsx            # Landing
    │   ├── globals.css
    │   ├── error.tsx           # глобальный error boundary
    │   ├── not-found.tsx
    │   ├── (auth)/
    │   │   ├── login/page.tsx
    │   │   └── register/page.tsx
    │   ├── dashboard/page.tsx
    │   ├── pricing/page.tsx
    │   ├── profile/page.tsx
    │   └── api/
    │       └── generate/route.ts   # серверный эндпоинт генерации
    ├── components/
    │   ├── ui/                 # компоненты shadcn/ui
    │   ├── landing/            # hero, features, faq, cta, ...
    │   ├── dashboard/          # форма генерации, вывод результата
    │   └── shared/             # navbar, footer, theme-toggle, ...
    ├── lib/
    │   ├── supabase/           # client.ts, server.ts, middleware.ts
    │   ├── ai/                 # provider.ts (интерфейс), gemini.ts, mock.ts
    │   ├── validations/        # zod-схемы
    │   └── utils.ts            # cn() и хелперы
    ├── hooks/                  # пользовательские React-хуки
    ├── types/                  # общие TypeScript-типы
    └── middleware.ts           # защита роутов / сессии Supabase
```

## Переменные окружения

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GEMINI_API_KEY=
AI_PROVIDER=gemini            # gemini | mock — переключение режима AI
```

## Figma

- Файл дизайна: `https://www.figma.com/design/GXmM1f1mXhystMwU1jJRux` (страница «Mail GenAIrator — Screens»).
- Захвачены через `generate_figma_design` (code → design): Landing `7:2`, Login `8:2`, Register `9:2`.
- Для повторного/нового захвата: временно добавить в `layout.tsx` `<script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async />`, открыть страницу с хэшем `#figmacapture=...`, затем удалить скрипт.
- Dashboard ещё не в Figma — нужен готовый UI генератора + авторизация/env.

## Команды

```bash
npm run dev        # локальная разработка
npm run build      # production-сборка
npm run lint       # проверка ESLint
npm run typecheck  # tsc --noEmit
npm run test       # Vitest (unit-тесты слоя генерации)
npm start          # запуск production-сборки
```

## Статус прогресса

- [x] Папка проекта, CLAUDE.md
- [x] Инициализация Next.js + TS + Tailwind + ESLint + shadcn/ui, структура папок, .env.example
- [x] Supabase: подключён реальный проект (URL+publishable key в .env.local), auth работает, защита роутов проверена
- [x] AI-слой (интерфейс + mock + Gemini) + route `POST /api/generate` с валидацией, 429→fallback на mock, JSON-ошибки
- [x] Landing (hero, как это работает, FAQ-аккордеон, финальный CTA, футер, адаптив)
- [x] Auth (регистрация/вход/выход) — server actions, формы-компоненты, защита роутов в middleware
- [x] Dashboard + генерация (форма тема/тон/длина, Generate, результат+копировать, loading/error, /api/generate)
- [x] Pricing + Upgrade flow (Free/Pro, модал «оформление Pro», апгрейд → user_metadata.plan)
- [x] Profile (минимальный: email + бейдж тарифа Free/Pro + выход)
- [x] Error handling: error.tsx + global-error.tsx + not-found.tsx, Toaster + toast на ошибках, никаких белых экранов
- [x] README + AI_REPORT (AI Development Report) готовы
- [~] GitHub: remote https://github.com/diffary/Mail_GenAIraitor.git подключён, ветка main; push после gh auth login
- [x] Бонус: Vitest-тесты слоя генерации (10 тестов) + GitHub Actions CI (lint/typecheck/test/build)
- [x] Деплой на Vercel: https://mail-genairator.vercel.app (env: Supabase + Gemini; /api/generate под auth-guard)
