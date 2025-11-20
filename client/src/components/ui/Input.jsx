import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const Input = forwardRef(({
  label,
  error,
  success,
  icon: Icon,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon size={20} />
          </div>
        )}
        <motion.input
          ref={ref}
          className={`
            w-full px-4 py-3
            ${Icon ? 'pl-10' : ''}
            ${error ? 'pr-10' : success ? 'pr-10' : ''}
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
          {...props}
        />
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500"
          >
            <AlertCircle size={20} />
          </motion.div>
        )}
        {success && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
          >
            <CheckCircle2 size={20} />
          </motion.div>
        )}
      </div>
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

Input.displayName = 'Input';

export default Input;
