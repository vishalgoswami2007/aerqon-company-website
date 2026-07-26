import { Link } from "react-router-dom";

function Button({
  children,
  to,
  variant = "primary",
  className = "",
}) {
  const styles = {
    primary:
      "bg-white text-black hover:bg-white/90",
    secondary:
      "border border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.08]",
  };

  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition duration-200 ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export default Button;