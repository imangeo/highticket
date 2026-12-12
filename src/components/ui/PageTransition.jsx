import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const TransitionContext = createContext(null);

export function PageTransitionProvider({ children }) {
  const navigate = useNavigate();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [phase, setPhase] = useState("idle");

  const navigateWithTransition = (to) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setPhase("in");

    // Entrée fluide des deux rideaux depuis la droite (360ms)
    setTimeout(() => {
      navigate(to);
      window.scrollTo(0, 0);
      setPhase("out");

      // Sortie élégante vers la gauche (340ms)
      setTimeout(() => {
        setIsTransitioning(false);
        setPhase("idle");
      }, 340);
    }, 360);
  };

  return (
    <TransitionContext.Provider value={{ navigateWithTransition }}>
      {children}

      {isTransitioning && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[99999] pointer-events-none overflow-hidden h-[100dvh] w-screen select-none"
        >
          {/* Panneau 1 : Bleu nuit signature H-T */}
          <div
            className={`absolute inset-0 bg-[#006bb3] will-change-transform ${
              phase === "in"
                ? "animate-[curtainInRight_0.36s_cubic-bezier(0.7,0,0.25,1)_forwards]"
                : "animate-[curtainOutLeft_0.34s_cubic-bezier(0.7,0,0.25,1)_forwards]"
            }`}
          />

          {/* Panneau 2 : Noir mat pur (décalé avec légèreté) */}
          <div
            className={`absolute inset-0 bg-[#06070c] will-change-transform ${
              phase === "in"
                ? "animate-[curtainInRight_0.36s_cubic-bezier(0.7,0,0.25,1)_0.05s_forwards]"
                : "animate-[curtainOutLeft_0.34s_cubic-bezier(0.7,0,0.25,1)_0.03s_forwards]"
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
