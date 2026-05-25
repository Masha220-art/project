# Конференции.РФ

## Запуск (как в других проектах)

### 1. Файл `.env` в корне проекта

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=admin
DB_USER=postgres
DB_PASSWORD=postgres
SESSION_SECRET=super_secret_exam_key

ADMIN_LOGIN=Admin26
ADMIN_PASSWORD=Demo20
```

Укажите свой пароль PostgreSQL в `DB_PASSWORD`. Создайте базу с именем из `DB_NAME` (например `admin`).

### 2. Установка

```powershell
npm run install:all
npm install dotenv
```

### 3. Первый запуск — таблицы и админ

```powershell
npm run init-db
```

### 4. Запуск приложения

```powershell
npm run dev
```

- **Сайт и API:** **http://localhost:3000** (откройте этот адрес в браузере)

Админ: `Admin26` / `Demo20`

---

Запускайте `npm run dev` **только в одном терминале**. После остановки — **Ctrl+C** (один раз, дождитесь завершения). Если порт занят — значит остался старый процесс: закройте лишние терминалы или вкладки с `npm run dev`.
