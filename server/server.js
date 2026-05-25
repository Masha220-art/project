const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

if (!process.env.JWT_SECRET && process.env.SESSION_SECRET) {
  process.env.JWT_SECRET = process.env.SESSION_SECRET;
}

const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;
const CLIENT_DEV_URL = process.env.CLIENT_DEV_URL || 'http://127.0.0.1:5173';
const isProduction = process.env.NODE_ENV === 'production';

let httpServer = null;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/applications', require('./routes/applications'));
app.use('/api/admin', require('./routes/admin'));

if (isProduction) {
  const clientDist = path.join(__dirname, '../client/dist');
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
} else {
  const { createProxyMiddleware } = require('http-proxy-middleware');
  const viteProxy = createProxyMiddleware({
    target: CLIENT_DEV_URL,
    changeOrigin: true,
    ws: true
  });

  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    return viteProxy(req, res, next);
  });
}

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Что-то пошло не так!' });
});

function shutdown(done) {
  if (!httpServer) return done();
  httpServer.close(() => {
    sequelize.close().finally(done);
  });
}

// Корректное завершение — порт освобождается перед перезапуском nodemon
function setupGracefulShutdown() {
  const onStop = () => {
    shutdown(() => process.exit(0));
  };

  process.once('SIGTERM', onStop);
  process.once('SIGINT', onStop);

  process.once('SIGUSR2', () => {
    shutdown(() => process.kill(process.pid, 'SIGUSR2'));
  });
}

async function start() {
  try {
    await sequelize.authenticate();
    console.log('База данных подключена');

    await sequelize.sync({ alter: true });
    console.log('Модели синхронизированы');

    const { User } = require('./models');
    const adminExists = await User.findOne({ where: { role: 'admin' } });

    if (!adminExists) {
      await User.create({
        login: process.env.ADMIN_LOGIN || 'Admin26',
        password: process.env.ADMIN_PASSWORD || 'Demo20',
        fullName: 'Администратор',
        phone: '+7(999)-999-99-99',
        email: 'admin@example.com',
        role: 'admin'
      });

      console.log('Администратор создан');
      console.log(`   Логин: ${process.env.ADMIN_LOGIN || 'Admin26'}`);
      console.log(`   Пароль: ${process.env.ADMIN_PASSWORD || 'Demo20'}`);
    }

    setupGracefulShutdown();

    httpServer = app.listen(PORT, () => {
      console.log('');
      console.log(`Откройте в браузере: http://localhost:${PORT}`);
      if (!isProduction) {
        console.log(`   (Vite: ${CLIENT_DEV_URL})`);
      }
      console.log('');
    });

    httpServer.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`Порт ${PORT} занят — закройте старый терминал с npm run dev (Ctrl+C) и запустите снова`);
      } else {
        console.error('Ошибка сервера:', err);
      }
      process.exit(1);
    });
  } catch (error) {
    console.error('Ошибка при запуске:', error.message);
    console.error(' Проверьте PostgreSQL и файл .env в корне проекта');
    process.exit(1);
  }
}

start();
