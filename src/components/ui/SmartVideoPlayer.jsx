import { useState, useEffect, useRef } from "react";
import { Loader2, VideoOff } from "lucide-react";

const VIDEO_PLAY_EVENT = "smart-video-play";

export default function SmartVideoPlayer({
  src,
  title = "Contenu",
  type = "file",
  priority = false,
  name, // Reçu uniquement pour les vidéos concernées
  country, // Ex: "le Sénégal", "la Côte d'Ivoire", etc.
}) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const uniqueId = useRef(Math.random().toString(36).slice(2));

  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const cleanSrc = (src || "").trim();
  const isSrcInvalid = !cleanSrc;

  // Détection photo vs vidéo
  const isImage =
    type === "image" ||
    /\.(jpg|jpeg|png|webp|gif|svg|avif)(\?.*)?$/i.test(cleanSrc) ||
    (!cleanSrc.includes("/video/upload/") &&
      cleanSrc.includes("/image/upload/"));

  const videoSrcWithTime =
    cleanSrc && !isImage && !cleanSrc.includes("#t=")
      ? `${cleanSrc}#t=0.001`
      : cleanSrc;

  const autoCloudinaryPoster =
    cleanSrc?.includes("cloudinary.com") && !isImage
      ? cleanSrc.replace(/\.(mp4|mov|webm)(\?.*)?$/i, ".jpg")
      : undefined;

  useEffect(() => {
    if (isImage) return;
    const handleOtherVideoPlay = (event) => {
      if (event.detail?.id !== uniqueId.current) {
        if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      }
    };
    window.addEventListener(VIDEO_PLAY_EVENT, handleOtherVideoPlay);
    return () =>
      window.removeEventListener(VIDEO_PLAY_EVENT, handleOtherVideoPlay);
  }, [isImage]);

  useEffect(() => {
    if (isImage || type !== "file" || !videoRef.current || isSrcInvalid) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          !entry.isIntersecting &&
          videoRef.current &&
          !videoRef.current.paused
        ) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 },
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [isImage, type, isSrcInvalid]);

  const handleVideoPlay = () => {
    setIsLoading(false);
    setIsPlaying(true);
    window.dispatchEvent(
      new CustomEvent(VIDEO_PLAY_EVENT, { detail: { id: uniqueId.current } }),
    );
  };

  // 1. RENDU IMAGE : Prend sa taille naturelle sans composant vidéo
  if (isImage) {
    return (
      <img
        src={cleanSrc}
        alt={title || "Preuve"}
        className="w-full h-auto block rounded-2xl"
        loading="lazy"
      />
    );
  }

  // 2. ERREUR OU SOURCE MANQUANTE
  if (isSrcInvalid || hasError) {
    return (
      <div className="min-h-[160px] flex flex-col items-center justify-center p-4 text-center bg-[#0d1018] rounded-2xl border border-[#1f2536] w-full">
        <VideoOff size={26} className="text-white/30 mb-2" />
        <p className="font-bold text-xs text-white/40 uppercase tracking-widest">
          {title}
        </p>
      </div>
    );
  }

  // 3. RENDU VIDÉO
  return (
    <div className="w-full flex flex-col">
      {/* S'affiche UNIQUEMENT si la variable 'name' est définie dans content.js */}
      {name && (
        <div className="px-3.5 py-2.5 bg-[#0d1018] border-b border-[#1f2536] text-left select-none">
          {isPlaying ? (
            <p className="text-xs sm:text-sm font-bold text-[#38bdf8] flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38bdf8] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#38bdf8]"></span>
              </span>
              <span>
                Écoute {name} {country ? `depuis ${country}` : ""}
              </span>
            </p>
          ) : (
            <p className="text-xs sm:text-sm font-bold text-white tracking-wide">
              {name}
            </p>
          )}
        </div>
      )}

      <div
        ref={containerRef}
        onContextMenu={(e) => e.preventDefault()}
        className="relative w-full overflow-hidden bg-black flex items-center justify-center select-none"
      >
        {isLoading && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20 pointer-events-none">
            <Loader2 className="animate-spin text-[#38bdf8]" size={30} />
          </div>
        )}

        <video
          ref={videoRef}
          src={videoSrcWithTime}
          poster={autoCloudinaryPoster}
          className="w-full h-auto block bg-black"
          controls
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          playsInline
          preload={priority ? "auto" : "metadata"}
          onWaiting={() => setIsLoading(true)}
          onPlaying={() => {
            setIsLoading(false);
            setIsPlaying(true);
          }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onCanPlay={() => setIsLoading(false)}
          onLoadedData={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setIsPlaying(false);
            setHasError(true);
          }}
          onPlay={handleVideoPlay}
        />
      </div>
    </div>
  );
}
