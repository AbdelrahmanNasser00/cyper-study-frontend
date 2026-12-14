import { useState, useRef, useEffect } from "react";
import ReactPlayer from "react-player";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Loader2,
  Maximize,
  Minimize,
  Volume2,
  VolumeX,
  CheckCircle2,
  AlertTriangle,
  FileText,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  formatDurationMinutes,
  formatPlayerSeconds,
} from "@/utils/courseHelpers";

const VideoPlayer = ({
  currentLesson,
  activeLesson,
  lessons = [],
  onNavigate,
  onMarkLessonCompleted,
  getCompletionState,
}) => {
  const playerRef = useRef(null);
  const playerWrapperRef = useRef(null);
  const controlsTimeoutRef = useRef(null);
  const completionThreshold = useRef(0.9);
  const hasTriggeredCompletion = useRef(false);

  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [seeking, setSeeking] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    hasTriggeredCompletion.current = false;
    setPlayed(0);
    setDuration(0);
    setIsReady(false);
    setVideoError(false);
    setPlaying(false);
    setShowControls(true);
  }, [activeLesson]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      playerWrapperRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.();
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    if (playing) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  };

  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, []);

  const handlePlayPause = () => {
    setPlaying((prev) => !prev);
    setShowControls(true);
  };

  const tryMarkCompletion = async (lessonId, showFeedback = false) => {
    if (!lessonId || isNavigating) return;
    hasTriggeredCompletion.current = true;
    const result = await onMarkLessonCompleted(lessonId);
    if (result?.success) {
      if (showFeedback) toast.success("Lesson marked as completed!");
    } else if (result?.reason !== "already_completed") {
      hasTriggeredCompletion.current = false;
      if (showFeedback) {
        toast.error(result?.error || "Could not save lesson completion");
      }
    }
  };

  const handleProgress = (state) => {
    if (!seeking && !isNavigating) {
      setPlayed(state.played);
      if (
        state.played >= completionThreshold.current &&
        state.played > 0.05 &&
        !hasTriggeredCompletion.current &&
        activeLesson &&
        !getCompletionState(activeLesson).completed
      ) {
        tryMarkCompletion(activeLesson);
      }
    }
  };

  const handlePlayerEnded = () => {
    setPlaying(false);
    setShowControls(true);
    if (!hasTriggeredCompletion.current && activeLesson && !isNavigating) {
      tryMarkCompletion(activeLesson, true);
    }
  };

  const handleSeekStart = () => {
    setSeeking(true);
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
  };

  const handleSeekChange = (e) => {
    setPlayed(parseFloat(e.target.value));
  };

  const handleSeekEnd = (e) => {
    const val = parseFloat(e.target.value);
    setSeeking(false);
    if (Number.isFinite(val)) {
      playerRef.current?.seekTo?.(val);
    }
  };

  const handleNavigation = (direction) => {
    setIsNavigating(true);
    setPlaying(false);
    setIsReady(false);
    setPlayed(0);
    setDuration(0);
    setShowControls(true);
    hasTriggeredCompletion.current = false;

    Promise.resolve(onNavigate(direction)).finally(() => {
      setTimeout(() => setIsNavigating(false), 100);
    });
  };

  const currentIndex = lessons.findIndex((l) => l.id === activeLesson);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < lessons.length - 1
      ? lessons[currentIndex + 1]
      : null;

  const completionState = activeLesson
    ? getCompletionState(activeLesson)
    : { completed: false, pending: false };

  const fallbackMetaDuration = formatDurationMinutes(currentLesson?.duration);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border bg-card shadow-sm overflow-hidden">
        {/* Video Viewport */}
        <div
          ref={playerWrapperRef}
          className="aspect-video bg-slate-950 relative group select-none"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            if (playing) setShowControls(false);
          }}
        >
          {currentLesson?.videoUrl && !videoError && (
            <ReactPlayer
              ref={playerRef}
              url={currentLesson.videoUrl}
              width="100%"
              height="100%"
              playing={playing}
              volume={volume}
              muted={muted}
              onReady={() => {
                setIsReady(true);
                setVideoError(false);
              }}
              onError={() => {
                setVideoError(true);
                setIsReady(false);
              }}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onProgress={handleProgress}
              onDuration={(d) => setDuration(d)}
              onEnded={handlePlayerEnded}
              config={{
                vimeo: { playerOptions: { controls: false } },
              }}
            />
          )}

          {!currentLesson?.videoUrl && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-300 p-6 text-center">
              <FileText className="size-10 text-cyan-400 mb-3 opacity-80" />
              <p className="font-semibold text-base">
                {currentLesson
                  ? "Reading / Notes Lesson (No Video Attached)"
                  : "Select a lesson from the curriculum to begin"}
              </p>
              {currentLesson && (
                <p className="text-xs text-slate-400 mt-1 max-w-md">
                  Review the lesson notes below and click &ldquo;Mark
                  Complete&rdquo; when you&apos;re ready to continue.
                </p>
              )}
            </div>
          )}

          {videoError && currentLesson?.videoUrl && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-200 p-6 text-center bg-slate-950">
              <AlertTriangle className="size-10 text-amber-400 mb-3" />
              <p className="font-semibold text-base mb-1">
                Video Stream Unavailable
              </p>
              <p className="text-xs text-slate-400 max-w-md mb-4">
                This video URL could not be loaded in the embedded player. You
                can open the source link directly or mark this lesson complete
                after reviewing the notes.
              </p>
              <a
                href={currentLesson.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-cyan-400 hover:underline"
              >
                Open Video Source in New Tab
              </a>
            </div>
          )}

          {!isReady && !videoError && currentLesson?.videoUrl && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-950/80">
              <Loader2 className="size-10 animate-spin text-cyan-400" />
              <span className="text-xs text-slate-300">Loading stream...</span>
            </div>
          )}

          {!playing && isReady && !videoError && (
            <button
              type="button"
              onClick={handlePlayPause}
              aria-label="Play video"
              className="absolute inset-0 flex items-center justify-center z-10 cursor-pointer"
            >
              <span className="size-16 rounded-full bg-primary/90 hover:bg-primary text-white flex items-center justify-center shadow-xl transition-transform hover:scale-105">
                <Play className="size-7 fill-current ml-0.5" />
              </span>
            </button>
          )}

          {(showControls || !playing) && isReady && !videoError && (
            <div
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-3 sm:p-4 z-20"
              onMouseMove={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="range"
                  min={0}
                  max={0.999999}
                  step="any"
                  value={played}
                  onMouseDown={handleSeekStart}
                  onTouchStart={handleSeekStart}
                  onChange={handleSeekChange}
                  onMouseUp={handleSeekEnd}
                  onTouchEnd={handleSeekEnd}
                  aria-label="Video progress"
                  className="flex-1 h-1.5 bg-white/30 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-400"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePlayPause}
                    className="text-white hover:text-cyan-400 transition-colors cursor-pointer"
                    aria-label={playing ? "Pause video" : "Play video"}
                  >
                    {playing ? (
                      <Pause className="size-5" />
                    ) : (
                      <Play className="size-5" />
                    )}
                  </button>
                  <span className="text-white text-xs font-mono tabular-nums">
                    {formatPlayerSeconds(duration * played)} /{" "}
                    {formatPlayerSeconds(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? "Unmute" : "Mute"}
                    className="text-white hover:text-cyan-400 cursor-pointer"
                  >
                    {muted || volume === 0 ? (
                      <VolumeX className="size-5" />
                    ) : (
                      <Volume2 className="size-5" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step="any"
                    value={muted ? 0 : volume}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      setVolume(val);
                      setMuted(val === 0);
                    }}
                    aria-label="Volume"
                    className="hidden sm:block w-20 h-1.5 bg-white/30 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-400"
                  />
                  <button
                    type="button"
                    onClick={toggleFullScreen}
                    aria-label={
                      isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
                    }
                    className="text-white hover:text-cyan-400 transition-colors cursor-pointer"
                  >
                    {isFullscreen ? (
                      <Minimize className="size-5" />
                    ) : (
                      <Maximize className="size-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Lesson Metadata & Controls */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span>
                  Lesson {currentIndex >= 0 ? currentIndex + 1 : "-"} of{" "}
                  {lessons.length}
                </span>
                {(duration > 0 || fallbackMetaDuration) && (
                  <>
                    <span>·</span>
                    <span>
                      {isReady && duration > 0
                        ? formatPlayerSeconds(duration)
                        : fallbackMetaDuration}
                    </span>
                  </>
                )}
              </div>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-foreground">
                {currentLesson ? currentLesson.title : "Select a lesson"}
              </h2>
            </div>

            {currentLesson && (
              <div className="shrink-0">
                {completionState.completed ? (
                  <Badge variant="success" className="px-3 py-1.5 text-xs">
                    <CheckCircle2 className="size-3.5" />
                    Completed
                  </Badge>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={completionState.pending}
                    onClick={() => tryMarkCompletion(activeLesson, true)}
                  >
                    <CheckCircle2 className="size-4 text-emerald-500" />
                    {completionState.pending ? "Saving..." : "Mark Complete"}
                  </Button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              disabled={!prevLesson || prevLesson.locked}
              onClick={() => handleNavigation("previous")}
            >
              <SkipBack className="size-4" />
              Previous
            </Button>

            <Button
              type="button"
              disabled={!nextLesson || nextLesson.locked}
              onClick={() => handleNavigation("next")}
            >
              Next Lesson
              <SkipForward className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Lesson Notes / Content */}
      {currentLesson?.content && (
        <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs">
          <h3 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
            <FileText className="size-5 text-primary" />
            Lesson Notes &amp; Resources
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
            {currentLesson.content}
          </p>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;
