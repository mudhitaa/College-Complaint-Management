
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  padding?: "small" | "medium" | "large";
  hover?: boolean;
};

function Card({
  children,
  padding = "medium",
  hover = false,
  className = "",
  ...props
}: CardProps) {
  const paddings = {
    small: "p-4",
    medium: "p-6",
    large: "p-8",
  };

  return (
    <div
      className={`bg-white border border-beige rounded-xl shadow-sm
        ${paddings[padding]}
        ${hover ? "transition-all duration-200 hover:shadow-md hover:-translate-y-1" : ""}
        ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
