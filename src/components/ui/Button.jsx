import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Button({
  to,
  href,
  onClick,
  children,
  className = "",
  showArrow = true,
  type = "button",
  disabled = false,
  ...props
}) {
  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span className="btn-arrow-circle">
          <ArrowRight size={15} strokeWidth={3} />
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`btn-shine ${className}`} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={`btn-shine ${className}`} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-shine ${className}`}
      {...props}
    >
      {content}
    </button>
  );
}
