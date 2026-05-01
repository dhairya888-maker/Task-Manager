import { cn } from '../../utils/cn';
import Loader from './Loader';

const variants = {
  primary:
    'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-900/30 hover:shadow-indigo-700/40 hover:scale-[1.01]',
  secondary:
    'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
  ghost: 'text-slate-200 hover:bg-white/10',
  danger: 'bg-red-500/90 text-white hover:bg-red-500',
};

const sizes = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-5 text-sm',
};

const Button = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  ...props
}) => (
  <button
    className={cn(
      'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/70 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-60',
      variants[variant],
      sizes[size],
      className,
    )}
    disabled={disabled || loading}
    {...props}
  >
    {loading && <Loader size="sm" />}
    {children}
  </button>
);

export default Button;
