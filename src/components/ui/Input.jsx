import { forwardRef } from 'react';
import clsx from 'clsx';

const Input = forwardRef(({ className, error, ...props }, ref) => {
  return (
    <div className="w-full">
      <input
        ref={ref}
        className={clsx(
          "w-full rounded-[10px] border border-[#dddddd] bg-white px-5 py-3 text-[#4f5665] transition-all duration-300 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 ml-2 text-xs text-red-500">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
