import type { ReactNode } from "react";

type buttonType = {
  children: ReactNode;
  className?: string;
};

export function Button({
  children,
  className,
  ...rest
}: buttonType & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <>
      <button
        className={
          "h-10 w-60 sm:w-75 bg-white flex items-center justify-center rounded-md hover:bg-gray-200 cursor-pointer focus:border-2 focus:border-black " +
          className
        }
        {...rest}
      >
        {children}
      </button>
    </>
  );
}
