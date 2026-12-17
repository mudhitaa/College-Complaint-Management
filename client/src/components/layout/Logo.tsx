
import { Link } from "react-router-dom";

interface LogoProps {
  size?: "small" | "medium" | "large";
  className?: string;
}

function Logo({ size = "medium", className = "" }: LogoProps) {
  const sizes = {
    small: "text-3xl",
    medium: "text-4xl",
    large: "text-5xl",
  };

  return (
    <Link
      to="/login"
      className={`font-logo italic font-semibold text-brand ${sizes[size]} ${className}`}
    >
      CampusCare
    </Link>
  );
}

export default Logo;
