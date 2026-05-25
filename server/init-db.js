const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

if (!process.env.JWT_SECRET && process.env.SESSION_SECRET) {
  process.env.JWT_SECRET = process.env.SESSION_SECRET;
}

const sequelize = require('./config/database');
const { User } = require('./models');
const bcrypt = require('bcryptjs');

async function initDb() {
  try {
    await sequelize.sync({ force: true });
    console.log('База данных создана');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD || 'Demo20',
      salt
    );

    await User.create({
      login: process.env.ADMIN_LOGIN || 'Admin26',
      password: hashedPassword,
      fullName: 'Администратор',
      phone: '+7(999)-999-99-99',
      email: 'admin@example.com',
      role: 'admin'
    });

    console.log('Администратор создан');
    console.log(`Логин: ${process.env.ADMIN_LOGIN || 'Admin26'}`);
    console.log(`Пароль: ${process.env.ADMIN_PASSWORD || 'Demo20'}`);

    process.exit(0);
  } catch (error) {
    console.error('Ошибка инициализации БД:', error.message);
    process.exit(1);
  }
}

initDb();
