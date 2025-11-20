import { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, AlertCircle, CheckCircle2 } from 'lucide-react';

const PasswordInput = forwardRef(({
  label,
  error,
  success,
  showStrength = false,
  value = '',
  className = '',
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  const calculateStrength = (password) => {
    if (!password) return { strength: 0, label: '', color: '' };

    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;

    const levels = [
      { strength: 0, label: '', color: '' },
      { strength: 1, label: 'Очень слабый', color: 'bg-red-500' },
      { strength: 2, label: 'Слабый', color: 'bg-orange-500' },
      { strength: 3, label: 'Средний', color: 'bg-yellow-500' },
      { strength: 4, label: 'Хороший', color: 'bg-lime-500' },
      { strength: 5, label: 'Отличный', color: 'bg-green-500' },
    ];

    return levels[strength];
  };

  const passwordStrength = showStrength ? calculateStrength(value) : null;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <Lock size={20} />
        </div>
        <motion.input
          ref={ref}
          type={showPassword ? 'text' : 'password'}
          className={`
            w-full px-4 py-3 pl-10 pr-20
            border-2 rounded-lg
            ${error
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
              : success
              ? 'border-green-500 focus:border-green-500 focus:ring-green-200'
              : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'
            }
            focus:outline-none focus:ring-4
            transition-all duration-300
            bg-white placeholder-gray-400
            disabled:bg-gray-100 disabled:cursor-not-allowed
            ${className}
          `}
          animate={{
            x: error ? [0, -8, 8, -8, 8, 0] : 0,
          }}
          transition={{ duration: 0.5 }}
          value={value}
          {...props}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-red-500"
            >
              <AlertCircle size={20} />
            </motion.div>
          )}
          {success && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-green-500"
            >
              <CheckCircle2 size={20} />
            </motion.div>
          )}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      {showStrength && value && passwordStrength.strength > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2"
        >
          <div className="flex gap-1 mb-1">
            {[1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                  level <= passwordStrength.strength
                    ? passwordStrength.color
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-gray-600">
            Надежность: <span className="font-medium">{passwordStrength.label}</span>
          </p>
        </motion.div>
      )}

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-red-600 flex items-center gap-1"
        >
          <AlertCircle size={14} />
          {error}
        </motion.p>
      )}
    </div>
  );
});

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput;
