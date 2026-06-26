# Essential Prompts — Mail GenAIrator

Журнал ключевых промптов, использованных при разработке. Ведётся по ходу работы и
ляжет в основу раздела **AI Development Report** (требуется 10–20 важнейших промптов).

Формат записи: промпт (как дал пользователь) → что в результате сделано.

---

## 1. Постановка задачи

> *(передан файл тестового задания)* Разработать за 48 часов MVP **AI Email Generator**:
> landing, авторизация, dashboard (тема/тон/длина/Generate/результат), AI-генерация с
> возможностью mock-режима, Pricing+Upgrade, профиль, обработка ошибок, адаптив, деплой.

→ Зафиксированы требования; согласован подход через брейншторм.

## 2. Выбор стека и контекст проекта

> Делаем MVP **Mail GenAIrator** — веб-сервис генерации email с AI. Стек: Next.js (App
> Router) + TypeScript + Tailwind + shadcn/ui; auth и БД — Supabase; деплой — Vercel; AI —
> Google Gemini, модель `gemini-3.1-flash-lite`. Принципы: строгий TypeScript, разделение
> компонентов, никаких белых экранов, полная адаптивность. Создай `CLAUDE.md` с описанием
> и планируемой структурой папок для контекста между сессиями.

→ Создан `CLAUDE.md` (стек, принципы, структура, чеклист) + запись в долговременной памяти.

## 3. Инициализация проекта

> Инициализируй проект Next.js с App Router, TypeScript, Tailwind и ESLint. Настрой
> shadcn/ui. Создай аккуратную структуру папок: `app/`, `components/` (ui отдельно),
> `lib/`, `types/`. Добавь `.env.example` со всеми нужными переменными (Supabase URL/anon
> key, Gemini API key). Покажи финальную структуру.

→ Поднят каркас Next.js + TS (strict) + Tailwind v4 + ESLint; настроен shadcn/ui (button,
card, input, label, textarea, select, sonner); создана структура папок; добавлен
`.env.example` с `AI_PROVIDER`-переключателем; `npm run lint` чистый.

## 4. Ведение журнала промптов

> Сохраняй важные/основные промпты в файлик и назови essential prompts.

→ Создан этот файл; обновляется по мере поступления значимых промптов.

---

## 5. Инфраструктура авторизации Supabase

> Подключи Supabase. Создай отдельные клиенты для server и browser компонентов и
> middleware для обновления сессии на каждом запросе. Объясни, какие переменные
> окружения нужны и где их взять. Пока без UI — только инфраструктура авторизации.

→ Установлены `@supabase/ssr` + `@supabase/supabase-js`. Созданы: `lib/supabase/client.ts`
(браузерный клиент), `server.ts` (серверный, через `next/headers`), `middleware.ts`
(updateSession) и корневой `src/middleware.ts` с matcher'ом. Креды читаются лениво через
`credentials.ts`. Типы и линт чистые.

## 6. UI и логика авторизации

> Реализуй регистрацию, вход и выход через Supabase Auth. Формы вынеси в отдельные
> компоненты. Логику входа/регистрации сделай через server actions, а не на клиенте —
> чтобы редиректы корректно работали на проде Vercel. Добавь защиту приватных роутов:
> неавторизованного пользователя с /dashboard редиректит на /login.

→ Созданы server actions `login/register/signout` (`lib/auth/actions.ts`), компоненты форм
`login-form`/`register-form` (useActionState), `logout-button` (useFormStatus), страницы
`(auth)/login` + `(auth)/register` с общим layout, защищённый `/dashboard`. Защита роутов
— в middleware (`isProtectedPath`/`isGuestOnlyPath`), zod-валидация. Build/tsc/lint чистые.

## 7. Landing page

> Сделай landing page на главной: hero-блок с заголовком и CTA, секция «как работает /
> преимущества», блок FAQ (аккордеон из shadcn), финальный CTA, футер. Полностью
> адаптивно. Используй компоненты shadcn/ui, чистую типографику, без визуального шума.
> Кнопки CTA ведут на /signup.

→ Созданы компоненты `landing/`: `site-header`, `hero`, `how-it-works`, `faq`
(аккордеон), `final-cta`, `site-footer`; собраны в `app/page.tsx`. Редирект `/signup →
/register` в `next.config.ts`. Метаданные сайта обновлены, `lang="ru"`. Адаптивно,
build/lint чистые, smoke-тест dev: главная 200, `/signup`→307→`/register`, `/login` 200.
Примечание: shadcn в этом проекте на **Base UI** (не Radix) — Button через `render`-проп
(не `asChild`), Accordion через `multiple` (не `type/collapsible`).

## 8. Перенос UI в Figma

> Пройдись по всем составляющим UI, используй скил для фигмы и делай тут [ссылка на
> Figma-файл].

→ Через Figma MCP (скилы `figma-use` + `figma-generate-design`) захвачены реальные
страницы приложения в Figma (code → design) инструментом `generate_figma_design`:
Landing (`7:2`), Login (`8:2`), Register (`9:2`) — на странице «Mail GenAIrator —
Screens». Временно внедрял `capture.js` в layout, после захвата удалил. Dashboard не
захвачен — требует авторизации + env, его реальный UI (генератор) ещё не построен.

