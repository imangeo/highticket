import { useState, useRef, useEffect } from "react";
import { Play, Loader2, RotateCcw, PlayCircle } from "lucide-react";

export default function VideoPlayer({
  src = "",
  url = "",
  title = "Vidéo de présentation",
  poster = "",
  priority = true,
}) {
  const videoSrc = (src || url || "").trim();
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const maxWatchedRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [aspectRatio, setAspectRatio] = useState("16/9");

  // État pour afficher la demande de reprise
  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const [savedResumeTime, setSavedResumeTime] = useState(0);

  const availableSpeeds = [1, 1.5];
  const storageKey = `ht_video_progress_${videoSrc}`;

  const autoPoster =
    poster ||
    (videoSrc.includes("cloudinary.com")
      ? videoSrc.replace(/\.(mp4|mov|webm)(\?.*)?$/i, ".jpg")
      : undefined);

  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  useEffect(() => {
    if (!videoSrc) return;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const parsedTime = parseFloat(saved);
      if (parsedTime > 5) {
        setSavedResumeTime(parsedTime);
        setShowResumePrompt(true);
      }
    }
  }, [videoSrc, storageKey]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = false;
    video.volume = 1;

    const onTimeUpdate = () => {
      if (video.duration) {
        const cur = video.currentTime;

        if (cur > maxWatchedRef.current + 1.2) {
          video.currentTime = maxWatchedRef.current;
          return;
        }

        if (cur > maxWatchedRef.current) {
          maxWatchedRef.current = cur;
        }

        setProgress((cur / video.duration) * 100);

        if (cur > 3 && cur < video.duration - 3) {
          localStorage.setItem(storageKey, cur.toString());
        }
      }
    };

    const onSeeking = () => {
      if (video.currentTime > maxWatchedRef.current + 0.5) {
        video.currentTime = maxWatchedRef.current;
      }
    };

    const onLoadedMetadata = () => {
      if (video.videoWidth && video.videoHeight) {
        setAspectRatio(`${video.videoWidth} / ${video.videoHeight}`);
      }
    };

    const onEnded = () => {
      setIsPlaying(false);
      setProgress(100);
      localStorage.removeItem(storageKey);
    };

    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("seeking", onSeeking);
    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("ended", onEnded);

    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("seeking", onSeeking);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("ended", onEnded);
    };
  }, [videoSrc, storageKey]);

  const handleResumePlayback = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = savedResumeTime;
    maxWatchedRef.current = savedResumeTime;
    setShowResumePrompt(false);

    video.muted = false;
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        video.muted = true;
        video.play();
        setIsPlaying(true);
      });
  };

  const handleRestartFromBeginning = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    maxWatchedRef.current = 0;
    setProgress(0);
    localStorage.removeItem(storageKey);
    setShowResumePrompt(false);

    video.muted = false;
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        video.muted = true;
        video.play();
        setIsPlaying(true);
      });
  };

  const togglePlay = () => {
    if (showResumePrompt) return;

    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.muted = false;
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          video.muted = true;
          video.play();
          setIsPlaying(true);
        });
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const changeSpeed = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const currentIndex = availableSpeeds.indexOf(playbackSpeed);
    const nextSpeed =
      availableSpeeds[(currentIndex + 1) % availableSpeeds.length];
    video.playbackRate = nextSpeed;
    setPlaybackSpeed(nextSpeed);
  };

  if (!videoSrc) {
    return (
      <div className="aspect-video w-full rounded-2xl bg-[#0d1018] border border-[#1f2536] flex flex-col items-center justify-center p-6 text-center select-none">
        <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-3">
          <Play size={26} fill="white" className="ml-1 text-white" />
        </div>
        <p className="font-bold text-xs text-white/50">{title}</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()}
      onClick={togglePlay}
      style={{ aspectRatio }}
      className="group relative w-full rounded-2xl overflow-hidden bg-black border border-[#1f2536] shadow-2xl cursor-pointer select-none"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        poster={autoPoster}
        playsInline
        webkit-playsinline="true"
        preload={priority ? "auto" : "metadata"}
        controlsList="nodownload noplaybackrate nofullscreen"
        disablePictureInPicture
        className="w-full h-full object-contain block mx-auto"
        onWaiting={() => setIsLoading(true)}
        onPlaying={() => setIsLoading(false)}
        onCanPlay={() => setIsLoading(false)}
      />

      {isLoading && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-20 pointer-events-none">
          <Loader2 className="animate-spin text-[#38bdf8]" size={36} />
        </div>
      )}

      {/* MODALE DESIGNÉE DE REPRISE DE LA VIDÉO */}
      {showResumePrompt && (
        <div
          className="absolute inset-0 bg-black/85 backdrop-blur-md z-40 flex items-center justify-center p-3 sm:p-4 pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-[#0b0e14] border border-[#1f2536] p-4 sm:p-6 w-[92%] max-w-[310px] sm:max-w-[340px] text-center shadow-[0_10px_40px_rgba(0,0,0,0.9)] rounded-2xl transition-all">
            <p className="text-white font-extrabold text-xs sm:text-sm mb-1 uppercase tracking-wider">
              Reprendre la vidéo ?
            </p>
            <p className="text-[#9aa3b8] text-[11px] sm:text-xs mb-4">
              Tu t'étais arrêté à{" "}
              <span className="text-[#38bdf8] font-mono font-bold bg-[#38bdf8]/10 px-1.5 py-0.5 rounded border border-[#38bdf8]/20">
                {formatTime(savedResumeTime)}
              </span>
            </p>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleResumePlayback}
                className="btn-shine w-full py-2.5 sm:py-3 px-3 text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 rounded-xl transition-all cursor-pointer active:scale-[0.98] whitespace-nowrap"
              >
                <PlayCircle size={15} className="shrink-0" />
                <span>Continuer la lecture</span>
              </button>

              <button
                type="button"
                onClick={handleRestartFromBeginning}
                className="w-full py-2 sm:py-2.5 px-3 bg-[#121622] hover:bg-[#1a2133] text-[#9aa3b8] hover:text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 border border-[#222c42] rounded-xl transition-all cursor-pointer active:scale-[0.98] whitespace-nowrap"
              >
                <RotateCcw size={13} className="shrink-0 opacity-80" />
                <span>Recommencer du début</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOUTON PLAY EN PAUSE */}
      {!isPlaying && !showResumePrompt && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px] transition-all z-10 pointer-events-none">
          <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-black/60 border border-white/30 backdrop-blur-md flex items-center justify-center text-white shadow-[0_8px_30px_rgba(0,0,0,0.8)] transform group-hover:scale-105 transition-all">
            <Play
              size={24}
              fill="white"
              className="ml-1 text-white drop-shadow-md sm:scale-125"
            />
          </div>
        </div>
      )}

      {/* CONTRÔLE VITESSE SEULEMENT */}
      <div
        className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 flex items-center z-20"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={changeSpeed}
          className="px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-mono font-bold text-white bg-black/70 hover:bg-black border border-white/25 transition-all shadow-sm cursor-pointer"
          title="Modifier la vitesse"
        >
          {playbackSpeed}x
        </button>
      </div>

      {/* BARRE DE PROGRESSION */}
      <div className="absolute bottom-0 left-0 right-0 h-1 sm:h-1.5 bg-white/20 w-full pointer-events-none z-20">
        <div
          className="h-full bg-white shadow-[0_0_10px_#ffffff] transition-[width] duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
