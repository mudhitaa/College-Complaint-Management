import type { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

function Textarea({
  label,
  error,
  className = "",
  id,
  ...props
}: TextareaProps) {
  const textareaId = id || props.name;

  return (
    <div className="w-full space-y-2">
      <label
        htmlFor={textareaId}
        className="block text-sm font-semibold text-ink"
      >
        {label}
      </label>

      <textarea
        id={textareaId}
        rows={4}
        className={`w-full px-4 py-3 rounded-lg border bg-white outline-none resize-y transition-colors
          ${
            error
              ? "border-red-600 focus:ring-2 focus:ring-red-100"
              : "border-beige focus:border-brand focus:ring-2 focus:ring-red-100"
          }
          ${className}`}
        {...props}
      />

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

export default Textarea;