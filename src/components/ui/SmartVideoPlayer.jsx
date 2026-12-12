import { useState, useEffect, useRef } from "react";
import { Loader2, VideoOff, Maximize } from "lucide-react";

const VIDEO_PLAY_EVENT = "smart-video-play";

export default function SmartVideoPlayer({
  src,
  title = "Contenu",
  type = "file",
  priority = false,
  name,
  country,
}) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const uniqueId = useRef(Math.random().toString(36).slice(2));

  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const cleanSrc = (src || "").trim();
  const isSrcInvalid = !cleanSrc;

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

  // Gestion robuste du plein écran (Safari iOS, Chrome, Firefox)
  const toggleFullscreen = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    } else if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen();
    } else if (video.msRequestFullscreen) {
      video.msRequestFullscreen();
    }
  };

  // 1. RENDU IMAGE
  if (isImage) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-black/60 rounded-xl overflow-hidden border border-[#1f2536]">
        <img
          src={cleanSrc}
          alt={title || "Preuve"}
          className="w-full h-auto object-cover rounded-xl"
          loading="lazy"
        />
      </div>
    );
  }

  // 2. ERREUR OU SOURCE MANQUANTE
  if (isSrcInvalid || hasError) {
    return (
      <div className="min-h-[120px] flex flex-col items-center justify-center p-3 text-center bg-[#0d1018] rounded-xl border border-[#1f2536] w-full">
        <VideoOff size={20} className="text-white/30 mb-1" />
        <p className="font-bold text-[10px] sm:text-xs text-white/40 uppercase tracking-wider truncate max-w-full">
          {title}
        </p>
      </div>
    );
  }

  // 3. RENDU VIDÉO
  return (
    <div className="w-full flex flex-col rounded-xl sm:rounded-2xl overflow-hidden bg-black border border-[#1f2536] shadow-md">
      {/* En-tête : S'affiche UNIQUEMENT quand la vidéo est en lecture */}
      {isPlaying && name && (
        <div className="px-2.5 py-1.5 bg-[#0d1018] border-b border-[#1f2536] text-left select-none animate-[toastIn_0.2s_ease-out]">
          <p className="text-[10px] sm:text-xs font-bold text-[#38bdf8] flex items-center gap-1.5 truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse shrink-0 inline-block" />
            <span className="truncate">
              Ecoute {name} {country ? `depuis ${country}` : ""}
            </span>
          </p>
        </div>
      )}

      <div
        ref={containerRef}
        onContextMenu={(e) => e.preventDefault()}
        className="relative w-full overflow-hidden bg-black flex items-center justify-center select-none group"
      >
        {isLoading && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20 pointer-events-none">
            <Loader2 className="animate-spin text-[#38bdf8]" size={24} />
          </div>
        )}

        <video
          ref={videoRef}
          src={videoSrcWithTime}
          poster={autoCloudinaryPoster}
          className="w-full h-auto object-cover block bg-black"
          controls
          controlsList="nodownload noplaybackrate"
          playsInline
          webkit-playsinline="true"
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

        {/* Bouton Agrandir / Plein écran dédié pour mobile & desktop */}
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label="Plein écran"
          className="absolute top-2 right-2 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-80 hover:opacity-100 transition-all cursor-pointer"
        >
          <Maximize size={13} className="sm:hidden" />
          <Maximize size={15} className="hidden sm:block" />
        </button>
      </div>
    </div>
  );
}
