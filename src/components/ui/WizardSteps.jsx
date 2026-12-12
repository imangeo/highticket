import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Loader2, Check } from "lucide-react";

const EXIT_EASE = [0.4, 0, 1, 1];
const RAIL = { type: "spring", stiffness: 520, damping: 40, mass: 0.5 };
const CROSSFADE = { type: "spring", stiffness: 280, damping: 32, mass: 0.8 };

function clampIndex(value, total) {
  if (total < 1) return 0;
  return Math.max(0, Math.min(total - 1, Math.trunc(value)));
}

function useWizard({
  total,
  index,
  defaultIndex = 0,
  onIndexChange,
  onComplete,
}) {
  const [internal, setInternal] = useState(() =>
    clampIndex(defaultIndex, total),
  );
  const current = clampIndex(index ?? internal, total);

  const [seen, setSeen] = useState({ index: current, direction: 1 });
  if (seen.index !== current) {
    setSeen({ index: current, direction: current > seen.index ? 1 : -1 });
  }

  const [furthest, setFurthest] = useState(current);
  if (furthest < current) setFurthest(current);

  const emit = useRef(onIndexChange);
  emit.current = onIndexChange;
  const finish = useRef(onComplete);
  finish.current = onComplete;

  const controlled = index !== undefined;

  const goTo = useCallback(
    (to) => {
      const target = clampIndex(to, total);
      if (target === current) return;
      const direction = target > current ? 1 : -1;
      if (!controlled) setInternal(target);
      emit.current?.(target, direction);
    },
    [controlled, current, total],
  );

  const next = useCallback(() => {
    if (current >= total - 1) {
      finish.current?.();
      return;
    }
    goTo(current + 1);
  }, [current, goTo, total]);

  const back = useCallback(() => goTo(current - 1), [current, goTo]);

  return {
    index: current,
    direction: seen.direction,
    furthest: Math.min(furthest, Math.max(total - 1, 0)),
    total,
    isFirst: current === 0,
    isLast: current === total - 1,
    next,
    back,
    goTo,
  };
}

