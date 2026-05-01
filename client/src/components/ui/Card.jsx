import { cn } from '../../utils/cn';

const Card = ({ className, hover = false, children }) => {
  return (
    <section
      className={cn(
        'rounded-[1.35rem] border border-white/70 bg-white/90 p-5 shadow-[0_18px_45px_rgba(15,23,42,0.06)] backdrop-blur',
        hover && 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_55px_rgba(15,23,42,0.1)]',
        className,
      )}
    >
      {children}
    </section>
  );
};

export default Card;
