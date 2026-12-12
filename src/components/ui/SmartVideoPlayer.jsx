import { useState, useEffect, useRef } from "react";
import { Loader2, VideoOff } from "lucide-react";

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

  // Optimisation automatique Cloudinary pour chargement ultra-rapide
  const optimizedVideoSrc =
    cleanSrc &&
    cleanSrc.includes("cloudinary.com/video/upload/") &&
    !cleanSrc.includes("/q_auto")
      ? cleanSrc.replace("/video/upload/", "/video/upload/q_auto,f_auto,w_600/")
      : cleanSrc;

  // Poster Cloudinary optimisé pour affichage immédiat
  const autoCloudinaryPoster =
    cleanSrc?.includes("cloudinary.com") && !isImage
      ? cleanSrc
          .replace("/video/upload/", "/video/upload/so_0,q_auto,f_jpg,w_600/")
          .replace(/\.(mp4|mov|webm)(\?.*)?$/i, ".jpg")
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

  return (
    <div className="w-full flex flex-col rounded-xl sm:rounded-2xl overflow-hidden bg-black border border-[#1f2536] shadow-md">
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
          src={optimizedVideoSrc}
          poster={autoCloudinaryPoster}
          className="w-full h-auto object-cover block bg-black"
          controls
          controlsList="nodownload noplaybackrate"
          playsInline
          webkit-playsinline="true"
          preload={priority ? "auto" : "none"}
          onWaiting={() => setIsLoading(true)}
          onPlaying={() => {
            setIsLoading(false);
            setIsPlaying(true);
          }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onCanPlay={() => setIsLoading(false)}
          onLoadedData={() => setIsLoading(false)}
          onError={(e) => {
            // Ignorer les interruptions de pause/scroll
            const errorCode = e.target?.error?.code;
            if (errorCode === 1) return; // MEDIA_ERR_ABORTED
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
