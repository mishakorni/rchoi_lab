export const validateUsername = (username) => {
  const errors = [];

  if (!username || username.trim().length === 0) {
    errors.push('Имя пользователя обязательно');
  } else if (username.length < 3) {
    errors.push('Имя пользователя должно содержать минимум 3 символа');
  } else if (username.length > 20) {
    errors.push('Имя пользователя должно содержать максимум 20 символов');
  } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    errors.push('Имя пользователя может содержать только буквы, цифры и подчеркивание');
  }

  return errors;
};

export const validateEmail = (email) => {
  const errors = [];
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || email.trim().length === 0) {
    errors.push('Email обязателен');
  } else if (!emailRegex.test(email)) {
    errors.push('Введите корректный email адрес');
  }

  return errors;
};

export const validatePassword = (password) => {
  const errors = [];

  if (!password || password.length === 0) {
    errors.push('Пароль обязателен');
  } else if (password.length < 8) {
    errors.push('Пароль должен содержать минимум 8 символов');
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
    errors.push('Пароль должен содержать заглавную букву, строчную букву и цифру');
  }

  return errors;
};
