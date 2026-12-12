import { useState, useEffect } from "react";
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
import { AlertTriangle, CheckCircle2, ShieldCheck, Lock, Phone  } from "lucide-react";
import { fireConfetti } from "../utils/confetti";
import WizardSteps from "../components/ui/WizardSteps";
import VideoPlayer from "../components/ui/VideoPlayer";
import { CONTENT } from "../config/content";
import Button from "../components/ui/Button";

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

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  // Gestion fluide de la saisie et de la suppression du numéro
  const handlePhoneChange = (rawValue) => {
    // Si l'utilisateur a tout effacé
    if (!rawValue || rawValue.trim() === "") {
      setPhone("");
      setDisplayPhone("");
      return;
    }

    // On extrait uniquement les chiffres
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

  // Re-formater si on change de pays
  const handleCountrySelect = (newCountry) => {
    setCountry(newCountry);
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
    if (direction === 1) {
      if (index === 0) {
        if (!isValidName(name)) {
          setErrorMessage("Entre un prénom et un nom valides.");
          return;
        }
        if (!age || Number(age) < 16) {
          setErrorMessage("Tu dois avoir au moins 16 ans.");
          return;
        }
      }
      if (index === 1) {
        if (!isValidEmail(email)) {
          setErrorMessage("Entre une adresse email valide.");
          return;
        }
      }
    }
    setIndex(nextIndex);
  };

  const handleComplete = async () => {
    setErrorMessage("");
    const check = validatePhoneForCountry(phone, country.code, country.dial);
    if (!check.valid) {
      setErrorMessage(check.message || "Numéro WhatsApp invalide.");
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
      setDone(true);
      setTimeout(() => fireConfetti(), 100);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setStatus("error");
      setErrorMessage(result.message || "Erreur d'envoi. Réessaie.");
    }
  };

  const inputClass =
    "w-full bg-[#111521] border border-[#1f2536] rounded-xl px-4 py-3 sm:py-3.5 font-semibold text-sm sm:text-base text-white placeholder:text-[#6b7590] outline-none focus:border-[#22d3ee] focus:ring-1 focus:ring-[#22d3ee]/30 transition-all shadow-inner";

  const stepsData = [
    {
      id: "identity",
      label: "Identité",
      content: (
        <div className="space-y-4 sm:space-y-5 pt-1">
          <div className="flex flex-col gap-2 text-left">
            <label className="text-xs font-bold uppercase tracking-wider text-[#d3daea]">
              Prénom & Nom <span className="text-[#ff3d8b]">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(sanitizeName(e.target.value))}
              placeholder="Ex: Jean Dupont"
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-2 text-left">
            <label className="text-xs font-bold uppercase tracking-wider text-[#d3daea]">
              Âge <span className="text-[#ff3d8b]">*</span>
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={age}
              onChange={(e) => setAge(sanitizeAge(e.target.value))}
              placeholder="Ex: 22"
              className={inputClass}
            />
          </div>
        </div>
      ),
    },
    {
      id: "email",
      label: "Contact",
      content: (
        <div className="space-y-4 pt-1 h-full flex flex-col justify-center">
          <div className="flex flex-col gap-2 text-left">
            <label className="text-xs font-bold uppercase tracking-wider text-[#d3daea]">
              Adresse email <span className="text-[#ff3d8b]">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ton@email.com"
              className={inputClass}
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
        <div className="space-y-4 sm:space-y-5 pt-1">
          <div className="flex flex-col gap-2 text-left">
            <label className="text-xs font-bold uppercase tracking-wider text-[#d3daea]">
              Pays <span className="text-[#ff3d8b]">*</span>
            </label>
            <CountryPicker selected={country} onSelect={handleCountrySelect} />
          </div>
          <div className="flex flex-col gap-2 text-left">
            <label className="text-xs font-bold uppercase tracking-wider text-[#d3daea]">
              Numéro WhatsApp (Uniquement Whatsapp){" "}
              <span className="text-[#ff3d8b]">*</span>
            </label>
            <div className="flex gap-2">
              <div className="flex items-center justify-center px-3 sm:px-4 py-3 sm:py-3.5 bg-[#111521] text-white font-bold rounded-xl border border-[#1f2536] text-xs sm:text-sm shrink-0">
                {country.dial}
              </div>
              <input
                type="tel"
                value={displayPhone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                inputMode="numeric"
                placeholder="Numéro local"
                className={`flex-1 ${inputClass}`}
              />
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <main className="w-full min-h-[90vh] bg-[#06070c] text-white px-4 py-12 sm:py-20 relative overflow-hidden flex items-center justify-center">
      {/* Lueurs d'ambiance en arrière-plan */}
      <div className="absolute top-1/4 -left-24 sm:-left-36 w-72 sm:w-96 h-72 sm:h-96 bg-[#ff3d8b]/15 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-1/3 -right-24 sm:-right-36 w-72 sm:w-96 h-72 sm:h-96 bg-[rgb(0,107,179)]/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-3xl mx-auto text-center relative z-10">
        {status !== "success" ? (
          <div className="w-full max-w-lg mx-auto animate-[toastIn_0.35s_ease-out]">
            {/* Badge ÉTAPE FINALE */}
            <div className="inline-block mb-3.5">
              <span className="bg-white text-black font-black text-[11px] sm:text-xs uppercase tracking-widest px-4 py-1.5 rounded-full border border-black/20 shadow-md">
                Étape finale
              </span>
            </div>

            {/* Titre principal */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-tight mb-6 sm:mb-8 text-white drop-shadow-md">
              Prêt à commencer
            </h1>

            {/* Message d'erreur foncé, opaque et très visible */}
            {errorMessage && (
              <div className="bg-[#180507] border-2 border-[#ef4444] text-white rounded-2xl p-4 mb-6 flex items-center gap-3.5 text-xs sm:text-sm font-bold text-left shadow-[0_10px_30px_rgba(239,68,68,0.35)] animate-[toastIn_0.2s_ease-out]">
                <div className="w-9 h-9 rounded-xl bg-[#ef4444]/20 border border-[#ef4444]/40 flex items-center justify-center shrink-0">
                  <AlertTriangle size={20} className="text-[#f87171]" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold leading-snug">
                    {errorMessage}
                  </p>
                </div>
              </div>
            )}

            {/* Form Card Conteneur */}
            <div className="bg-[#0d1018]/90 border border-[#1f2536] rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-[0_16px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl">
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
            </div>

            {/* Badge de réassurance sous le formulaire */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#9aa3b8]">
              <span className="bg-[#0d1018] border border-[#1f2536] px-4 py-2 rounded-full inline-flex items-center gap-1.5 shadow-sm">
                <ShieldCheck size={14} className="text-[#22c55e]" />
                Places limitées · 100% Sans engagement
              </span>
            </div>
          </div>
        ) : (
          <div className="animate-[toastIn_0.5s_ease-out] w-full max-w-2xl mx-auto px-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-tight mb-2 text-white drop-shadow-lg">
              C'est enregistré !
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-[#22d3ee] mb-8 drop-shadow-md">
              Bravo de passer à l'action !
            </p>

            {/* Vidéo explicative avec le VideoPlayer complet */}
            {CONTENT.videos.strategy?.src && (
              <div className="w-full max-w-xl mx-auto mb-8 shadow-2xl">
                <VideoPlayer
                  src={CONTENT.videos.strategy?.src || ""}
                  title={CONTENT.videos.strategy?.title || "Vidéo explicative"}
                  priority={true}
                />
              </div>
            )}

            {/* Card récapitulative */}
            <div className="bg-[#0d1018] border border-[#1f2536] rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-center space-y-6 max-w-lg mx-auto shadow-2xl">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#22c55e]/15 border border-[#22c55e]/40 flex items-center justify-center shadow-inner">
                <CheckCircle2
                  size={36}
                  strokeWidth={2.5}
                  className="text-[#22c55e]"
                />
              </div>

              <div className="space-y-3">
                <p className="font-medium text-base sm:text-lg text-[#d3daea] leading-relaxed">
                  Merci{" "}
                  <span className="font-bold text-white">
                    {name.split(" ")[0] || ""}
                  </span>
                  , j'ai bien reçu tes informations.
                </p>
                <p className="font-bold text-base sm:text-lg text-white uppercase tracking-tight bg-[#111521] border border-[#1f2536] p-4 rounded-xl leading-snug">
                  Je te contacte dès que possible.
                </p>
              </div>

              <div className="bg-[rgb(0,107,179)]/20 border border-[rgb(0,107,179)]/50 rounded-xl p-4 inline-block mx-auto w-full">
                <span className="font-extrabold uppercase tracking-wider text-xs sm:text-sm text-blue-100 block">
                  📲 Surveille tes messages WhatsApp
                </span>
              </div>
            </div>

            <div className="bg-[rgb(0,107,179)]/20 border border-[rgb(0,107,179)]/50 rounded-xl p-4 inline-block mx-auto w-full">
              <span className="font-extrabold uppercase tracking-wider text-xs sm:text-sm text-blue-100 flex items-center justify-center gap-2">
                <Phone
                  size={17}
                  className="text-[#38bdf8] shrink-0"
                  strokeWidth={2.2}
                />
                Surveille tes messages WhatsApp
              </span>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
