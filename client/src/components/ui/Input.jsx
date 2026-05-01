import { cn } from '../../utils/cn';

const Input = ({ label, icon: Icon, error, className, theme = 'light', ...props }) => {
  const isGlass = theme === 'glass';

  return (
    <label className="block w-full space-y-2">
      {label && <span className={cn('text-sm font-semibold', isGlass ? 'text-slate-200' : 'text-slate-700')}>{label}</span>}
      <div className="relative">
        {Icon && (
          <span className={cn('pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400')}>
            <Icon size={16} />
          </span>
        )}
        <input
          className={cn(
            'w-full rounded-2xl px-4 py-3 text-sm outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-500/15',
            isGlass
              ? 'border border-white/12 bg-white/10 text-white placeholder:text-slate-500 focus:bg-white/15'
              : 'border border-slate-200 bg-white text-slate-950 placeholder:text-slate-400 focus:bg-white',
            Icon && 'pl-10',
            error && 'border-red-400/80 focus:border-red-400/80 focus:ring-red-500/40',
            className,
          )}
          {...props}
        />
      </div>
      {error && <span className={cn('text-xs font-medium', isGlass ? 'text-red-300' : 'text-red-600')}>{error}</span>}
    </label>
  );
};

export default Input;
