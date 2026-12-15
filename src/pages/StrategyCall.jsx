import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { sendLeadToGoogle } from "../services/googleApi";
import CountryPicker, { ALL_COUNTRIES } from "../components/ui/CountryPicker";
import {
  sanitizeName,
  sanitizeAge,
  isValidName,
  isValidEmail,
  validatePhoneForCountry,
  formatPhoneAsYouType,
  enforceCountryMaxPhoneDigits,
} from "../utils/sanitize";
import { AlertTriangle, ShieldCheck, Lock } from "lucide-react";
import WizardSteps from "../components/ui/WizardSteps";

export default function StrategyCall() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [displayPhone, setDisplayPhone] = useState("");
  const [country, setCountry] = useState(
    ALL_COUNTRIES.find((c) => c.code === "FR") || ALL_COUNTRIES[0],
  );

  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [errorField, setErrorField] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const errorRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const triggerError = (message, fieldName) => {
    setErrorMessage(message);
    setErrorField(fieldName);
    setShakeKey((prev) => prev + 1);

    if (typeof navigator !== "undefined" && navigator?.vibrate) {
      try {
        navigator.vibrate([60, 40, 60]);
      } catch (e) {}
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearFieldError = (fieldName) => {
    if (errorField === fieldName) {
      setErrorField("");
      setErrorMessage("");
    }
  };

  const handlePhoneChange = (rawValue) => {
    clearFieldError("phone");
    if (!rawValue || rawValue.trim() === "") {
      setPhone("");
      setDisplayPhone("");
      return;
    }

    const digitsOnly = rawValue.replace(/\D/g, "");
    if (!digitsOnly) {
      setPhone("");
      setDisplayPhone("");
      return;
    }

    const capped = enforceCountryMaxPhoneDigits(
      digitsOnly,
      country.code,
      country.dial,
    );
    setPhone(capped);
    setDisplayPhone(formatPhoneAsYouType(capped, country.code, country.dial));
  };

  const handleCountrySelect = (newCountry) => {
    setCountry(newCountry);
    clearFieldError("phone");
    if (phone) {
      const capped = enforceCountryMaxPhoneDigits(
        phone,
        newCountry.code,
        newCountry.dial,
      );
      setPhone(capped);
      setDisplayPhone(
        formatPhoneAsYouType(capped, newCountry.code, newCountry.dial),
      );
    } else {
      setDisplayPhone("");
    }
  };

  const handleIndexChange = (nextIndex, direction) => {
    setErrorMessage("");
    setErrorField("");

    if (direction === 1) {
      if (index === 0) {
        if (!isValidName(name)) {
          triggerError("Entre un prénom et un nom valides.", "name");
          return;
        }
        if (!age || age.trim() === "") {
          triggerError("Veuillez entrer votre âge.", "age");
          return;
        }
        if (Number(age) < 16) {
          triggerError("Tu dois avoir au moins 16 ans.", "age");
          return;
        }
      }
      if (index === 1) {
        if (!isValidEmail(email)) {
          triggerError("Entre une adresse email valide.", "email");
          return;
        }
      }
    }
    setIndex(nextIndex);
  };

  const handleComplete = async () => {
    setErrorMessage("");
    setErrorField("");

    const check = validatePhoneForCountry(phone, country.code, country.dial);
    if (!check.valid) {
      triggerError(check.message || "Numéro WhatsApp invalide.", "phone");
      return;
    }

    setStatus("loading");
    const result = await sendLeadToGoogle({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      age: String(age),
      whatsapp: check.e164,
    });

    if (result.success) {
      setStatus("success");
      // Redirection immédiate vers la page de remerciement dédiée
      navigate("/thanks", { state: { name: name.trim() } });
    } else {
      setStatus("error");
      triggerError(result.message || "Erreur d'envoi. Réessaie.", "");
    }
  };

  const baseInputClass =
    "w-full bg-[#111521] border rounded-xl px-3.5 py-2.5 sm:py-3 font-semibold text-sm sm:text-base text-white placeholder:text-[#6b7590] outline-none transition-all shadow-none";

  const getInputClass = (fieldName) => {
    const hasError = errorField === fieldName;
    return `${baseInputClass} ${
      hasError
        ? "border-[#ef4444] bg-[#1a0c0f] text-white ring-2 ring-[#ef4444]/40 animate-[shake_0.4s_ease-in-out]"
        : "border-[#1f2536] focus:border-[#22d3ee] focus:ring-1 focus:ring-[#22d3ee]/30"
    }`;
  };

  const stepsData = [
    {
      id: "identity",
      label: "Identité",
      content: (
        <div className="space-y-3.5 sm:space-y-4">
          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#d3daea]">
              Prénom & Nom <span className="text-[#ff3d8b]">*</span>
            </label>
            <input
              key={`name-${shakeKey}`}
              type="text"
              value={name}
              onChange={(e) => {
                clearFieldError("name");
                setName(sanitizeName(e.target.value));
              }}
              placeholder="Ex: Jean Dupont"
              className={getInputClass("name")}
              autoFocus
            />
          </div>
          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#d3daea]">
              Âge <span className="text-[#ff3d8b]">*</span>
            </label>
            <input
              key={`age-${shakeKey}`}
              type="text"
              inputMode="numeric"
              value={age}
              onChange={(e) => {
                clearFieldError("age");
                setAge(sanitizeAge(e.target.value));
              }}
              placeholder="Ex: 20"
              className={getInputClass("age")}
            />
          </div>
        </div>
      ),
    },
    {
      id: "email",
      label: "Contact",
      content: (
        <div className="space-y-3.5">
          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#d3daea]">
              Adresse email <span className="text-[#ff3d8b]">*</span>
            </label>
            <input
              key={`email-${shakeKey}`}
              type="email"
              value={email}
              onChange={(e) => {
                clearFieldError("email");
                setEmail(e.target.value);
              }}
              placeholder="ton@email.com"
              className={getInputClass("email")}
              autoFocus
            />
            <p className="text-[11px] font-medium text-[#9aa3b8] mt-1 flex items-center gap-1.5">
              <Lock size={12} className="text-[#22d3ee] shrink-0" />
              Pour te recontacter et t’envoyer les accès sécurisés.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      content: (
        <div className="space-y-3.5 sm:space-y-4">
          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#d3daea]">
              Pays <span className="text-[#ff3d8b]">*</span>
            </label>
            <CountryPicker selected={country} onSelect={handleCountrySelect} />
          </div>
          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#d3daea]">
              Numéro WhatsApp (Uniquement Whatsapp){" "}
              <span className="text-[#ff3d8b]">*</span>
            </label>
            <div className="flex gap-2">
              <div className="flex items-center justify-center px-3 py-2.5 sm:py-3 bg-[#111521] text-white font-bold rounded-xl border border-[#1f2536] text-xs sm:text-sm shrink-0">
                {country.dial}
              </div>
              <input
                key={`phone-${shakeKey}`}
                type="tel"
                value={displayPhone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                inputMode="numeric"
                placeholder="Numéro local"
                className={`flex-1 ${getInputClass("phone")}`}
                autoFocus
              />
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <main className="w-full min-h-[85vh] bg-[#06070c] text-white px-3 sm:px-4 py-8 sm:py-12 flex items-center justify-center">
      <div className="w-full max-w-[420px] mx-auto text-center">
        {/* Badge ÉTAPE FINALE */}
        <div className="inline-block mb-2.5 sm:mb-3">
          <span className="bg-white text-black font-black text-[10px] sm:text-[11px] uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-black/20">
            Étape finale
          </span>
        </div>

        {/* Titre principal */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight mb-4 text-white">
          Prêt à commencer
        </h1>

        {/* Toast d'erreur */}
        {errorMessage && (
          <div
            ref={errorRef}
            className="bg-[#180507] border border-[#ef4444] text-white rounded-xl p-3 mb-3.5 flex items-center gap-3 text-xs sm:text-sm font-bold text-left shadow-lg shadow-black/40"
          >
            <div className="w-7 h-7 rounded-lg bg-[#ef4444]/20 border border-[#ef4444]/40 flex items-center justify-center shrink-0">
              <AlertTriangle size={16} className="text-[#f87171]" />
            </div>
            <div className="flex-1">
              <p className="text-white font-bold leading-snug">
                {errorMessage}
              </p>
            </div>
          </div>
        )}

        {/* Wizard Formulaire */}
        <WizardSteps
          steps={stepsData}
          index={index}
          onIndexChange={handleIndexChange}
          onComplete={handleComplete}
          complete={false}
          isLoading={status === "loading"}
          nextLabel="Suivant"
          backLabel="Retour"
          finishLabel="Envoyer"
        />

        {/* Réassurance sous le formulaire */}
        <div className="mt-4 sm:mt-5 flex items-center justify-center text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#9aa3b8]">
          <span className="bg-[#0d1018] border border-[#1f2536] px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-[#22c55e]" />
            Places limitées · 100% Sans engagement
          </span>
        </div>
      </div>
    </main>
  );
}
