import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const Button = ({
  children,
  loading = false,
  disabled = false,
  variant = 'primary',
  type = 'button',
  className = '',
  icon: Icon,
  ...props
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
  };

  return (
    <motion.button
      type={type}
      disabled={disabled || loading}
      className={`
        relative px-6 py-3 rounded-lg font-medium
        ${variants[variant]}
        disabled:opacity-50 disabled:cursor-not-allowed
        transform transition-all duration-300
        hover:scale-[1.02] active:scale-[0.98]
        shadow-lg hover:shadow-xl
        flex items-center justify-center gap-2
        btn-ripple
        ${className}
      `}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="animate-spin" size={20} />
          <span>Загрузка...</span>
        </>
      ) : (
        <>
          {Icon && <Icon size={20} />}
          {children}
        </>
      )}
    </motion.button>
  );
};

export default Button;
