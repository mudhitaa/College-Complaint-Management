
import type { SelectHTMLAttributes } from "react";

type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> & {
  label?: string;
  error?: string;
  size?: "small" | "medium" | "large";
  options: SelectOption[];
  placeholder?: string;
};

function Select({
  label,
  error,
  size = "medium",
  options,
  placeholder = "Select an option",
  className = "",
  id,
  ...props
}: SelectProps) {
  const selectId = id || props.name;

  const sizes = {
    small: "px-3 py-2 text-sm",
    medium: "px-4 py-3 text-base",
    large: "px-4 py-3.5 text-lg",
  };

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-semibold text-ink"
        >
          {label}
        </label>
      )}

      <select
        id={selectId}
        aria-invalid={!!error}
        aria-describedby={error ? `${selectId}-error` : undefined}
        className={`w-full rounded-lg border bg-white outline-none transition-all duration-200
          disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed
          ${sizes[size]}
          text-ink [&:has(option[value=""]:checked)]:text-gray-400
          ${
            error
              ? "border-red-600 focus:ring-2 focus:ring-red-100"
              : "border-beige focus:border-brand focus:ring-2 focus:ring-red-100"
          }
          ${className}`}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p id={`${selectId}-error`} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default Select;
