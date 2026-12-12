import { ArrowRight } from "lucide-react";
import { usePageTransition } from "./PageTransition";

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
  const { navigateWithTransition } = usePageTransition();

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

  // Si c'est un lien interne (avec transition fluide)
  if (to) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => {
          navigateWithTransition(to);
          if (onClick) onClick(e);
        }}
        className={`btn-shine cursor-pointer ${className}`}
        {...props}
      >
        {content}
      </button>
    );
  }

  // Si c'est un lien externe
  if (href) {
    return (
      <a href={href} className={`btn-shine ${className}`} {...props}>
        {content}
      </a>
    );
  }

  // Bouton classique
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
