import { forwardRef, Ref, useEffect, useMemo, useState } from "react";
import { Play } from "lucide-react";
import { getYoutubeEmbedUrl } from "./videoUtils";

type VideoPreviewProps = {
  url?: string;
  file?: File | null;
  title?: string;
  className?: string;
  controlsList?: string;
  iframeRef?: Ref<HTMLIFrameElement>;
  onEnded?: () => void;
  poster?: string;
  autoLoad?: boolean;
  /** Faint text drawn over the playing video (the learner's email), to discourage recording. */
  watermark?: string;
};

const SPOTS = [
  "left-[6%] top-[8%]",
  "right-[6%] top-[22%]",
  "left-[30%] top-[45%]",
  "right-[10%] bottom-[18%]",
  "left-[8%] bottom-[10%]",
];

/** Moves every few seconds so it cannot simply be cropped out of a recording. */
function Watermark({ text }: { text: string }) {
  const [spot, setSpot] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setSpot((s) => (s + 1) % SPOTS.length), 7000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 select-none whitespace-nowrap text-[11px] font-semibold text-white/35 sm:text-sm ${SPOTS[spot]}`}
      style={{ textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}
    >
      {text}
    </span>
  );
}

const VideoPreview = forwardRef<HTMLVideoElement, VideoPreviewProps>(
  (
    { url = "", file = null, title, className, controlsList, iframeRef, onEnded, poster, autoLoad = false, watermark },
    ref,
  ) => {
    const [objectUrl, setObjectUrl] = useState("");
    const [failed, setFailed] = useState(false);
    const [loaded, setLoaded] = useState(autoLoad);

    useEffect(() => {
      if (!file) {
        setObjectUrl("");
        return;
      }

      const nextUrl = URL.createObjectURL(file);
      setObjectUrl(nextUrl);
      return () => URL.revokeObjectURL(nextUrl);
    }, [file]);

    const source = objectUrl || url.trim();
    const embedUrl = useMemo(() => (source ? getYoutubeEmbedUrl(source) : null), [source]);

    useEffect(() => {
      setFailed(false);
      // An uploaded file (blob) or a fresh source should always start unloaded again.
      setLoaded(autoLoad);
    }, [source, autoLoad]);

    if (!source) return null;

    const resolvedClassName = className || "w-full rounded-lg aspect-video bg-black";

    if (!loaded) {
      return (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className={`${resolvedClassName} relative group overflow-hidden bg-black flex items-center justify-center`}
          aria-label={`Play ${title || "video"}`}
        >
          {poster && (
            <img
              src={poster}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
            />
          )}
          <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#151517]/90 group-hover:bg-[#151517] transition-colors">
            <Play className="h-7 w-7 text-white fill-black translate-x-0.5" />
          </span>
        </button>
      );
    }

    if (embedUrl) {
      return (
        <div className="relative" onContextMenu={(e) => watermark && e.preventDefault()}>
        {watermark && <Watermark text={watermark} />}
        <iframe
          ref={iframeRef}
          src={`${embedUrl}?enablejsapi=1&autoplay=1`}
          title={title || "Video preview"}
          className={className || "w-full rounded-lg aspect-video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        </div>
      );
    }

    return (
      <div className="space-y-2">
        <div className="relative" onContextMenu={(e) => watermark && e.preventDefault()}>
        {watermark && <Watermark text={watermark} />}
        <video
          ref={ref}
          key={source}
          src={source}
          className={resolvedClassName}
          controls
          autoPlay
          controlsList={controlsList}
          disablePictureInPicture={Boolean(watermark)}
          onError={() => setFailed(true)}
          onEnded={onEnded}
        >
          <track kind="captions" />
          Your browser does not support the video tag.
        </video>
        </div>
        {failed && !watermark && (
          <p className="text-xs text-destructive">
            This video could not be loaded in the browser.{" "}
            <a href={source} target="_blank" rel="noreferrer" className="underline">
              Open the file directly
            </a>
            .
          </p>
        )}
      </div>
    );
  },
);

VideoPreview.displayName = "VideoPreview";

export default VideoPreview;