## 9. AI-слой и route генерации

> Сделай route handler POST /api/generate, который вызывает generateEmail. Провалидируй
> вход. Обработай ошибки явно: при 429 от Gemini (превышен дневной лимит) — вернуть
> понятное сообщение и сделать fallback на mockProvider, чтобы сервис не падал. Любая
> другая ошибка — корректный JSON с сообщением, никогда не пустой ответ.

→ Построен AI-слой `lib/ai/` за абстракцией: `types`, `errors` (RateLimitError /
AIProviderError), `prompt`, `mock`, `gemini` (REST, ловит 429 по HTTP-статусу), фасад
`generateEmail` (выбор провайдера по `AI_PROVIDER`). Route `app/api/generate/route.ts`:
zod-валидация, 200 {email,provider,notice?}, 400 (битый JSON/валидация), 429→fallback на
mock с notice, 500/503 на прочие ошибки — всегда JSON. Рантайм-тесты пройдены: success
(mock) 200, валидация 400, битый JSON 400, gemini-без-ключа 500 JSON. Build/lint/tsc чисто.

## 10. UI генератора в дашборде

> Свёрстай личный кабинет /dashboard: поле ввода темы письма, селект тона
> (formal/friendly/persuasive/...), селект длины (short/medium/long), кнопка Generate,
> область результата с кнопкой «копировать». Состояния загрузки и ошибки показывай явно.
> Подключи к /api/generate. Всё адаптивно.

→ Создан `components/dashboard/email-generator.tsx` (client): textarea темы, два Select
(тон/длина, Base UI — `items` + `onValueChange`), кнопка Generate со спиннером, область
результата со скелетоном при загрузке, явный блок ошибки, кнопка «Копировать» (clipboard
+ состояние «Скопировано»), баннер notice при fallback на mock. Адаптивно (1 кол. →
2 кол. на lg). Подключён к `POST /api/generate`. Встроен в `app/dashboard/page.tsx`.
Build/tsc/lint чисто. Полный E2E на /dashboard требует входа (Supabase env).

## 11. Обработка ошибок (никаких белых экранов)

> Добавь error.tsx и not-found.tsx в App Router, глобальный error boundary и аккуратные
> toast-уведомления (shadcn) для ошибок запросов. Пройдись по проекту и убедись, что ни
> один сбой не приводит к белому экрану — везде есть fallback-UI.

→ Созданы `app/error.tsx` (boundary всех страниц), `app/global-error.tsx` (ошибки самого
root layout, инлайн-стили, свои html/body), `app/not-found.tsx` (кастомный 404). Установлен
`next-themes` (нужен shadcn-sonner), `<Toaster>` подключён в layout; в email-generator —
`toast` на ошибках запроса/копирования/fallback. Аудит: middleware устойчив к пустому env,
`/api/generate` всегда JSON, server actions возвращают inline-ошибки. Проверено вживую: 404
→ HTTP 404 + кастомная страница; принудительная ошибка на `/` → HTTP 500 + дерево error.tsx
(не белый экран). Build/tsc/lint чисто.

## 12. Pricing + Upgrade flow (без Stripe)

> Сделай страницу /pricing: 2–3 тарифа (Free / Pro), кнопка Upgrade. Stripe не
> интегрируем — по клику показывай красивый модал/flow «оформление Pro» с имитацией
> успешного апгрейда и обновлением статуса в профиле. Адаптивно.

→ Слой биллинга `lib/billing/`: `plans` (Free/Pro), `plan` (getUserPlan из user_metadata),
`actions` (upgradeToPro/downgradeToFree → `supabase.auth.updateUser({data:{plan}})`).
Компоненты `pricing/`: `pricing-plans` (карточки + бейджи) и `upgrade-dialog` (Base UI
Dialog, шаги confirm→processing→success/error, имитация оплаты). Страница `/pricing`
(public), минимальный `/profile` (email + бейдж тарифа), бейдж плана и навигация в шапке
дашборда; ссылка «Тарифы» в хедере/футере лендинга. Проверено: /pricing 200 со всеми
тарифами, /profile→307 без входа, апгрейд персистится в Supabase (plan=pro, read-back).
Build/tsc/lint чисто.

## 13. Минималистичный профиль

> Страница /profile: email пользователя, текущий план (Free/Pro), кнопка выхода.
> Минималистично, но аккуратно.

→ `/profile` переписан в одну аккуратную центрированную карточку: email, бейдж тарифа
(Free/Pro из user_metadata), кнопка «Выйти» на всю ширину + ненавязчивые ссылки «В кабинет
/ Тарифы». `LogoutButton` доработан — принимает `className`. Build/tsc/lint чисто,
`/profile` без входа → 307 на /login.

## 14. Адаптивный аудит (375 / 768 / 1280)

