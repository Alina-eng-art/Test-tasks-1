# MailCraft AI

AI-генератор профессиональных email-писем. Пользователь описывает тему письма, выбирает тон и длину — сервис генерирует готовый текст с темой и телом письма.

**Демо:** https://test-tasks-1.vercel.app

---

## Технологии

| Категория       | Решение                                      |
|-----------------|-----------------------------------------------|
| Фреймворк       | Next.js 14 (App Router, Server Components)    |
| Язык            | TypeScript                                    |
| Стилизация      | Tailwind CSS                                  |
| Авторизация     | Supabase Auth (`@supabase/ssr`)               |
| База данных     | Supabase (Postgres)                           |
| AI-генерация    | Anthropic Claude API / mock-режим             |
| Иконки          | lucide-react                                  |
| Уведомления     | react-hot-toast                               |
| Деплой          | Vercel                                        |

---

## Как запустить локально

### 1. Клонировать репозиторий и установить зависимости

```bash
git clone https://github.com/Alina-eng-art/Test-tasks-1.git
cd Test-tasks-1
npm install
```

### 2. Настроить переменные окружения

Скопировать `.env.local.example` в `.env.local`:

```bash
cp .env.local.example .env.local
```

Заполнить значениями:

```env
# Supabase — Settings → API в дашборде проекта
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_publishable_key

# Anthropic — опционально, без него работает mock-режим
ANTHROPIC_API_KEY=your_anthropic_api_key

# Режим генерации: "mock" или "anthropic"
AI_MODE=mock
```

> В Supabase нужен именно **Project URL** (`https://xxxxx.supabase.co`), не адрес Data API (`/rest/v1/`) — клиентская библиотека сама достраивает нужные пути (`/auth/v1/...`, `/rest/v1/...`).

### 3. Запустить дев-сервер

```bash
npm run dev
```

Открыть [http://localhost:3000](http://localhost:3000).

### 4. Проверить продакшен-сборку локально (опционально)

```bash
npm run build
npm start
```

Это полезно перед деплоем — dev-режим Next.js не всегда отлавливает ошибки типов TypeScript, которые блокируют продакшен-сборку.

---

## Структура проекта

```
app/
├── (private)/              # Защищённые маршруты (требуют авторизации)
│   ├── layout.tsx          # Проверяет сессию, рендерит Sidebar
│   ├── dashboard/page.tsx  # Главная страница генератора
│   └── profile/page.tsx    # Профиль пользователя
├── (public)/               # Публичные маршруты
│   ├── layout.tsx
│   ├── landing/page.tsx    # Лендинг (Hero, Features, FAQ, CTA)
│   ├── pricing/page.tsx    # Тарифы
│   └── auth/
│       ├── login/page.tsx
│       └── register/page.tsx
├── api/
│   └── generate/route.ts   # API-роут генерации письма
├── global-error.tsx        # Перехват критических ошибок рендера
├── not-found.tsx            # Кастомная страница 404
└── layout.tsx               # Корневой layout

components/
├── dashboard/
│   ├── EmailGenerator.tsx   # Форма + результат генерации
│   └── ProfileClient.tsx    # Форма редактирования профиля
├── shared/
│   ├── Sidebar.tsx          # Навигация в private-зоне
│   ├── Navbar.tsx           # Навигация на лендинге
│   └── Footer.tsx
└── landing/                 # Секции лендинга (Hero, Features, FAQ...)

lib/
├── ai/
│   └── generator.ts         # Слой генерации: mock / Anthropic
├── supabase/
│   ├── client.ts             # Supabase-клиент для браузера
│   └── server.ts             # Supabase-клиент для Server Components/Route Handlers
└── utils.ts

types/
└── index.ts                  # Общие типы (EmailTone, EmailLength, ...)

middleware.ts                 # Проверка сессии на защищённых маршрутах
```

(Папки `(private)` и `(public)` — Next.js *route groups*: не влияют на URL, нужны только для разделения layout-ов между защищённой и публичной частью сайта.)

---

## Архитектурные решения

### Авторизация — Supabase + `@supabase/ssr`

Используются три отдельных клиента Supabase под разные контексты выполнения:
- `lib/supabase/client.ts` — для клиентских компонентов (`"use client"`)
- `lib/supabase/server.ts` — для Server Components и Route Handlers (читает/пишет cookies через `next/headers`)
- клиент внутри `middleware.ts` — читает/пишет cookies через `NextRequest`/`NextResponse`

Это стандартный паттерн `@supabase/ssr` для Next.js App Router: один способ работы с cookies не подходит сразу для всех трёх сред выполнения.

### Middleware — узкий `matcher`

`middleware.ts` проверяет сессию **только** на маршрутах `/dashboard/*`, `/profile/*` и `/auth/*`:

```ts
export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/auth/:path*"],
};
```

Изначально matcher был широким (все маршруты, кроме статики), что заставляло **каждый** переход по сайту — включая лендинг и прайсинг, где авторизация не нужна — делать сетевой запрос к Supabase для валидации токена. Сужение matcher убрало эту задержку на публичных страницах.

### AI-генерация — слой абстракции с mock-режимом

`lib/ai/generator.ts` скрывает источник генерации за единым интерфейсом. Переменная `AI_MODE` переключает между:
- `mock` — заранее сформированный шаблон с подстановкой темы/тона (бесплатно, для разработки и демонстрации)
- `anthropic` — реальный вызов Claude API через `@anthropic-ai/sdk`

UI-компонент (`EmailGenerator.tsx`) и API-роут (`app/api/generate/route.ts`) не знают, какой режим активен — переключение происходит одной переменной окружения, без изменения кода.

### Обработка ошибок

- `app/global-error.tsx` и `app/not-found.tsx` — чтобы критическая ошибка рендера или заход на несуществующий URL не показывали белый экран
- Серверные ошибки API возвращаются как JSON с понятным сообщением и нужным HTTP-статусом, а не падают необработанным исключением
- На клиенте — `react-hot-toast` для уведомлений об ошибках/успехе и инлайн-блоки с текстом ошибки прямо в форме

### Деплой — Vercel

Next.js-приложение с серверными компонентами, middleware и API-роутами требует платформу, которая умеет выполнять серверный код (в отличие от GitHub Pages, который хостит только статику). Vercel выбран как платформа, разработанная авторами Next.js, с нативной поддержкой App Router «из коробки» и простым деплоем через подключение GitHub-репозитория.

---

## Известные ограничения

- AI-генерация работает в mock-режиме (см. `AI_MODE=mock`) — для подключения реального Claude нужен платный API-ключ Anthropic и `AI_MODE=anthropic`
- Интеграция Stripe для оплаты Pro-тарифа не реализована — кнопка Upgrade ведёт на страницу тарифов без реального платёжного потока
