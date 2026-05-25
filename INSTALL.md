# Установка на другом компьютере — Конференции.РФ

## 1. Что установить (программы и версии)

| Программа | Версия | Зачем |
|-----------|--------|--------|
| **Node.js** | **18.x, 20.x или 22.x LTS** (подойдёт и 24.x) | Запуск сервера и клиента |
| **npm** | Идёт с Node.js (нужен **9+**) | Установка пакетов |
| **PostgreSQL** | **14, 15 или 16** | База данных |
| **Git** | Любая актуальная (по желанию) | Клонирование репозитория |
| **Браузер** | Chrome / Edge / Firefox | Работа с сайтом |

Скачать:
- Node.js: https://nodejs.org/ (кнопка **LTS**)
- PostgreSQL: https://www.postgresql.org/download/windows/

При установке PostgreSQL запомните **пароль пользователя postgres**.

---

## 2. Проверка после установки

Откройте **PowerShell** или **cmd** и выполните:

```powershell
node -v
npm -v
```

Ожидается, например: `v20.x.x` и `10.x.x`.

Проверка PostgreSQL (если `psql` в PATH):

```powershell
psql --version
```

---

## 3. Перенос проекта на другой ПК

**Вариант А — через Git:**

```powershell
git clone <адрес-вашего-репозитория>
cd books_my-project
```

**Вариант Б — архив / флешка:**

Скопируйте всю папку проекта, **кроме** (можно не копировать — создадутся заново):

- `node_modules` (в корне, в `server`, в `client`)

---

## 4. База данных PostgreSQL

### 4.1. Запустите службу PostgreSQL

Windows: «Службы» → **postgresql** → состояние «Выполняется».

### 4.2. Создайте базу данных

**pgAdmin** или **SQL Shell (psql)**:

```sql
CREATE DATABASE admin;
```

Имя базы должно совпадать с `DB_NAME` в `.env` (по умолчанию `admin`).

---

## 5. Файл `.env` в корне проекта

Скопируйте `.env.example` в `.env` или создайте файл  
`корень_проекта\.env`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=admin
DB_USER=postgres
DB_PASSWORD=ВАШ_ПАРОЛЬ_POSTGRES
SESSION_SECRET=super_secret_exam_key

ADMIN_LOGIN=Admin26
ADMIN_PASSWORD=Demo20
```

**Обязательно** замените `DB_PASSWORD` на пароль, который задали при установке PostgreSQL.

---

## 6. Установка зависимостей (один раз)

В PowerShell перейдите в папку проекта:

```powershell
cd C:\путь\к\books_my-project
npm run install:all
```

Дождитесь окончания без ошибок (может занять 2–5 минут).

---

## 7. Первый запуск — создание таблиц и админа

```powershell
npm run init-db
```

В консоли должно быть:

```
База данных создана
Администратор создан
Логин: Admin26
Пароль: Demo20
```

---

## 8. Запуск приложения (каждый раз)

```powershell
cd C:\путь\к\books_my-project
npm run dev
```

Откройте в браузере: **http://localhost:3000**

| Роль | Логин | Пароль |
|------|--------|--------|
| Администратор | Admin26 | Demo20 |
| Пользователь | свой после регистрации | свой |

Остановка: **Ctrl+C** в том же терминале.

---

## 9. Частые ошибки и решения

| Ошибка | Решение |
|--------|---------|
| `password authentication failed` | Неверный `DB_PASSWORD` в `.env` |
| `database "admin" does not exist` | Выполните `CREATE DATABASE admin;` |
| `Порт 3000 занят` | Закройте старый терминал с `npm run dev`, снова **Ctrl+C**, затем `npm run dev` |
| `Cannot GET /` на 3000 | Подождите 5 сек после `npm run dev`, обновите страницу |
| `npm` не найден | Переустановите Node.js, перезагрузите ПК |
| Пустой сайт / не тот проект | Очистите кэш браузера или откройте в режиме инкогнито |

---

## 10. Порты (для антивируса / файрвола)

| Порт | Назначение |
|------|------------|
| **3000** | Сайт + API (открывать в браузере) |
| **5173** | Vite (внутренний, запускается автоматически) |
| **5432** | PostgreSQL |

---

## 11. Краткая шпаргалка (все команды по порядку)

```powershell
cd C:\путь\к\books_my-project
npm run install:all
npm run init-db
npm run dev
```

Браузер: **http://localhost:3000**

---

## 12. Слайдер — свои картинки

Положите 4 файла (jpg/png) в:

```
client\public\slider\
```

И укажите пути в `client\src\variants\variant2.js` → блок `slider.images`.
