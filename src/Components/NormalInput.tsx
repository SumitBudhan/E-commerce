type InputProps = {
  label: string;
  id: string;
  name: string;
  className?: string;
  Icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  errors?: string;
  touched?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>;

function Input({
  label,
  name,
  id,
  className,
  errors,
  touched,
  Icon,
  ...rest
}: InputProps) {
  let broderB = "border border-white ";
  if (errors && touched) broderB = "border-2 border-red-400  rounded-md  ";

  return (
    <>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div>
        <div
          className={`${broderB} flex items-center h-10 rounded-md  w-60 sm:w-75 pl-2 ${className}`}
        >
          {Icon && <Icon className={` text-white text-3xl `} />}
          <input
            id={id}
            name={name}
            className={` pl-3  sm:w-[80%] outline-0 placeholder-white placeholder:opacity-80 text-white`}
            {...rest}
          />
        </div>
        {touched && errors && (
          <span className="text-sm text-red-300">{errors}</span>
        )}
      </div>
    </>
  );
}

export default Input;
