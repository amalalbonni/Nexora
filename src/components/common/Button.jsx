
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Button.css";

function Button({
  children,
  variant = "primary",
  onClick,
  type = "button",
  className = "",
  to,
  disabled = false,
}) {
  const buttonContent = (
    <>
      <span className="button-indicator">
        <ArrowRight size={14} />
      </span>

      <span className="button-label-wrap">
        <span className="button-label">{children}</span>
        <span className="button-underline" />
      </span>
    </>
  );

  const sharedClassName = `custom-button button-${variant} ${className}`;

  if (to) {
    return (
      <Link to={to} className={sharedClassName}>
        {buttonContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={sharedClassName}
      onClick={onClick}
      disabled={disabled}
    >
      {buttonContent}
    </button>
  );
}

export default Button;
