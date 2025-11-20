import express from 'express';
import { validateUsername, validateEmail, validatePassword } from '../utils/validators.js';

const router = express.Router();

// In-memory storage (для демонстрации)
const users = [];

// Имитация задержки сервера (для демонстрации лоадеров)
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Проверка доступности username
router.get('/check-username', async (req, res) => {
  await delay(500); // Имитация задержки

  const { username } = req.query;

  if (!username) {
    return res.status(400).json({
      message: 'Username parameter is required',
    });
  }

  const exists = users.some(user => user.username.toLowerCase() === username.toLowerCase());

  res.json({
    available: !exists,
  });
});

// Регистрация
router.post('/register', async (req, res) => {
  await delay(1000); // Имитация задержки обработки

  const { username, email, password, confirmPassword } = req.body;

  // Валидация username
  const usernameErrors = validateUsername(username);
  if (usernameErrors.length > 0) {
    return res.status(400).json({
      field: 'username',
      message: usernameErrors[0],
    });
  }

  // Проверка занятости username
  if (users.some(user => user.username.toLowerCase() === username.toLowerCase())) {
    return res.status(400).json({
      field: 'username',
      message: 'Это имя пользователя уже занято',
    });
  }

  // Валидация email
  const emailErrors = validateEmail(email);
  if (emailErrors.length > 0) {
    return res.status(400).json({
      field: 'email',
      message: emailErrors[0],
    });
  }

  // Проверка занятости email
  if (users.some(user => user.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({
      field: 'email',
      message: 'Этот email уже зарегистрирован',
    });
  }

  // Валидация password
  const passwordErrors = validatePassword(password);
  if (passwordErrors.length > 0) {
    return res.status(400).json({
      field: 'password',
      message: passwordErrors[0],
    });
  }

  // Проверка совпадения паролей
  if (password !== confirmPassword) {
    return res.status(400).json({
      field: 'confirmPassword',
      message: 'Пароли не совпадают',
    });
  }

  // Создание пользователя
  const newUser = {
    id: users.length + 1,
    username,
    email,
    password, // В реальном приложении нужно хешировать!
    createdAt: new Date(),
  };

  users.push(newUser);

  res.status(201).json({
    message: 'Регистрация успешна',
    user: {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
    },
  });
});

// Авторизация
router.post('/login', async (req, res) => {
  await delay(1000); // Имитация задержки

  const { username, password } = req.body;

  // Валидация пустых полей
  if (!username || username.trim().length === 0) {
    return res.status(400).json({
      field: 'username',
      message: 'Имя пользователя или email обязательны',
    });
  }

  if (!password || password.length === 0) {
    return res.status(400).json({
      field: 'password',
      message: 'Пароль обязателен',
    });
  }

  // Поиск пользователя (по username или email)
  const user = users.find(
    u =>
      u.username.toLowerCase() === username.toLowerCase() ||
      u.email.toLowerCase() === username.toLowerCase()
  );

  if (!user) {
    return res.status(404).json({
      field: 'username',
      message: 'Пользователь с таким именем или email не найден',
    });
  }

  // Проверка пароля
  if (user.password !== password) {
    return res.status(401).json({
      field: 'password',
      message: 'Неверный пароль',
    });
  }

  res.json({
    message: 'Вход выполнен успешно',
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
    },
  });
});

export default router;
