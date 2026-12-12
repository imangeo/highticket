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
      <span className="whitespace-nowrap">{children}</span>
      {showArrow && (
        <span className="btn-arrow-circle shrink-0 !w-4 !h-4 min-[380px]:!w-5 min-[380px]:!h-5">
          <ArrowRight
            size={12}
            className="min-[380px]:hidden"
            strokeWidth={3}
          />
          <ArrowRight
            size={14}
            className="hidden min-[380px]:block"
            strokeWidth={3}
          />
        </span>
      )}
    </>
  );

  const responsiveClasses = `btn-shine whitespace-nowrap !text-[11px] min-[360px]:!text-xs min-[400px]:!text-sm sm:!text-base !px-3 min-[360px]:!px-4 sm:!px-6 !py-2.5 sm:!py-3.5 !gap-1.5 min-[360px]:!gap-2 sm:!gap-2.5 max-w-full inline-flex items-center justify-center shrink-0 ${className}`;

  // Si c'est un lien interne (avec transition de page)
  if (to) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => {
          navigateWithTransition(to);
          if (onClick) onClick(e);
        }}
        className={`cursor-pointer ${responsiveClasses}`}
        {...props}
      >
        {content}
      </button>
    );
  }

  // Si c'est un lien externe
  if (href) {
    return (
      <a href={href} className={responsiveClasses} {...props}>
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
      className={responsiveClasses}
      {...props}
    >
      {content}
    </button>
  );
}
