import { cn } from '../../utils/cn';

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
};

const Avatar = ({ name = 'User', size = 'md', className }) => {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full bg-gradient-to-br from-violet-100 to-cyan-100 font-semibold text-violet-700 ring-2 ring-white',
        sizes[size],
        className,
      )}
    >
      {initials}
    </div>
  );
};

export default Avatar;