> Пройди по всем страницам и проверь вёрстку на breakpoints 375px, 768px, 1280px. Найди и
> почини всё, что ломается: переполнения, нечитаемые отступы, кнопки в край. Покажи список
> того, что исправил.

→ Код-аудит всех страниц/компонентов против трёх ширин (фиксированных ширин в app-коде
нет — вёрстка mobile-first). Исправлено: (1) хедер лендинга — «Тарифы» скрыт <sm, чтобы
3 кнопки+лого не вставали в край на 375; (2) `overflow-x-hidden` на body — страховка от
горизонтального скролла; (3) `break-words` в области результата генератора — длинные строки
не вызывают скролл. Build/lint чисто. Пиксельных скриншотов по breakpoints не делал —
браузерного инструмента под произвольную ширину нет.

## 15. README

> Напиши README.md: краткое описание проекта, стек, инструкция запуска (env, install, dev,
> build), структура проекта, и раздел «принятые решения» — почему Supabase, почему
> провайдер-абстракция для AI, как устроен fallback на mock.

→ `README.md` переписан: описание, таблица стека, env (publishable key + AI_PROVIDER),
команды (install/dev/build/start/lint), дерево структуры, раздел «Принятые решения»
(Supabase + SSR-сессии/RLS, провайдер-абстракция EmailProvider, fallback 429→mock через
RateLimitError).

## 16. Unit-тесты + CI

> Добавь несколько unit-тестов на слой генерации (mockProvider, выбор провайдера,
> обработка ошибки) через Vitest. Настрой GitHub Actions: на каждый push — lint, typecheck,
> test, build.

→ Установлен Vitest, конфиг `vitest.config.ts` (alias `@`, node-env), скрипты `test` и
`typecheck`. Тесты `lib/ai/*.test.ts` (10 шт.): mockProvider (непустой ответ, тема, длина),
getProvider (mock/gemini по AI_PROVIDER), generateEmail(mock), geminiProvider (нет ключа →
AIProviderError, 429 → RateLimitError, 5xx → AIProviderError, успех → текст) через
`vi.stubEnv`/`vi.stubGlobal(fetch)`. Workflow `.github/workflows/ci.yml`: на push/PR →
install → lint → typecheck → test → build. Локально весь пайплайн зелёный (10/10 тестов).

## 17. Auth-aware навигация + аудит редиректов

> Просмотри ещё раз все редиректы, чтобы корректно отображались при авторизации — на
> вкладке тарифов при входе видно «Войти» вместо «Профиль».

→ Баг: `SiteHeader`/`SiteFooter`/`Hero`/`FinalCta` всегда показывали гостевые CTA. Добавлен
проп `isAuthed`: страницы `/` (стала async, читает user) и `/pricing` прокидывают `!!user`.
Авторизованному — Профиль/Кабинет/«Открыть кабинет», гостю — Войти/Начать. Проверено
реальной cookie-сессией (`@supabase/ssr`): /pricing+/ authed → Профиль/Кабинет (Войти=0),
guest → Войти/Начать (Профиль=0); /login,/register authed → 307 /dashboard; /dashboard,
/profile guest → 307 /login. Build/tsc/lint/test чисто.

## 18. Деплой на Vercel (+ auth-guard)

> Хочу это деплоить и получить публичный URL. [+ выбрал Gemini на проде]

→ Перед публичным деплоем добавлен guard авторизации на `POST /api/generate` (401 без
сессии — защита ключа Gemini). Закоммичены все изменения. Через Vercel CLI (`npx vercel`):
залогинился (diffary), создан проект `mail-genairator`, прописаны 5 env-переменных в
production (Supabase URL/key, AI_PROVIDER=gemini, GEMINI_API_KEY, GEMINI_MODEL), деплой
`vercel --prod`. Живой URL: **https://mail-genairator.vercel.app**. Smoke-тест прода:
/, /pricing, /login → 200; /dashboard гость → 307 /login; /api/generate без auth → 401.

## 19. Полный редизайн (bold/vibrant)

> Можем полностью редизайнуть сайт? [Bold/vibrant, весь сайт, сначала Figma] → Figma
> уперлась в лимит Starter → делаем в коде. Далее: «доделай весь UI в стиле».

→ Направление одобрено по Figma-герою (Space Grotesk заменён на Manrope — кириллица).
Тема в `globals.css`: violet primary (oklch), крупные скругления (radius 0.9rem),
бренд-утилиты (`bg-brand-gradient`, `text-brand-gradient`, `shadow-brand`, `bg-brand-soft`),
заголовки h1–h3 → Manrope, текст → Inter (cyrillic). Раскатано на: лендинг (герой с
градиентным заголовком, финальный CTA-блок, градиентные иконки шагов), общий градиентный
`<Logo>`, auth (brand-soft фон + градиентные кнопки), pricing (Pro: обводка+тень+градиент-
бейдж/кнопка), кабинет (Generate + Pro-бейдж), профиль, фирменные 404 и error. Деплой на
Vercel. Фикс: textarea темы — убран `field-sizing-content` (прыгала ширина) + стабильная
min-height.

<!-- Новые записи добавлять ниже -->
