
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline";
  fullWidth?: boolean;
};

function Button({
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "px-5 py-3 rounded-lg font-semibold border transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary:
        "bg-brand-dark text-white border-brand-dark hover:bg-cream hover:text-brand hover:border-brand-dark hover:border-brand-8",

      secondary:
        "bg-ink text-white border-ink hover:bg-cream hover:text-ink hover:border-cream",

      outline:
        "bg-transparent border-cream text-cream hover:bg-cream hover:text-brand",
    };


  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
