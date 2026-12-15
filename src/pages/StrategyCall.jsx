import { useState, useEffect, useRef } from "react";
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
import { AlertTriangle, CheckCircle2, ShieldCheck, Lock } from "lucide-react";
import { fireConfetti } from "../utils/confetti";
import WizardSteps from "../components/ui/WizardSteps";
import VideoPlayer from "../components/ui/VideoPlayer";
import { CONTENT } from "../config/content";

// Véritable SVG officiel WhatsApp
function WhatsAppIcon({ className = "w-6 h-6" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.77 7.85 19.02L7.55 18.84L4.43 19.66L5.26 16.62L5.06 16.31C4.24 15.01 3.8 13.48 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.57 14.33C16.32 14.2 15.1 13.6 14.87 13.52C14.64 13.43 14.48 13.39 14.31 13.64C14.15 13.88 13.68 14.44 13.53 14.61C13.39 14.77 13.25 14.8 13 14.67C12.75 14.55 11.96 14.29 11.02 13.45C10.29 12.8 9.79 12 9.65 11.75C9.51 11.5 9.63 11.37 9.76 11.24C9.87 11.13 10.01 10.95 10.14 10.8C10.27 10.65 10.31 10.55 10.4 10.37C10.48 10.18 10.44 10.03 10.38 9.91C10.31 9.79 9.83 8.6 9.63 8.11C9.43 7.63 9.23 7.7 9.08 7.69C8.94 7.68 8.78 7.68 8.61 7.68C8.45 7.68 8.18 7.74 7.96 7.99C7.73 8.23 7.1 8.82 7.1 10.03C7.1 11.24 7.98 12.4 8.11 12.57C8.23 12.73 9.85 15.22 12.33 16.29C12.92 16.55 13.38 16.7 13.73 16.81C14.32 17 14.86 16.97 15.29 16.91C15.77 16.84 16.76 16.31 16.97 15.73C17.17 15.16 17.17 14.67 17.11 14.56C17.05 14.46 16.9 14.4 16.57 14.33Z" />
    </svg>
  );
}

export default function StrategyCall() {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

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
  const [errorField, setErrorField] = useState(""); // "name" | "age" | "email" | "phone" | ""
  const [shakeKey, setShakeKey] = useState(0);
  const errorRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  // Déclencher une erreur avec vibration haptique + secousse visuelle
  const triggerError = (message, fieldName) => {
    setErrorMessage(message);
    setErrorField(fieldName);
    setShakeKey((prev) => prev + 1);

    // Vibration haptique sur smartphone
    if (typeof navigator !== "undefined" && navigator?.vibrate) {
      try {
        navigator.vibrate([60, 40, 60]);
      } catch (e) {
        // Ignorer si non supporté
      }
    }

    // Scroll immédiat vers le haut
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
      // 🚀 Envoi de l'événement de conversion "Lead" à Meta Pixel
      if (typeof window !== "undefined" && window.fbq) {
        window.fbq("track", "Lead", {
          content_name: "Candidature Setting High Ticket",
        });
      }

      setStatus("success");
      setDone(true);
      setTimeout(() => fireConfetti(), 100);
      window.scrollTo({ top: 0, behavior: "smooth" });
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
        {status !== "success" ? (
          <div className="w-full">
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

            {/* Toast d'erreur sombre, net, sans halo de couleur */}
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
              complete={done}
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
        ) : (
          <div className="w-full max-w-lg mx-auto px-2">
            <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight leading-tight mb-2 text-white">
              C'est enregistré !
            </h1>

            <p className="text-base sm:text-xl font-bold uppercase tracking-tight text-[#22d3ee] mb-6">
              Bravo de passer à l'action !
            </p>

            {/* Vidéo explicative */}
            {CONTENT.videos.strategy?.src && (
              <div className="w-full max-w-lg mx-auto mb-6">
                <VideoPlayer
                  src={CONTENT.videos.strategy?.src || ""}
                  title={CONTENT.videos.strategy?.title || "Vidéo explicative"}
                  priority={true}
                />
              </div>
            )}

            {/* Card récapitulative */}
            <div className="bg-[#0d1018] border border-[#1f2536] rounded-2xl p-5 sm:p-7 text-center space-y-4 max-w-md mx-auto">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#22c55e]/15 border border-[#22c55e]/40 flex items-center justify-center">
                <CheckCircle2
                  size={28}
                  strokeWidth={2.5}
                  className="text-[#22c55e]"
                />
              </div>

              <div className="space-y-2">
                <p className="font-medium text-sm sm:text-base text-[#d3daea] leading-relaxed">
                  Merci{" "}
                  <span className="font-bold text-white">
                    {name.split(" ")[0] || ""}
                  </span>
                  , j'ai bien reçu tes informations.
                </p>
                <p className="font-bold text-sm sm:text-base text-white uppercase tracking-tight bg-[#111521] border border-[#1f2536] p-3 rounded-xl leading-snug">
                  Je te contacte dès que possible.
                </p>
              </div>

              {/* Bloc WhatsApp officiel haute visibilité */}
              <div className="bg-[#0b1610] border border-[#25D366]/40 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3.5 text-left">
                <div className="w-11 h-11 rounded-xl bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-6 h-6 text-[#25D366]" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[#25D366]">
                    Prochaine étape importante
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white tracking-tight leading-snug">
                    Surveille tes messages WhatsApp
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
