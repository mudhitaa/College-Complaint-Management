import type { SelectHTMLAttributes } from "react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  options: {
    label: string;
    value: string;
  }[];
};

function Select({
  label,
  error,
  options,
  className = "",
  id,
  ...props
}: SelectProps) {
  const selectId = id || props.name;

  return (
    <div className="w-full space-y-2">
      <label
        htmlFor={selectId}
        className="block text-sm font-semibold text-ink"
      >
        {label}
      </label>

      <select
        id={selectId}
        className={`w-full px-4 py-3 rounded-lg border bg-white outline-none transition-colors
          ${
            error
              ? "border-red-600 focus:ring-2 focus:ring-red-100"
              : "border-beige focus:border-brand focus:ring-2 focus:ring-red-100"
          }
          ${className}`}
        {...props}
      >
        <option value="">Select {label}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

export default Select;