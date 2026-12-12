import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const TransitionContext = createContext(null);

export function PageTransitionProvider({ children }) {
  const navigate = useNavigate();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [phase, setPhase] = useState("idle"); // "idle" | "in" | "out"

  const navigateWithTransition = (to) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setPhase("in");

    // Phase 1 : Le rideau entre et recouvre l'écran (280ms)
    setTimeout(() => {
      navigate(to);
      window.scrollTo(0, 0);
      setPhase("out");

      // Phase 2 : Le rideau s'efface vers la gauche (300ms)
      setTimeout(() => {
        setIsTransitioning(false);
        setPhase("idle");
      }, 300);
    }, 280);
  };

  return (
    <TransitionContext.Provider value={{ navigateWithTransition }}>
      {children}

      {/* RIDEAU DE TRANSITION (Invisible au repos) */}
      {isTransitioning && (
        <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden">
          {/* 1. Volet Bleu Profond (sobre et mat) */}
          <div
            className={`absolute inset-0 bg-[#172554] will-change-transform ${
              phase === "in"
                ? "animate-[slideInRight_0.28s_cubic-bezier(0.76,0,0.24,1)_forwards]"
                : "animate-[slideOutLeft_0.3s_cubic-bezier(0.76,0,0.24,1)_forwards]"
            }`}
          />

          {/* 2. Volet Noir Funnel (#06070c, la vraie couleur du site) */}
          <div
            className={`absolute inset-0 bg-[#06070c] will-change-transform ${
              phase === "in"
                ? "animate-[slideInRight_0.28s_cubic-bezier(0.76,0,0.24,1)_0.04s_forwards]"
                : "animate-[slideOutLeft_0.3s_cubic-bezier(0.76,0,0.24,1)_0.02s_forwards]"
            }`}
          />
        </div>
      )}
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error(
      "usePageTransition doit être utilisé dans PageTransitionProvider",
    );
  }
  return context;
}
