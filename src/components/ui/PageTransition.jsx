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

    // 1. Les rideaux entrent majestueusement depuis la droite (480ms)
    setTimeout(() => {
      navigate(to);
      window.scrollTo(0, 0);
      setPhase("out");

      // 2. Les rideaux s'effacent élégamment vers la gauche (460ms)
      setTimeout(() => {
        setIsTransitioning(false);
        setPhase("idle");
      }, 460);
    }, 480);
  };

  return (
    <TransitionContext.Provider value={{ navigateWithTransition }}>
      {children}

      {isTransitioning && (
        <div className="fixed inset-0 z-[99999] pointer-events-auto overflow-hidden h-[100dvh] w-screen select-none">
          {/* Rideau 1 : Bleu signature profond */}
          <div
            className={`absolute inset-0 bg-[#006bb3] will-change-transform ${
              phase === "in"
                ? "animate-[curtainInRight_0.44s_cubic-bezier(0.77,0,0.175,1)_forwards]"
                : "animate-[curtainOutLeft_0.44s_cubic-bezier(0.77,0,0.175,1)_forwards]"
            }`}
          />

          {/* Rideau 2 : Noir mat absolu (suit le bleu avec un décalage raffiné) */}
          <div
            className={`absolute inset-0 bg-[#06070c] will-change-transform border-l border-white/10 ${
              phase === "in"
                ? "animate-[curtainInRight_0.44s_cubic-bezier(0.77,0,0.175,1)_0.08s_forwards]"
                : "animate-[curtainOutLeft_0.44s_cubic-bezier(0.77,0,0.175,1)_0.06s_forwards]"
            }`}
          >
            {/* Contenu Splash au centre pendant le passage */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
              <span className="text-xs sm:text-sm md:text-base font-black tracking-[0.28em] uppercase text-white drop-shadow-md">
                H-T SETTING SCHOOL
              </span>
              <div className="mt-2.5 w-10 h-[2px] bg-[#006bb3] rounded-full animate-pulse" />
            </div>
          </div>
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
