"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { trpc } from "@/lib/trpc/client";
import { formatVideoTimestamp, mergeWatchedRanges, VIDEO_PROGRESS_CONFIG, type WatchedRange } from "@/lib/video/monitoring";

type Player = {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState?: () => number;
  setVolume: (volume: number) => void;
  getVolume: () => number;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setPlaybackRate: (rate: number) => void;
  getPlaybackRate: () => number;
  getAvailablePlaybackRates?: () => number[];
  destroy?: () => void;
};
type ProgressEvent = "start" | "play" | "pause" | "heartbeat" | "seek" | "ended";
type SaveState = "idle" | "saving" | "saved" | "retrying" | "failed";
const RATES = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const HIDE_DELAY = 3500;
const BUTTON = "flex min-h-11 min-w-10 shrink-0 items-center justify-center rounded-lg text-white/90 transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] disabled:opacity-40 max-[360px]:min-w-9 sm:min-w-11";
const icon = (path: string) => <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><path d={path} /></svg>;

function readPreference(key: string) {
  if (typeof window === "undefined") return null;
  try { return localStorage.getItem(`kaigolearn:video:${key}`); } catch { return null; }
}

function storePreference(key: string, value: string | number | boolean) {
  try { localStorage.setItem(`kaigolearn:video:${key}`, String(value)); } catch { /* Playback also works when browser storage is unavailable. */ }
}

