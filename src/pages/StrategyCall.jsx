import { useState, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import { SITE_CONFIG } from "../config/site.config";
import CountryPicker, { ALL_COUNTRIES } from "../components/ui/CountryPicker";
import Input from "../components/ui/Input";
import { ArrowLeft, Loader2, Lock, CheckCircle2 } from "lucide-react";
import {
  isValidPhoneNumber,
  parsePhoneNumberFromString,
} from "libphonenumber-js";

const GOOGLE_SCRIPT_URL =
  SITE_CONFIG?.googleScriptUrl ||
  "https://script.google.com/macros/s/AKfycbwRIsmeRamJVDLlBhPeFg0aoMbJtGCiFzrRbFDI0v1gcIuCmulyl6tupNI8t9zPnOR2yw/exec";

// France (+33) par défaut
const DEFAULT_COUNTRY = ALL_COUNTRIES?.find((c) => c.code === "FR") || {
  code: "FR",
  name: "France",
  dial: "+33",
  flag: "🇫🇷",
};

export default function StrategyCall() {
  const navigate = useNavigate();

  const [selectedCountry, setSelectedCountry] = useState(DEFAULT_COUNTRY);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Validation automatique par libphonenumber-js
  const phoneValidation = useMemo(() => {
    if (!formData.phone.trim()) return { isValid: false, formatted: "" };

    const countryIso = (selectedCountry.code || "FR").toUpperCase();
    const raw = formData.phone.trim();

    // Analyse avec le paquet officiel
    const parsed = parsePhoneNumberFromString(raw, countryIso);

    if (parsed && parsed.isValid()) {
      return {
        isValid: true,
        formatted: parsed.format("E.164"), // Format mondial standardisé : ex: +2290168484844
      };
    }

    return { isValid: false, formatted: "" };
  }, [formData.phone, selectedCountry]);

  // 2. Validation Email
  const isEmailValid = useMemo(() => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(formData.email.trim());
  }, [formData.email]);

  // 3. Gestion sécurisée des saisies
  const handleChange = (e) => {
    const { name, value } = e.target;

    // ÂGE : STRICTEMENT BLOQUÉ À 100 EN DIRECT
    if (name === "age") {
      const clean = value.replace(/\D/g, "");
      if (clean === "") {
        setFormData((prev) => ({ ...prev, age: "" }));
        return;
      }
      const num = parseInt(clean, 10);
      if (num <= 100) {
        setFormData((prev) => ({ ...prev, age: clean }));
        if (errors.age) setErrors((prev) => ({ ...prev, age: "" }));
      }
      // Si num > 100 (ex: 205), le caractère est ignoré
      return;
    }

    // TÉLÉPHONE : Chiffres et caractères usuels
    if (name === "phone") {
      const clean = value.replace(/[^\d\s\+\-\(\)]/g, "").slice(0, 18);
      setFormData((prev) => ({ ...prev, phone: clean }));
      if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
      return;
    }

    // NOM : Lettres uniquement, anti-XSS
    if (name === "name") {
      const clean = value.replace(/[<>{}[\]\\;="]/g, "").slice(0, 60);
      setFormData((prev) => ({ ...prev, name: clean }));
      if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
      return;
    }

    // EMAIL
    if (name === "email") {
      const clean = value
        .replace(/\s/g, "")
        .replace(/[<>{}[\]\\;="]/g, "")
        .slice(0, 80);
      setFormData((prev) => ({ ...prev, email: clean }));
      if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
      return;
    }
  };

  const validate = () => {
    const newErrors = {};

    const cleanName = formData.name.trim();
    if (!cleanName || cleanName.length < 2) {
      newErrors.name = "Merci d'entrer ton nom et prénom.";
    }

    const ageNum = parseInt(formData.age, 10);
    if (!formData.age || isNaN(ageNum) || ageNum < 15 || ageNum > 100) {
      newErrors.age = "L'âge doit être compris entre 15 et 100 ans.";
    }

    if (!phoneValidation.isValid) {
      newErrors.phone = `Numéro invalide pour ${selectedCountry.name} (${selectedCountry.dial}).`;
    }

    if (!isEmailValid) {
      newErrors.email = "Adresse email invalide (ex: contact@gmail.com).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Numéro international garanti avec "+"
    const fullPhone =
      phoneValidation.formatted ||
      `${selectedCountry.dial}${formData.phone.replace(/\D/g, "")}`;

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      age: formData.age.trim(),
      phone: fullPhone,
      whatsapp: fullPhone,
      country: selectedCountry.name,
      countryCode: selectedCountry.dial,
      settingDate: new Date().toLocaleString("fr-FR", {
        timeZone: "Europe/Paris",
      }),
    };

    // 1. Envoi en arrière-plan sans bloquer l'utilisateur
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

    // 2. Redirection instantanée vers /thanks en 350 ms
    setTimeout(() => {
      navigate("/thanks", {
        replace: true,
        state: { name: formData.name.trim() },
      });
    }, 350);
  };

  return (
    <main className="w-full min-h-[90vh] bg-[#06070c] text-white flex flex-col justify-center items-center px-4 py-8 sm:py-12 relative overflow-hidden">
      {/* Halo bleu subtil en fond */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#006bb3]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-lg mx-auto relative z-10">
        {/* Navigation retour */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8b9bb4] hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            Retour à l'accueil
          </Link>

          <span className="text-xs font-bold text-[#22d3ee] tracking-wider uppercase">
            Candidature
          </span>
        </div>

        {/* Titres */}
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-2">
            Réserve ton appel stratégique
          </h1>
          <p className="text-xs sm:text-sm text-[#8b9bb4] max-w-md mx-auto">
            Remplis ces informations pour que nous puissions analyser ta
            candidature et te recontacter.
          </p>
        </div>

        {/* Formulaire complet tout-en-un */}
        <div className="bg-[#0d1018] border border-[#1f2536] rounded-2xl p-6 sm:p-8 shadow-2xl">
          <form onSubmit={handleSubmit} noValidate>
            {/* 1. Nom & Prénom */}
            <Input
              label="Nom et Prénom"
              name="name"
              type="text"
              placeholder="ex: Thomas Dupont"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              isValid={formData.name.trim().length >= 2 && !errors.name}
              maxLength={60}
              required
            />

            {/* 2. Âge (strictement limité à 100) */}
            <Input
              label="Ton Âge"
              name="age"
              type="text"
              placeholder="ex: 22"
              value={formData.age}
              onChange={handleChange}
              error={errors.age}
              isValid={
                formData.age !== "" &&
                parseInt(formData.age, 10) >= 15 &&
                parseInt(formData.age, 10) <= 100
              }
              maxLength={3}
              required
            />

            {/* 3. Téléphone WhatsApp avec libphonenumber-js */}
            <div className="flex flex-col gap-2 w-full text-left mb-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-widest text-white">
                  Numéro WhatsApp <span className="text-red-500">*</span>
                </label>

                {/* Badge vert dynamique quand libphonenumber confirme le numéro */}
                {phoneValidation.isValid && (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-[#22c55e] animate-fadeIn">
                    <CheckCircle2 size={13} />
                    Numéro valide
                  </span>
                )}
              </div>

              {/* Sélecteur de pays */}
              <CountryPicker
                selected={selectedCountry}
                onSelect={(country) => {
                  setSelectedCountry(country);
                  setErrors((prev) => ({ ...prev, phone: "" }));
                }}
              />

              {/* Champ téléphone : cadre vert automatique */}
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="ex: 01 98 00 00 00"
                autoComplete="tel"
                required
                className={`w-full bg-white rounded-2xl px-5 py-4 font-bold text-black placeholder:text-gray-400 outline-none border-2 transition-all ${
                  errors.phone
                    ? "border-red-600 focus:border-red-600"
                    : phoneValidation.isValid
                      ? "border-[#22c55e] focus:border-[#22c55e]"
                      : "border-transparent focus:border-[#006bb3]"
                }`}
              />

              {errors.phone && (
                <span className="text-red-500 text-xs font-bold animate-fadeIn">
                  {errors.phone}
                </span>
              )}
            </div>

            {/* 4. Email */}
            <Input
              label="Adresse Email"
              name="email"
              type="email"
              placeholder="ex: thomas@gmail.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              isValid={isEmailValid}
              maxLength={80}
              required
            />

            {/* Bouton de validation (1 seule ligne sur mobile) */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#006bb3] to-[#0284c7] hover:from-[#0077c8] hover:to-[#0396e6] text-white font-black py-4 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-[#006bb3]/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed uppercase tracking-wider text-sm sm:text-base whitespace-nowrap"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin shrink-0" />
                    <span>Validation en cours...</span>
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

          {/* Rassurance */}
          <div className="mt-6 pt-5 border-t border-[#181d2c] flex items-center justify-center gap-2 text-[#64748b] text-[11px] sm:text-xs">
            <Lock size={12} className="shrink-0" />
            <span>Tes informations restent 100% confidentielles</span>
          </div>
        </div>
      </div>
    </main>
  );
}
