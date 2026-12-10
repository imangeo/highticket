import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#06070c]/90 backdrop-blur-md border-b border-white/[0.06]">
      <div className="w-full max-w-[960px] mx-auto px-5 h-[68px] flex items-center justify-between">
        <Link
          to="/"
          className="font-black tracking-wider text-sm sm:text-base text-white"
        >
          H-T SETTING SCHOOL
        </Link>
        <Link
          to="/appel-strategique"
          className="btn-shine !py-2 !px-4 !gap-2 text-xs sm:text-sm whitespace-nowrap shadow-md"
        >
          <span>Je réserve mon appel</span>
          <span className="btn-arrow-circle !w-5 !h-5">
            <ArrowRight size={13} strokeWidth={3} />
          </span>
        </Link>
      </div>
    </header>
  );
}
