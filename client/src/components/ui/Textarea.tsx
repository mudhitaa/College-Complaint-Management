
import type { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  size?: "small" | "medium" | "large";
};

function Textarea({
  label,
  error,
  size = "medium",
  className = "",
  id,
  ...props
}: TextareaProps) {
  const textareaId = id || props.name;

  const sizes = {
    small: "px-3 py-2 text-sm",
    medium: "px-4 py-3 text-base",
    large: "px-4 py-3.5 text-lg",
  };

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-semibold text-ink"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        aria-invalid={!!error}
        aria-describedby={error ? `${textareaId}-error` : undefined}
        className={`w-full rounded-lg border bg-white outline-none transition-all duration-200
          placeholder:text-gray-400 resize-y
          disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed
          ${sizes[size]}
          ${
            error
              ? "border-red-600 focus:ring-2 focus:ring-red-100"
              : "border-beige focus:border-brand focus:ring-2 focus:ring-red-100"
          }
          ${className}`}
        {...props}
      />

      {error && (
        <p id={`${textareaId}-error`} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default Textarea;
