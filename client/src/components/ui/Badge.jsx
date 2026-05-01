import { cn } from '../../utils/cn';

const badgeVariants = {
  default: 'bg-gray-100 text-gray-600 border-gray-200',
  success: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-100 text-amber-700 border-amber-200',
  danger: 'bg-red-100 text-red-700 border-red-200',
  info: 'bg-indigo-100 text-indigo-700 border-indigo-200',
};

const Badge = ({ children, variant = 'default', className }) => (
  <span
    className={cn(
      'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold capitalize',
      badgeVariants[variant],
      className,
    )}
  >
    {children}
  </span>
);

export default Badge;
