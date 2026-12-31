"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play, VolumeX } from "lucide-react";
import { video } from "@/config/site";

const YOUTUBE = "https://www.youtube-nocookie.com";

/**
 * - `poster` : image fixe, rien n’est chargé.
 * - `muted`  : lecture automatique sans son, un clic active le son et reprend au début.
 * - `sound`  : lecture normale avec les commandes du lecteur.
 */
type Mode = "poster" | "muted" | "sound";

export function VideoPlayer() {
  const { source, poster, posterAlt, autoplay } = video;
  const [mode, setMode] = useState<Mode>("poster");
  /** Fixé au lancement, pour ne pas recharger le lecteur quand le son est activé. */
  const [startMuted, setStartMuted] = useState(false);
  const iframe = useRef<HTMLIFrameElement>(null);
  const file = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!autoplay || !source) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = requestAnimationFrame(() => {
      setStartMuted(true);
      setMode((current) => (current === "poster" ? "muted" : current));
    });
    return () => cancelAnimationFrame(frame);
  }, [autoplay, source]);

  function enableSound() {
    const send = (func: string, args: unknown[] = []) =>
      iframe.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), YOUTUBE);
    send("seekTo", [0, true]);
    send("unMute");
    send("setVolume", [100]);
    send("playVideo");
    if (file.current) {
      file.current.currentTime = 0;
      file.current.muted = false;
      void file.current.play();
    }
    setMode("sound");
  }

  const playing = mode !== "poster";
  const frame = "absolute inset-0 size-full";

  return (
    <div className="relative aspect-video overflow-hidden rounded-[1.25rem] bg-ink sm:rounded-[1.75rem]">
      <Image
        src={poster}
        alt={playing ? "" : posterAlt}
        fill
        preload
        fetchPriority="high"
        sizes="(min-width: 960px) 896px, 94vw"
        className="scale-[1.03] object-cover"
      />

      {playing && source?.kind === "youtube" && (
        <iframe
          ref={iframe}
          className={frame}
          src={`${YOUTUBE}/embed/${source.id}?autoplay=1&mute=${startMuted ? 1 : 0}&playsinline=1&enablejsapi=1&rel=0&hl=fr`}
          title="Vidéo de présentation du programme SAP MM"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      )}
      {playing && source?.kind === "file" && (
        <video
          ref={file}
          className={`${frame} bg-ink object-contain`}
          src={source.src}
          poster={poster}
          muted={mode === "muted"}
          controls={mode === "sound"}
          autoPlay
          playsInline
        />
      )}

      {mode === "muted" && (
        <button type="button" onClick={enableSound} className="group absolute inset-0 grid place-items-center">
          <span className="flex min-h-12 items-center gap-2.5 rounded-control bg-accent px-5 py-3 text-[0.9375rem] font-bold text-white shadow-float transition group-hover:bg-accent-deep sm:min-h-14 sm:px-7 sm:text-lg">
            <VolumeX aria-hidden className="size-5 sm:size-6" />
            Activer le son
          </span>
        </button>
      )}
      {!playing && source && (
        <button
          type="button"
          onClick={() => {
            setStartMuted(false);
            setMode("sound");
          }}
          aria-label="Lire la vidéo de présentation"
          className="group absolute inset-0 grid place-items-center bg-ink/15 transition-colors hover:bg-ink/25"
        >
          <span className="grid size-18 place-items-center rounded-full bg-white text-accent shadow-float transition-transform duration-300 group-hover:scale-108 sm:size-24">
            <Play aria-hidden fill="currentColor" className="ml-1 size-7 sm:size-9" />
          </span>
        </button>
      )}
      {!source && (
        <p className="absolute bottom-3 left-3 rounded-control bg-white px-4 py-2.5 text-sm font-bold text-ink sm:bottom-6 sm:left-6">
          Vidéo de présentation à venir
        </p>
      )}
    </div>
  );
}
