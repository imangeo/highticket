import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="card-box bg-[#111521] border-[#1f2536] overflow-hidden transition-colors">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white hover:text-[#22d3ee] transition-colors"
      >
        <span>{question}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-[#9aa3b8] transition-transform duration-300 ${
            isOpen ? "rotate-180 text-[#22d3ee]" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm text-[#9aa3b8] leading-relaxed border-t border-white/[0.04] pt-4">
          {answer}
        </div>
      )}
    </div>
  );
}
