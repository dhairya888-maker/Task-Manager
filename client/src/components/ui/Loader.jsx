import { cn } from '../../utils/cn';

const sizes = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-[3px]',
  lg: 'h-12 w-12 border-4',
};

const Loader = ({ size = 'md', className }) => (
  <span
    className={cn(
      'inline-flex animate-spin rounded-full border-indigo-300/80 border-t-transparent',
      sizes[size],
      className,
    )}
  />
);

export default Loader;