export default function KaigoYouTubePlayer({ videoId, youtubeId, title, initialPositionSeconds, isCompleted, onProgressSaveStateChange, onCompletionChange }: {
  videoId: string;
  youtubeId: string;
  title: string;
  initialPositionSeconds: number;
  isCompleted: boolean;
  onProgressSaveStateChange: (state: SaveState) => void;
  onCompletionChange: (completed: boolean) => void;
}) {
  const shellRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Player | null>(null);
  const lastPosition = useRef(0);
  const rangesRef = useRef<WatchedRange[]>([]);
  const playingRef = useRef(false);
  const menuOpenRef = useRef(false);
  const interactingRef = useRef(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mutation = trpc.video.trackProgress.useMutation();
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(true);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(() => {
    const stored = readPreference("volume");
    const value = stored === null ? 100 : Number(stored);
    return Number.isFinite(value) && value >= 0 && value <= 100 ? value : 100;
  });
  const [muted, setMuted] = useState(() => readPreference("muted") === "true");
  const [rate, setRate] = useState(() => {
    const value = Number(readPreference("rate"));
    return RATES.includes(value) ? value : 1;
  });
  const [availableRates, setAvailableRates] = useState(RATES);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [speedOpen, setSpeedOpen] = useState(false);
  const [loop, setLoop] = useState<{ a: number; b?: number } | null>(null);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState(false);
  const fullscreen = nativeFullscreen || expanded;

  const save = useCallback((eventType: ProgressEvent, positionOverride?: number) => {
    const player = playerRef.current;
    if (!player) return;
    const position = Math.max(0, positionOverride ?? player.getCurrentTime() ?? 0);
    const length = Math.max(0, player.getDuration() || 0);
    onProgressSaveStateChange("saving");
    mutation.mutate({ videoId, eventType, positionSeconds: position, durationSeconds: length, isVisible: document.visibilityState === "visible", watchedRanges: rangesRef.current }, {
      onSuccess: (result) => { onProgressSaveStateChange("saved"); onCompletionChange(Boolean(result.progress?.isCompleted)); },
      onError: () => onProgressSaveStateChange("failed"),
    });
  }, [mutation, onCompletionChange, onProgressSaveStateChange, videoId]);
  // YouTube keeps its event callbacks for the lifetime of the iframe.
  const saveRef = useRef(save);
  useEffect(() => { saveRef.current = save; }, [save]);

  const clearHideTimer = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = null;
  }, []);

  const scheduleHide = useCallback(() => {
    clearHideTimer();
    if (playingRef.current && !menuOpenRef.current && !interactingRef.current) {
      hideTimer.current = setTimeout(() => {
        if (!shellRef.current?.querySelector(":focus-visible") && !menuOpenRef.current && !interactingRef.current) setControlsVisible(false);
      }, HIDE_DELAY);
    }
  }, [clearHideTimer]);

  const reveal = useCallback(() => {
    setControlsVisible(true);
    scheduleHide();
  }, [scheduleHide]);

  const closeMenu = useCallback(() => {
    menuOpenRef.current = false;
    setSpeedOpen(false);
    reveal();
  }, [reveal]);

  const seekTo = useCallback((position: number) => {
    const player = playerRef.current;
    if (!player) return;
    const next = Math.max(0, Math.min(player.getDuration(), position));
    player.seekTo(next, true);
    lastPosition.current = next;
    setCurrent(next);
    reveal();
    saveRef.current("seek", next);
  }, [reveal]);

  const seek = useCallback((delta: number) => {
    const player = playerRef.current;
    if (player) seekTo(player.getCurrentTime() + delta);
  }, [seekTo]);

  const togglePlay = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    if (playingRef.current) player.pauseVideo(); else player.playVideo();
    reveal();
  }, [reveal]);

  const toggleMute = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    const next = !muted;
    if (next) player.mute(); else {
      player.unMute();
      if (volume === 0) {
        player.setVolume(100);
        setVolume(100);
        storePreference("volume", 100);
      }
    }
    setMuted(next);
    storePreference("muted", next);
    reveal();
  }, [muted, reveal, volume]);

  const changeVolume = useCallback((next: number) => {
    const player = playerRef.current;
    if (!player) return;
    player.setVolume(next);
    if (next === 0) player.mute(); else player.unMute();
    setVolume(next);
    setMuted(next === 0);
    storePreference("volume", next);
    storePreference("muted", next === 0);
    reveal();
  }, [reveal]);

  const toggleFullscreen = useCallback(async () => {
    const shell = shellRef.current;
    if (!shell) return;
    closeMenu();
    if (expanded) { setExpanded(false); return; }
    try {
      if (document.fullscreenElement === shell) {
        await document.exitFullscreen();
      } else if (shell.requestFullscreen) {
        await shell.requestFullscreen();
      } else {
        setExpanded(true);
      }
    } catch {
      // iPhone Safari and restricted embeds can reject or omit the Fullscreen API.
      setExpanded(true);
    }
  }, [closeMenu, expanded]);

  useEffect(() => {
    const syncFullscreen = () => { setNativeFullscreen(document.fullscreenElement === shellRef.current); reveal(); };
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, [reveal]);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [expanded]);

  useEffect(() => {
    let cancelled = false;
    let apiTimeout: ReturnType<typeof setTimeout> | undefined;
    const load = () => new Promise<void>((resolve, reject) => {
      if (window.YT?.Player) return resolve();
      apiTimeout = setTimeout(() => reject(new Error("timeout")), VIDEO_PROGRESS_CONFIG.youtubeApiTimeoutMs);
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { clearTimeout(apiTimeout); previous?.(); resolve(); };
      if (!document.querySelector("script[src='https://www.youtube.com/iframe_api']")) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.onerror = () => { clearTimeout(apiTimeout); reject(new Error("load")); };
        document.body.appendChild(script);
      }
    });
    load().then(() => {
      if (cancelled || !window.YT) return;
      const api = window.YT;
      playerRef.current = new api.Player(`kaigo-youtube-${videoId}`, {
        videoId: youtubeId,
        playerVars: { rel: 0, controls: 0, disablekb: 1, playsinline: 1 },
        events: {
          onReady: () => {
            const player = playerRef.current;
            if (cancelled || !player) return;
            setReady(true);
            setBuffering(false);
            setDuration(player.getDuration());
            player.setVolume(volume);
            if (muted || volume === 0) player.mute(); else player.unMute();
            setMuted(muted || volume === 0);
            const rates = player.getAvailablePlaybackRates?.() ?? RATES;
            setAvailableRates(rates.length ? rates : [1]);
            player.setPlaybackRate(rates.includes(rate) ? rate : 1);
            setRate(player.getPlaybackRate());
            if (!isCompleted && initialPositionSeconds > 5) {
              player.seekTo(initialPositionSeconds, true);
              lastPosition.current = initialPositionSeconds;
              setCurrent(initialPositionSeconds);
            }
            saveRef.current("start");
          },
          onStateChange: (event) => {
            if (cancelled) return;
            const state = event.data;
            const isPlaying = state === api.PlayerState.PLAYING;
            playingRef.current = isPlaying;
            setPlaying(isPlaying);
            setBuffering(state === api.PlayerState.BUFFERING);
            if (isPlaying) saveRef.current("play");
            if (state === api.PlayerState.PAUSED) saveRef.current("pause");
            if (state === api.PlayerState.ENDED) saveRef.current("ended");
            reveal();
          },
          onPlaybackRateChange: (event) => {
            if (cancelled) return;
            setRate(event.data);
            storePreference("rate", event.data);
          },
          onError: () => { if (!cancelled) setError(true); },
        },
      });
    }).catch(() => { if (!cancelled) setError(true); });
    return () => {
      cancelled = true;
      clearTimeout(apiTimeout);
      clearHideTimer();
      saveRef.current("pause");
      playerRef.current?.destroy?.();
      playerRef.current = null;
    };
    // Preferences and resume position are applied only when creating this video.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId, youtubeId, clearHideTimer, reveal]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      const now = player.getCurrentTime();
      setCurrent(now);
      setDuration(player.getDuration());
      if (document.visibilityState === "visible" && now > lastPosition.current && now - lastPosition.current < 2) {
        rangesRef.current = mergeWatchedRanges([...rangesRef.current, [lastPosition.current, now]], player.getDuration());
      }
      lastPosition.current = now;
      if (loop?.b !== undefined && now >= loop.b) seekTo(loop.a);
    }, 250);
    const heartbeat = setInterval(() => saveRef.current("heartbeat"), VIDEO_PROGRESS_CONFIG.heartbeatSeconds * 1000);
    return () => { clearInterval(timer); clearInterval(heartbeat); };
  }, [loop, playing, seekTo]);

  useEffect(() => {
    const onPageHide = () => saveRef.current("pause");
    window.addEventListener("pagehide", onPageHide);
    return () => window.removeEventListener("pagehide", onPageHide);
  }, []);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.altKey || event.ctrlKey || event.metaKey || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) || target.isContentEditable) return;
      const key = event.key.toLowerCase();
      if (key === "escape") { closeMenu(); setExpanded(false); return; }
      // Keep native Enter/Space activation on focused control buttons.
      if ((key === " " || key === "enter") && target.closest("button")) return;
      if (![" ", "k", "arrowleft", "arrowright", "j", "l", "m", "f", "arrowup", "arrowdown"].includes(key)) return;
      event.preventDefault();
      if (key === " " || key === "k") togglePlay();
      else if (["arrowleft", "j"].includes(key)) seek(-10);
      else if (["arrowright", "l"].includes(key)) seek(10);
      else if (key === "m") toggleMute();
      else if (key === "f") void toggleFullscreen();
      else changeVolume(Math.max(0, Math.min(100, volume + (key === "arrowup" ? 5 : -5))));
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [changeVolume, closeMenu, seek, toggleFullscreen, toggleMute, togglePlay, volume]);

  const toggleLoop = () => {
    const position = playerRef.current?.getCurrentTime() ?? current;
    if (!loop) setLoop({ a: position });
    else if (loop.b === undefined) setLoop({ ...loop, b: Math.min(duration, Math.max(position, loop.a + 0.5)) });
    else setLoop(null);
    reveal();
  };

  const soundIcon = icon(muted ? "M5 9h4l5-4v14l-5-4H5zM18 9l4 6M22 9l-4 6" : "M5 9h4l5-4v14l-5-4H5zM18 8a6 6 0 0 1 0 8M17 11a2 2 0 0 1 0 2");
  const controlsShown = controlsVisible || !playing || speedOpen;

  if (error) return <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-2xl bg-[#0c1827] px-6 text-center text-white"><p className="text-sm font-bold">Pemutar video gagal dimuat.</p><button className="rounded-xl bg-[#F97316] px-4 py-2 text-xs font-black" onClick={() => location.reload()}>Coba lagi</button></div>;

  return <>
    {expanded && <div className="aspect-video w-full" aria-hidden="true" />}
    <div
      ref={shellRef}
      data-fullscreen={fullscreen}
      className={`${expanded ? "fixed inset-0 z-[200] h-[100dvh] w-screen" : "relative aspect-video w-full"} ${fullscreen ? "rounded-none" : "rounded-2xl"} overflow-hidden bg-[#0c1827] shadow-[0_20px_60px_rgba(12,24,39,0.25)]`}
      onPointerMove={(event) => { if (event.pointerType === "mouse") reveal(); }}
      onKeyDown={(event) => { if (event.key === "Enter" && event.target === event.currentTarget) togglePlay(); }}
      tabIndex={0}
      role="region"
      aria-label={`Pemutar video: ${title}`}
    >
      {!ready && <Image src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`} alt="" fill sizes="(max-width: 1023px) 100vw, 900px" className="object-cover" />}
      <div className="pointer-events-none absolute inset-0 [&_iframe]:h-full [&_iframe]:w-full"><div id={`kaigo-youtube-${videoId}`} title={title} /></div>
      <button
        type="button"
        className="absolute inset-0 h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F97316]"
        aria-label={playing && controlsShown ? "Sembunyikan kontrol video" : "Tampilkan kontrol video"}
        disabled={!ready}
        onClick={() => {
          if (!playingRef.current) togglePlay();
          else if (controlsShown && !menuOpenRef.current) { clearHideTimer(); setControlsVisible(false); }
          else { closeMenu(); reveal(); }
        }}
        onDoubleClick={() => void toggleFullscreen()}
      />
      {buffering && <div className="pointer-events-none absolute inset-0 flex items-center justify-center"><span className="h-9 w-9 animate-spin rounded-full border-2 border-white/30 border-t-white" role="status" aria-label="Memuat video" /></div>}
      {ready && !playing && !buffering && <div className="pointer-events-none absolute inset-0 flex items-center justify-center"><button type="button" aria-label="Putar video" className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F97316] text-white shadow-xl transition hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70 sm:h-16 sm:w-16" onClick={togglePlay}>{icon("M8 5v14l11-7z")}</button></div>}
      <div
        data-testid="video-controls"
        inert={!controlsShown}
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08111e] via-[#08111e]/80 to-transparent px-1.5 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-5 transition-opacity duration-200 sm:px-3 ${controlsShown ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onFocusCapture={reveal}
        onBlurCapture={scheduleHide}
        onPointerDown={() => { interactingRef.current = true; reveal(); }}
        onPointerUp={() => { interactingRef.current = false; reveal(); }}
        onPointerCancel={() => { interactingRef.current = false; reveal(); }}
      >
        <input aria-label="Posisi video" disabled={!ready} type="range" min={0} max={duration || 0} step={0.1} value={Math.min(current, duration || 0)} onChange={(event) => seekTo(Number(event.target.value))} className="block h-4 w-full cursor-pointer accent-[#F97316]" />
        <div className="flex items-center gap-0 sm:gap-1">
          <button type="button" disabled={!ready} className={BUTTON} onClick={togglePlay} aria-label={playing ? "Jeda video" : "Putar video"}>{playing ? icon("M6 4h4v16H6zM14 4h4v16h-4z") : icon("M8 5v14l11-7z")}</button>
          <button type="button" disabled={!ready} className={BUTTON} onClick={() => seek(-10)} aria-label="Mundur 10 detik" title="Mundur 10 detik">{icon("M4 12a8 8 0 1 0 2.3-5.6L4 8.7M4 4v4.7h4.7")}</button>
          <button type="button" disabled={!ready} className={BUTTON} onClick={() => seek(10)} aria-label="Maju 10 detik" title="Maju 10 detik">{icon("M20 12a8 8 0 1 1-2.3-5.6L20 8.7M20 4v4.7h-4.7")}</button>
          <span className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap px-1 text-[10px] font-bold tabular-nums text-white max-[360px]:text-[9px] sm:px-2 sm:text-xs" aria-live="off">{formatVideoTimestamp(current)} / {formatVideoTimestamp(duration)}</span>
          <button type="button" disabled={!ready} className={BUTTON} onClick={toggleMute} aria-label={muted ? "Nyalakan suara" : "Bisukan suara"}>{soundIcon}</button>
          <input aria-label="Volume" disabled={!ready} type="range" min={0} max={100} value={volume} onChange={(event) => changeVolume(Number(event.target.value))} className="hidden w-16 accent-[#F97316] sm:block" />
          <button type="button" disabled={!ready} className={`${BUTTON} ml-auto text-xs font-black`} onClick={() => { menuOpenRef.current = !speedOpen; setSpeedOpen(!speedOpen); reveal(); }} aria-label={`Kecepatan ${rate} kali`} aria-expanded={speedOpen} aria-haspopup="menu" title="Kecepatan dan pengaturan video">{rate}×</button>
          <button type="button" className={BUTTON} onClick={() => void toggleFullscreen()} aria-label={fullscreen ? "Keluar fullscreen" : "Masuk fullscreen"} title={fullscreen ? "Keluar fullscreen" : "Fullscreen"}>{fullscreen ? icon("M3 8h5V3M21 8h-5V3M3 16h5v5M21 16h-5v5") : icon("M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3")}</button>
        </div>
      </div>
      {speedOpen && <div className="absolute bottom-[4.5rem] right-2 top-2 z-10 w-60 overflow-y-auto overscroll-contain rounded-xl bg-[#0c1827]/95 p-2 text-white shadow-xl" role="menu" aria-label="Pengaturan video">
        <p className="px-3 py-1 text-xs font-bold text-white/60">Kecepatan</p>
        <div className="grid grid-cols-2 gap-1">
          {availableRates.map((option) => <button key={option} type="button" role="menuitemradio" aria-checked={rate === option} className="min-h-11 rounded-lg px-3 text-sm font-bold hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-[#F97316]" onClick={() => { const player = playerRef.current; if (player) { player.setPlaybackRate(option); setRate(player.getPlaybackRate()); storePreference("rate", player.getPlaybackRate()); } closeMenu(); }}>{option}×{rate === option && <span aria-hidden="true"> ✓</span>}</button>)}
        </div>
        <button type="button" className={`${BUTTON} w-full justify-start px-3 text-xs font-bold`} onClick={toggleLoop} aria-label={!loop ? "Tetapkan titik A untuk loop" : loop.b === undefined ? "Tetapkan titik B untuk loop" : "Hapus loop A B"}>{loop ? `A ${formatVideoTimestamp(loop.a)}${loop.b !== undefined ? `–B ${formatVideoTimestamp(loop.b)}` : " · Tetapkan B"}` : "Ulang bagian A–B"}</button>
        <button type="button" className={`${BUTTON} w-full justify-start px-3 text-xs font-bold`} onClick={() => { seek(-5); closeMenu(); }} aria-label="Ulang 5 detik">Ulang 5 detik</button>
      </div>}
    </div>
  </>;
}
