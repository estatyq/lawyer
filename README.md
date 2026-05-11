# Сайт адвоката — Юридичні послуги

Повноцінний сайт юридичних послуг з адмін-панеллю.

## Стек

- **Next.js 16** (App Router) — фронтенд + бекенд
- **PostgreSQL + Prisma** — база даних + ORM
- **TailwindCSS + shadcn/ui** — UI
- **NextAuth.js** — аутентифікація
- **TipTap** — WYSIWYG редактор
- **Telegram Bot API** — сповіщення про заявки

## Встановлення

```bash
# 1. Клонувати проєкт
cd lawyer-website

# 2. Встановити залежності
npm install

# 3. Скопіювати .env.example в .env та заповнити значення
cp .env.example .env

# 4. Згенерувати Prisma клієнт + міграція + seed
npm run setup
```

## Змінні оточення (.env)

```
DATABASE_URL=postgresql://user:password@localhost:5432/lawyer_db
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
TELEGRAM_BOT_TOKEN=your-bot-token
TELEGRAM_CHAT_ID=your-chat-id
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=changeme123
```

## Запуск

```bash
npm run dev
```

Сайт: http://localhost:3000
Адмін-панель: http://localhost:3000/admin

## Структура

- `/` — публічний сайт (головна, послуги, кейси, блог, ціни, контакти)
- `/admin` — адмін-панель (дашборд, CRUD послуг/кейсів/статей/сторінок, заявки, меню, налаштування, медіа)
- `/api` — API маршрути

## Деплой на сервер

```bash
# 1. Клонувати
git clone https://github.com/estatyq/lawyer.git
cd lawyer

# 2. Встановити залежності
npm install

# 3. Створити та заповнити .env
cp .env.example .env
nano .env   # заповнити DATABASE_URL, NEXTAUTH_SECRET, TELEGRAM_*, ADMIN_*

# 4. Налаштувати БД
npm run setup

# 5. Збірка
npm run build

# 6. Запуск (порт 3000)
npm start

# Або через PM2:
pm2 start npm --name lawyer -- start
```

### Nginx (проксі)

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    client_max_body_size 10M;
}
```

## Деплой на Netlify

1. Пушимо репозиторій на GitHub.
2. У Netlify → **Add new site → Import from Git** вибираємо цей репо.
3. Build налаштування підхопляться з `netlify.toml` автоматично:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Plugin: `@netlify/plugin-nextjs`
4. У **Site settings → Environment variables** додати:
   - `DATABASE_URL` — зовнішня Postgres (Neon / Supabase / Railway)
   - `NEXTAUTH_SECRET` — `openssl rand -base64 32`
   - `NEXTAUTH_URL` — фінальний URL сайту
   - `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD`
5. Один раз виконати локально проти продакшн-БД, щоб створити схему й адміна:
   ```bash
   DATABASE_URL="<prod-db-url>" npm run setup
   ```

### Відомі обмеження serverless на Netlify

- `/api/upload` пише у `public/uploads` — у serverless файлова система read-only.
  Треба перенести на **Netlify Blobs**, **S3** або **Cloudinary**.
- Rate-limit у `/api/leads` тримається в пам'яті — не переживе холодних стартів.
  Для надійного rate-limit — Upstash Redis / Netlify Blobs.

## Скрипти

| Команда | Опис |
|---------|------|
| `npm run dev` | Запуск dev-сервера |
| `npm run build` | Збірка для продакшн |
| `npm start` | Запуск продакшн-сервера |
| `npm run setup` | Повне налаштування БД + seed |
| `npm run prisma:generate` | Генерація Prisma клієнта |
| `npm run prisma:migrate` | Міграція БД |
| `npm run prisma:seed` | Запуск seed-скрипта |
