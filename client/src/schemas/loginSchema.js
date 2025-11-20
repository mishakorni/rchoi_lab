import { z } from 'zod';

export const loginSchema = z.object({
  username: z
    .string()
    .min(1, 'Имя пользователя или email обязательны')
    .min(3, 'Минимум 3 символа'),
  password: z
    .string()
    .min(1, 'Пароль обязателен')
    .min(8, 'Пароль должен содержать минимум 8 символов'),
});
