import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { UserPlus, Mail, User } from 'lucide-react';
import toast from 'react-hot-toast';

import { registerSchema } from '../../schemas/registerSchema';
import { authAPI } from '../../utils/api';
import Input from '../ui/Input';
import PasswordInput from '../ui/PasswordInput';
import Button from '../ui/Button';

const RegisterForm = ({ onSuccess, onSwitchToLogin }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [usernameChecking, setUsernameChecking] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    watch,
    setError,
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
  });

  const watchedFields = watch();

  // Проверка занятости username
  const checkUsername = async (username) => {
    if (username.length < 3) return;

    setUsernameChecking(true);
    try {
      const result = await authAPI.checkUsername(username);
      if (!result.available) {
        setError('username', {
          type: 'manual',
          message: 'Это имя пользователя уже занято',
        });
      }
    } catch (error) {
      // Игнорируем ошибки проверки
    } finally {
      setUsernameChecking(false);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      await authAPI.register(data);
      toast.success('Регистрация прошла успешно!', {
        duration: 3000,
        icon: '🎉',
      });
      onSuccess?.();
    } catch (error) {
      if (error.field) {
        setError(error.field, {
          type: 'manual',
          message: error.message,
        });
      } else {
        toast.error(error.message || 'Произошла ошибка при регистрации', {
          duration: 4000,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-md"
    >
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="inline-block p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4"
          >
            <UserPlus className="text-white" size={32} />
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Регистрация</h2>
          <p className="text-gray-600">Создайте новый аккаунт</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Input
              {...register('username')}
              label="Имя пользователя"
              placeholder="john_doe"
              icon={User}
              error={errors.username?.message}
              success={touchedFields.username && !errors.username}
              onBlur={(e) => checkUsername(e.target.value)}
              disabled={isLoading}
            />
            {usernameChecking && (
              <p className="text-xs text-gray-500 mt-1">Проверка доступности...</p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Input
              {...register('email')}
              label="Email"
              type="email"
              placeholder="john@example.com"
              icon={Mail}
              error={errors.email?.message}
              success={touchedFields.email && !errors.email}
              disabled={isLoading}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <PasswordInput
              {...register('password')}
              label="Пароль"
              placeholder="••••••••"
              error={errors.password?.message}
              success={touchedFields.password && !errors.password}
              showStrength
              value={watchedFields.password || ''}
              disabled={isLoading}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <PasswordInput
              {...register('confirmPassword')}
              label="Подтвердите пароль"
              placeholder="••••••••"
              error={errors.confirmPassword?.message}
              success={touchedFields.confirmPassword && !errors.confirmPassword}
              value={watchedFields.confirmPassword || ''}
              disabled={isLoading}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              type="submit"
              loading={isLoading}
              disabled={isLoading}
              className="w-full"
              icon={UserPlus}
            >
              Зарегистрироваться
            </Button>
          </motion.div>
        </form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-center"
        >
          <p className="text-gray-600">
            Уже есть аккаунт?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-blue-600 font-medium hover:underline transition-all"
            >
              Войти
            </button>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default RegisterForm;
