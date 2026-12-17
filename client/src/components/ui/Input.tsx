
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

function Input({
  label,
  error,
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id || props.name;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-ink"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        className={`w-full px-4 py-3 rounded-lg border bg-white outline-none transition-colors
          ${
            error
              ? "border-red-600 focus:ring-2 focus:ring-red-100"
              : "border-beige focus:border-brand focus:ring-2 focus:ring-red-100"
          }
          ${className}`}
        {...props}
      />

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}

export default Input;
