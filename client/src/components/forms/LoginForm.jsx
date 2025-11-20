import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { LogIn, User } from 'lucide-react';
import toast from 'react-hot-toast';

import { loginSchema } from '../../schemas/loginSchema';
import { authAPI } from '../../utils/api';
import Input from '../ui/Input';
import PasswordInput from '../ui/PasswordInput';
import Button from '../ui/Button';

const LoginForm = ({ onSuccess, onSwitchToRegister }) => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    watch,
    setError,
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  });

  const watchedFields = watch();

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const result = await authAPI.login(data);
      toast.success(`Добро пожаловать, ${result.user.username}!`, {
        duration: 3000,
        icon: '👋',
      });
      onSuccess?.(result.user);
    } catch (error) {
      if (error.field) {
        setError(error.field, {
          type: 'manual',
          message: error.message,
        });
      } else {
        toast.error(error.message || 'Произошла ошибка при входе', {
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
            <LogIn className="text-white" size={32} />
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Вход</h2>
          <p className="text-gray-600">Войдите в свой аккаунт</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Input
              {...register('username')}
              label="Имя пользователя или Email"
              placeholder="john_doe или john@example.com"
              icon={User}
              error={errors.username?.message}
              success={touchedFields.username && !errors.username}
              disabled={isLoading}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <PasswordInput
              {...register('password')}
              label="Пароль"
              placeholder="••••••••"
              error={errors.password?.message}
              success={touchedFields.password && !errors.password}
              value={watchedFields.password || ''}
              disabled={isLoading}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              type="submit"
              loading={isLoading}
              disabled={isLoading}
              className="w-full"
              icon={LogIn}
            >
              Войти
            </Button>
          </motion.div>
        </form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center"
        >
          <p className="text-gray-600">
            Нет аккаунта?{' '}
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="text-blue-600 font-medium hover:underline transition-all"
            >
              Зарегистрироваться
            </button>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LoginForm;