export default function WizardSteps({
  steps,
  index,
  defaultIndex = 0,
  onIndexChange,
  onComplete,
  complete = false,
  isLoading = false,
  backLabel = "Retour",
  nextLabel = "Suivant",
  finishLabel = "Envoyer",
  completeLabel = "Enregistré !",
  completeHint = "Redirection en cours...",
  className = "",
}) {
  const wizard = useWizard({
    total: steps.length,
    index,
    defaultIndex,
    onIndexChange,
    onComplete,
  });
  const reduced = useReducedMotion();
  const listRef = useRef(null);
  const viewportRef = useRef(null);
  const intent = useRef(null);

  const {
    index: at,
    direction,
    furthest,
    total,
    isFirst,
    isLast,
    next,
    back,
    goTo,
  } = wizard;

  useEffect(() => {
    const move = intent.current;
    intent.current = null;
    if (move === "list") {
      listRef.current?.querySelector('button[data-current="true"]')?.focus();
      return;
    }
    if (move === "panel") viewportRef.current?.focus({ preventScroll: true });
  }, [at]);

  const variants = useMemo(
    () => ({
      enter: (d) => (reduced ? { opacity: 0 } : { opacity: 0, x: d * 18 }),
      center: reduced ? { opacity: 1 } : { opacity: 1, x: 0 },
      exit: (d) =>
        reduced
          ? { opacity: 0, transition: { duration: 0 } }
          : {
              opacity: 0,
              x: d * -18,
              transition: { duration: 0.12, ease: EXIT_EASE },
            },
    }),
    [reduced],
  );

  const panelTransition = reduced ? { duration: 0 } : CROSSFADE;
  const step = steps[at];
  if (!step) return null;

  return (
    <div className={`w-full flex flex-col ${className}`}>
      {/* 1. Label de l'étape courante (Mat et net) */}
      <div
        aria-hidden
        className="mb-2 text-center text-xs sm:text-[13px] font-black uppercase tracking-wider text-white select-none"
      >
        {steps[at]?.label}
      </div>

      {/* 2. Barre d'étapes (1, 2, 3) 100% mat sans ombre ni glow */}
      <ol
        ref={listRef}
        className="mb-4 sm:mb-5 flex list-none items-center gap-2 p-0 select-none"
      >
        {steps.map((s, i) => {
          const done = complete || i < at;
          const here = !complete && i === at;

          const tile = (
            <span
              className={`grid size-7 sm:size-8 place-items-center rounded-full border text-[11px] sm:text-xs font-black tabular-nums transition-colors duration-150 ${
                done
                  ? "bg-[#22c55e] border-[#22c55e] text-black"
                  : here
                    ? "bg-white border-white text-black"
                    : "bg-[#111521] border-[#1f2536] text-[#6b7590]"
              }`}
            >
              {done ? (
                <Check size={14} strokeWidth={3} className="text-black" />
              ) : (
                i + 1
              )}
            </span>
          );

          return (
            <li
              key={s.id}
              className="flex flex-1 items-center gap-2 last:flex-none"
            >
              {i <= furthest ? (
                <button
                  type="button"
                  data-current={here ? "true" : undefined}
                  onClick={() => {
                    if (here) return;
                    intent.current = "list";
                    goTo(i);
                  }}
                  className="rounded-full outline-none cursor-pointer"
                >
                  {tile}
                </button>
              ) : (
                <span>{tile}</span>
              )}

              {/* Ligne de liaison mate */}
              {i < total - 1 && (
                <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#1f2536]">
                  <motion.span
                    className="absolute inset-0 origin-left bg-[#22c55e]"
                    initial={false}
                    animate={{ scaleX: complete || i < at ? 1 : 0 }}
                    transition={reduced ? { duration: 0 } : RAIL}
                  />
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {/* 3. Conteneur dynamique (pas de hauteur fixe ni scrollbar interne) */}
      <div
        ref={viewportRef}
        className="relative w-full rounded-2xl border border-[#1f2536] bg-[#0d1018] p-4 sm:p-5 outline-none min-h-[170px] flex flex-col justify-center"
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={complete ? "__complete" : step.id}
            custom={direction}
            variants={variants}
            initial={false}
            animate="center"
            exit="exit"
            transition={panelTransition}
            className="w-full"
          >
            {complete ? (
              <div className="flex flex-col items-center justify-center gap-2 text-center py-4">
                <p className="text-lg font-black uppercase text-white">
                  {completeLabel}
                </p>
                <p className="text-xs font-medium text-white/70">
                  {completeHint}
                </p>
              </div>
            ) : (
              step.content
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 4. Boutons d'action */}
      <div className="mt-4 sm:mt-5 flex items-center justify-between gap-2.5 h-[46px] sm:h-[48px]">
        {!isFirst && !complete && (
          <button
            type="button"
            disabled={isLoading}
            onClick={() => {
              intent.current = "panel";
              back();
            }}
            className="px-4 sm:px-5 h-full rounded-xl border border-[#1f2536] bg-[#111521] hover:bg-[#1a2030] text-xs font-bold uppercase tracking-wider text-[#d3daea] hover:text-white transition-colors cursor-pointer disabled:opacity-50"
          >
            {backLabel}
          </button>
        )}

        {!complete && (
          <button
            type="button"
            disabled={isLoading}
            onClick={() => {
              if (!isLast) intent.current = "panel";
              next();
            }}
            className="btn-shine !py-0 h-full ml-auto min-w-[130px] sm:min-w-[140px] flex items-center justify-center text-xs sm:text-sm font-extrabold uppercase tracking-wide cursor-pointer disabled:opacity-60"
          >
            {isLoading ? (
              <Loader2 size={18} className="animate-spin text-white" />
            ) : (
              <span>{isLast ? finishLabel : nextLabel}</span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
