import { createContext, useContext, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const TransitionContext = createContext(null);

export function PageTransitionProvider({ children }) {
  const navigate = useNavigate();
  // "idle" | "in" | "out"
  const [phase, setPhase] = useState("idle");
  const busy = useRef(false);

  const navigateWithTransition = (to) => {
    if (busy.current) return;
    busy.current = true;

    // 1. Déclenchement du glissement entrant (droite -> centre)
    setPhase("in");

    // 2. Quand l'écran est totalement couvert (300ms)
    setTimeout(() => {
      navigate(to);
      window.scrollTo(0, 0);

      // 3. Glissement sortant vers la gauche (centre -> gauche)
      setPhase("out");

      // 4. Fin de transition : remise à zéro instantanée et invisible
      setTimeout(() => {
        setPhase("idle");
        busy.current = false;
      }, 280);
    }, 300);
  };

  return (
    <TransitionContext.Provider value={{ navigateWithTransition }}>
      {children}

      {/* Rideaux permanents en GPU (0 frame drop sur Safari iOS) */}
      <div
        aria-hidden="true"
        className={`curtain-wrapper ${
          phase === "in"
            ? "curtain-active is-in"
            : phase === "out"
              ? "curtain-active is-out"
              : "is-idle"
        }`}
      >
        {/* Volet 1 : Bleu */}
        <div className="curtain-panel curtain-panel-blue" />
        {/* Volet 2 : Noir mat */}
        <div className="curtain-panel curtain-panel-black" />
      </div>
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
