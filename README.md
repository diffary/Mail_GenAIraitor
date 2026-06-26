# Mail GenAIrator

Веб-сервис, который генерирует email-письма с помощью AI. Пользователь описывает тему,
выбирает тон и длину — и получает готовое письмо за секунды. MVP в рамках тестового задания
(Vibe Coder / AI-First Developer).

Возможности:

- Лендинг (hero, «как это работает», FAQ, CTA, футер) — адаптивный
- Регистрация / вход / выход через Supabase Auth
- Личный кабинет: форма (тема, тон, длина) → генерация письма → копирование
- Генерация через Google Gemini с переключаемым mock-режимом и fallback при лимите
- Страница тарифов (Free / Pro) и имитация апгрейда Pro (без Stripe)
- Профиль со статусом тарифа
- Сквозная обработка ошибок: error boundary, 404, toast — никаких белых экранов

## Ссылки

- 🌐 **Живой проект:** https://mail-genairator.vercel.app
- 📄 **AI Development Report:** [AI_REPORT.md](./AI_REPORT.md)
- 🗒️ **Журнал ключевых промптов:** [ESSENTIAL_PROMPTS.md](./ESSENTIAL_PROMPTS.md)

## Стек

| Слой         | Технология                                              |
| ------------ | ------------------------------------------------------- |
| Фреймворк    | Next.js 16 (App Router) + React 19                      |
| Язык         | TypeScript (strict)                                     |
| Стили / UI   | Tailwind CSS v4 + shadcn/ui (на Base UI)                |
| Auth + БД    | Supabase (`@supabase/ssr`)                              |
| AI           | Google Gemini (REST API) с mock-провайдером             |
| Валидация    | Zod                                                     |
| Прочее       | sonner (toast), next-themes, lucide-react               |
| Деплой       | Vercel                                                  |

## Запуск

### 1. Переменные окружения

Скопируйте `.env.example` в `.env.local` и заполните:

```bash
# Supabase → Project Settings → API
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxx   # новый формат ключа
# (поддерживается и старое имя NEXT_PUBLIC_SUPABASE_ANON_KEY)

# AI: mock = демо без обращения к API; gemini = реальная генерация
AI_PROVIDER=mock
GEMINI_API_KEY=                      # нужен только при AI_PROVIDER=gemini
GEMINI_MODEL=gemini-3.1-flash-lite   # опционально, по умолчанию это значение
```

Где взять ключи Supabase: dashboard → **Project Settings → API** (`Project URL` и
`Publishable key`). Ключ `publishable` — публичный, безопасен для клиента.
Ключ Gemini: https://aistudio.google.com/apikey

> Без `GEMINI_API_KEY` оставляйте `AI_PROVIDER=mock` — приложение полностью работает
> в демо-режиме.

### 2. Установка и запуск

```bash
npm install      # установка зависимостей
npm run dev      # разработка → http://localhost:3000
npm run build    # production-сборка
npm start        # запуск production-сборки
npm run lint     # проверка ESLint
```

## Структура проекта

```
src/
├── app/
│   ├── layout.tsx              # корневой layout (шрифты, Toaster)
│   ├── page.tsx                # лендинг
│   ├── error.tsx               # error boundary приложения
│   ├── global-error.tsx        # error boundary корневого layout
│   ├── not-found.tsx           # страница 404
│   ├── (auth)/                 # группа роутов авторизации
│   │   ├── layout.tsx
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── dashboard/page.tsx      # кабинет (защищённый)
│   ├── pricing/page.tsx        # тарифы
│   ├── profile/page.tsx        # профиль (защищённый)
│   ├── api/generate/route.ts   # POST-эндпоинт генерации письма
│   └── middleware.ts (src/middleware.ts) # обновление сессии + защита роутов
├── components/
│   ├── ui/                     # компоненты shadcn/ui
│   ├── landing/                # секции лендинга
│   ├── auth/                   # формы входа/регистрации
│   ├── dashboard/              # генератор писем
│   ├── pricing/                # карточки тарифов + модал апгрейда
│   └── shared/                 # переиспользуемое (кнопка выхода)
├── lib/
│   ├── supabase/               # client / server / middleware-хелперы + креды
│   ├── ai/                     # провайдер-абстракция (types, mock, gemini, prompt, errors)
│   ├── auth/                   # server actions входа/регистрации + роуты
│   ├── billing/                # тарифы + апгрейд (user_metadata)
│   └── validations/            # zod-схемы
├── hooks/
└── types/
```

## Принятые решения

### Почему Supabase

Supabase даёт **auth + Postgres + хостинг сессий из коробки** — для MVP за ограниченное
время это убирает целый пласт работы (свой бэкенд для регистрации, хранение паролей,
выдача токенов). Конкретно:

- **`@supabase/ssr`** хранит сессию в cookie, доступных и серверу, и браузеру. Это даёт
  корректную работу Server Components и Server Actions, а главное — правильные редиректы
  на проде (Vercel), а не «мигание» защищённых страниц.
- **Сессия обновляется в middleware** на каждом запросе (`updateSession`), поэтому токен
  не «протухает» между серверными рендерами.
- **Защита роутов** вынесена в middleware (`isProtectedPath`): неавторизованного с
  `/dashboard` и `/profile` редиректит на `/login`, плюс второй рубеж — проверка прямо
  на странице.
- **Статус тарифа** (имитация Pro) хранится в `user_metadata.plan` — не пришлось заводить
  отдельную таблицу ради демо-апгрейда.
- Клиент читает **публичный** `publishable`-ключ (новый формат Supabase); безопасность
  данных обеспечивается на стороне БД (RLS), а не сокрытием ключа.

### Почему провайдер-абстракция для AI

Логика генерации спрятана за единым интерфейсом `EmailProvider`
(`lib/ai/types.ts`): у него один метод `generateEmail(input)`. Его реализуют два провайдера —
`geminiProvider` (реальный API) и `mockProvider` (заглушка). Выбор активного провайдера —
по переменной `AI_PROVIDER` (функция `getProvider()`), а вызывающий код всегда зовёт один
фасад `generateEmail()`.

Что это даёт:

- **Демо без затрат и ключей** — `AI_PROVIDER=mock` запускает сервис полностью,
  не обращаясь к платному API.
- **Замена модели без правок вызывающего кода** — архитектура из ТЗ «mock легко меняется
  на реальную модель» выполнена буквально: меняется одна переменная окружения.
- **Тестируемость и отсутствие vendor lock-in** — Gemini можно заменить на другого
  провайдера, реализовав тот же интерфейс.

### Как устроен fallback на mock

Цель — сервис не должен падать, если у Gemini закончился дневной лимит.

1. `geminiProvider` обращается к Gemini по REST (через `fetch`), чтобы напрямую видеть
   HTTP-статус ответа.
2. При **HTTP 429** (лимит исчерпан) он бросает типизированную ошибку `RateLimitError`.
3. Route handler `POST /api/generate` ловит именно `RateLimitError` и вместо ошибки
   вызывает `mockProvider.generateEmail(...)`, возвращая письмо в демо-режиме + поле
   `notice` («лимит превышен, использован демо-режим»).
4. Любая другая ошибка превращается в корректный JSON `{ error }` (400/500/503) — ответ
   **никогда не бывает пустым**.

Таким образом при исчерпании лимита пользователь всё равно получает результат, а не белый
экран или 500.

## Лицензия

Учебный/демо-проект (тестовое задание).
