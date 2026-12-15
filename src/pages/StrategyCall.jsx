import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { SITE_CONFIG } from "../config/site.config";
import {
  ArrowRight,
  ArrowLeft,
  Loader2,
  Lock,
  User,
  Mail,
  Phone,
  Calendar,
  CheckCircle2,
} from "lucide-react";

const GOOGLE_SCRIPT_URL =
  SITE_CONFIG?.googleScriptUrl ||
  "https://script.google.com/macros/s/AKfycbwRIsmeRamJVDLlBhPeFg0aoMbJtGCiFzrRbFDI0v1gcIuCmulyl6tupNI8t9zPnOR2yw/exec";

export default function StrategyCall() {
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Focus automatique sur le champ quand on change d'étape
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (inputRef.current) {
      inputRef.current.focus();
    }
    setError("");
  }, [step]);

  const handleChange = (e) => {
    setError("");
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateCurrentStep = () => {
    if (step === 1) {
      if (!formData.name.trim()) {
        setError("Merci d'entrer ton nom et prénom.");
        return false;
      }
      if (formData.name.trim().length < 2) {
        setError("Nom trop court.");
        return false;
      }
    }

    if (step === 2) {
      const ageNum = parseInt(formData.age, 10);
      if (!formData.age.trim() || isNaN(ageNum) || ageNum < 15 || ageNum > 90) {
        setError("Merci d'indiquer un âge valide (ex: 22).");
        return false;
      }
    }

    if (step === 3) {
      const cleanPhone = formData.phone.trim().replace(/\s+/g, "");
      if (cleanPhone.length < 7) {
        setError("Merci d'entrer un numéro WhatsApp valide avec indicatif.");
        return false;
      }
    }

    if (step === 4) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        setError("Merci d'entrer une adresse email valide.");
        return false;
      }
    }

    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;

    if (step < totalSteps) {
      setStep((prev) => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 1 && !isSubmitting) {
      setError("");
      setStep((prev) => prev - 1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleNext();
    }
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!validateCurrentStep()) return;

    setIsSubmitting(true);

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      age: formData.age.trim(),
      phone: formData.phone.trim(),
      whatsapp: formData.phone.trim(),
      settingDate: new Date().toLocaleString("fr-FR", {
        timeZone: "Europe/Paris",
      }),
    };

    // 1. Envoi en tâche de fond ultra-fiable avec keepalive
    // Le navigateur termine l'envoi même si la page est quittée
    try {
      fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
        mode: "no-cors",
        keepalive: true,
      }).catch((err) => {
        console.error("Erreur envoi sheet (arrière-plan):", err);
      });
    } catch (err) {
      console.error("Erreur fetch:", err);
    }

    // 2. Redirection quasi-instantanée vers /thanks (feedback réactif de 350ms)
    setTimeout(() => {
      navigate("/thanks", {
        replace: true,
        state: { name: formData.name.trim() },
      });
    }, 350);
  };

  const progressPercentage = (step / totalSteps) * 100;

  return (
    <main className="w-full min-h-[90vh] bg-[#06070c] text-white flex flex-col justify-center items-center px-4 py-8 sm:py-12 relative overflow-hidden">
      {/* Lueur de fond subtile */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#006bb3]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-lg mx-auto relative z-10">
        {/* Lien retour en haut à gauche */}
        <div className="mb-6 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8b9bb4] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} />
              Retour
            </button>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8b9bb4] hover:text-white transition-colors"
            >
              <ArrowLeft size={16} />
              Accueil
            </Link>
          )}

          <span className="text-xs font-bold text-[#8b9bb4] tracking-wider uppercase">
            Étape {step} sur {totalSteps}
          </span>
        </div>

        {/* Barre de progression */}
        <div className="w-full h-1.5 bg-[#141926] rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-gradient-to-r from-[#006bb3] to-[#22d3ee] transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Carte du formulaire */}
        <div className="bg-[#0d1018] border border-[#1f2536] rounded-2xl p-6 sm:p-8 shadow-2xl">
          <form onSubmit={(e) => e.preventDefault()}>
            {/* Étape 1 : Nom complet */}
            {step === 1 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                    Quel est ton nom et prénom ?
                  </h1>
                  <p className="text-xs sm:text-sm text-[#8b9bb4]">
                    Pour que nous puissions nous adresser à toi correctement.
                  </p>
                </div>

                <div className="relative pt-2">
                  <div className="absolute inset-y-0 left-0 pl-3.5 pt-2 flex items-center pointer-events-none text-[#56657f]">
                    <User size={18} />
                  </div>
                  <input
                    ref={inputRef}
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    placeholder="ex: Thomas Dupont"
                    autoComplete="name"
                    className="w-full pl-10 pr-4 py-3.5 bg-[#090b12] border border-[#232b3e] rounded-xl text-white placeholder-[#4c5973] focus:outline-none focus:border-[#22d3ee] transition-colors text-sm sm:text-base font-medium"
                  />
                </div>
              </div>
            )}

            {/* Étape 2 : Âge */}
            {step === 2 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                    Quel âge as-tu ?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#8b9bb4]">
                    Pour adapter notre échange à ta situation.
                  </p>
                </div>

                <div className="relative pt-2">
                  <div className="absolute inset-y-0 left-0 pl-3.5 pt-2 flex items-center pointer-events-none text-[#56657f]">
                    <Calendar size={18} />
                  </div>
                  <input
                    ref={inputRef}
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    placeholder="ex: 22"
                    min="15"
                    max="99"
                    className="w-full pl-10 pr-4 py-3.5 bg-[#090b12] border border-[#232b3e] rounded-xl text-white placeholder-[#4c5973] focus:outline-none focus:border-[#22d3ee] transition-colors text-sm sm:text-base font-medium"
                  />
                </div>
              </div>
            )}

            {/* Étape 3 : WhatsApp */}
            {step === 3 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                    Ton numéro WhatsApp ?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#8b9bb4]">
                    Indique ton indicatif pays (ex: +33, +229, +243...). C'est
                    ici que nous échangerons.
                  </p>
                </div>

                <div className="relative pt-2">
                  <div className="absolute inset-y-0 left-0 pl-3.5 pt-2 flex items-center pointer-events-none text-[#56657f]">
                    <Phone size={18} />
                  </div>
                  <input
                    ref={inputRef}
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    placeholder="ex: +33 6 12 34 56 78"
                    autoComplete="tel"
                    className="w-full pl-10 pr-4 py-3.5 bg-[#090b12] border border-[#232b3e] rounded-xl text-white placeholder-[#4c5973] focus:outline-none focus:border-[#22d3ee] transition-colors text-sm sm:text-base font-medium"
                  />
                </div>
              </div>
            )}

            {/* Étape 4 : Email */}
            {step === 4 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                    Quelle est ton adresse email ?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#8b9bb4]">
                    Pour recevoir la confirmation de ta candidature.
                  </p>
                </div>

                <div className="relative pt-2">
                  <div className="absolute inset-y-0 left-0 pl-3.5 pt-2 flex items-center pointer-events-none text-[#56657f]">
                    <Mail size={18} />
                  </div>
                  <input
                    ref={inputRef}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    placeholder="ex: thomas@gmail.com"
                    autoComplete="email"
                    className="w-full pl-10 pr-4 py-3.5 bg-[#090b12] border border-[#232b3e] rounded-xl text-white placeholder-[#4c5973] focus:outline-none focus:border-[#22d3ee] transition-colors text-sm sm:text-base font-medium"
                  />
                </div>
              </div>
            )}

            {/* Message d'erreur */}
            {error && (
              <p className="text-xs sm:text-sm font-semibold text-rose-400 mt-3 animate-fadeIn">
                {error}
              </p>
            )}

            {/* Bouton d'action */}
            <div className="pt-6">
              <button
                type="button"
                onClick={handleNext}
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#006bb3] to-[#0284c7] hover:from-[#0077c8] hover:to-[#0396e6] text-white font-black py-4 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-[#006bb3]/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed uppercase tracking-wider text-sm sm:text-base whitespace-nowrap"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin shrink-0" />
                    <span>Validation en cours...</span>
                  </>
                ) : step < totalSteps ? (
                  <>
                    <span>Continuer</span>
                    <ArrowRight size={18} className="shrink-0" />
                  </>
                ) : (
                  <>
                    <span>Valider ma candidature</span>
                    <CheckCircle2 size={18} className="shrink-0" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Rassurance discrète */}
          <div className="mt-6 pt-5 border-t border-[#181d2c] flex items-center justify-center gap-2 text-[#64748b] text-[11px] sm:text-xs">
            <Lock size={12} className="shrink-0" />
            <span>Tes informations restent 100% confidentielles</span>
          </div>
        </div>
      </div>
    </main>
  );
}
