import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { usePageTransition } from "./ui/PageTransition";

export default function Header() {
  const location = useLocation();
  const { navigateWithTransition } = usePageTransition();
  const isStrategyPage = location.pathname === "/appel-strategique";

  return (
    <header className="sticky top-0 z-50 bg-[#06070c]/90 backdrop-blur-md border-b border-white/[0.06]">
      <div className="w-full max-w-[960px] mx-auto px-3 sm:px-5 h-14 sm:h-[68px] flex items-center justify-between gap-2">
        <Link
          to="/"
          className="font-black tracking-wider text-xs sm:text-base text-white whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          H-T SETTING SCHOOL
        </Link>

        <div className="shrink-0 flex items-center">
          {isStrategyPage ? (
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#9aa3b8] hover:text-white px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all whitespace-nowrap"
            >
              <ArrowLeft size={13} className="shrink-0" />
              <span>Retour</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => navigateWithTransition("/appel-strategique")}
              className="btn-shine !py-1.5 sm:!py-2 !px-3 sm:!px-4 !gap-1.5 sm:!gap-2 text-xs sm:text-sm whitespace-nowrap shadow-md shrink-0 cursor-pointer"
            >
              <span className="inline min-[380px]:hidden">Réserver</span>
              <span className="hidden min-[380px]:inline">
                Je réserve mon appel
              </span>
              <span className="btn-arrow-circle !w-4 !h-4 sm:!w-5 sm:!h-5">
                <ArrowRight size={11} className="sm:hidden" strokeWidth={3} />
                <ArrowRight
                  size={13}
                  className="hidden sm:block"
                  strokeWidth={3}
                />
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
