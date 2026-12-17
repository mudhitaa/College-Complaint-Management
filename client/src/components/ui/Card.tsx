import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  padding?: "small" | "medium" | "large";
};

function Card({
  children,
  padding = "medium",
  className = "",
  ...props
}: CardProps) {
  const paddingStyles = {
    small: "p-4",
    medium: "p-6",
    large: "p-8",
  };

  return (
    <div
      className={`bg-white rounded-2xl border border-beige shadow-sm
        ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;