import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import VideoPlayer from "../components/ui/VideoPlayer";
import { CONTENT } from "../config/content";
import { CheckCircle2 } from "lucide-react";
import { fireConfetti } from "../utils/confetti";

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

export default function Thanks() {
  const location = useLocation();
  const rawName = location.state?.name || "";
  const firstName = rawName.split(" ")[0] || "";

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const timer = setTimeout(() => fireConfetti(), 250);

    // Déclenche l'événement "Lead" pour Facebook dès l'arrivée sur la page de remerciement
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "Lead", {
        content_name: "Candidature Setting High Ticket",
      });
    }

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="w-full min-h-[85vh] bg-[#06070c] text-white px-3 sm:px-4 py-8 sm:py-12 flex items-center justify-center">
      <div className="w-full max-w-lg mx-auto text-center px-2">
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
              src={CONTENT.videos.strategy?.src}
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
              {firstName && (
                <span className="font-bold text-white">{firstName} </span>
              )}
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
    </main>
  );
}
