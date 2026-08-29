"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { formatVideoTimestamp, VIDEO_PROGRESS_CONFIG, type WatchedRange } from "@/lib/video/monitoring";

type Player = {
  playVideo: () => void; pauseVideo: () => void; seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number; getDuration: () => number; getPlayerState?: () => number;
  setVolume: (volume: number) => void; getVolume: () => number; mute: () => void; unMute: () => void;
  isMuted: () => boolean; setPlaybackRate: (rate: number) => void; getPlaybackRate: () => number;
  destroy?: () => void;
};
const RATES = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const icon = (path: string) => <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path d={path} /></svg>;

export default function KaigoYouTubePlayer({ videoId, youtubeId, title, initialPositionSeconds, isCompleted, onProgressSaveStateChange, onCompletionChange }: {
  videoId: string; youtubeId: string; title: string; initialPositionSeconds: number; isCompleted: boolean;
  onProgressSaveStateChange: (state: "idle" | "saving" | "saved" | "retrying" | "failed") => void;
  onCompletionChange: (completed: boolean) => void;
}) {
  const shellRef = useRef<HTMLDivElement>(null); const playerRef = useRef<Player | null>(null); const lastPosition = useRef(0);
  const rangesRef = useRef<WatchedRange[]>([]); const mutation = trpc.video.trackProgress.useMutation();
  const [ready, setReady] = useState(false); const [playing, setPlaying] = useState(false); const [buffering, setBuffering] = useState(true);
  const [current, setCurrent] = useState(0); const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(() => { if (typeof window === "undefined") return 100; const value = Number(localStorage.getItem("kaigolearn:video:volume")); return value >= 0 && value <= 100 ? value : 100; });
  const [muted, setMuted] = useState(() => typeof window !== "undefined" && localStorage.getItem("kaigolearn:video:muted") === "true");
  const [rate, setRate] = useState(() => { if (typeof window === "undefined") return 1; const value = Number(localStorage.getItem("kaigolearn:video:rate")); return RATES.includes(value) ? value : 1; }); const [controlsVisible, setControlsVisible] = useState(true);
  const [speedOpen, setSpeedOpen] = useState(false); const [loop, setLoop] = useState<{ a: number; b?: number } | null>(null);
  const [error, setError] = useState(false); const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const save = useCallback((eventType: "start" | "play" | "pause" | "heartbeat" | "seek" | "ended") => {
    const p = playerRef.current; if (!p) return;
    const position = Math.max(0, p.getCurrentTime() || 0); const length = Math.max(0, p.getDuration() || duration);
    onProgressSaveStateChange("saving");
    mutation.mutate({ videoId, eventType, positionSeconds: position, durationSeconds: length, isVisible: document.visibilityState === "visible", watchedRanges: rangesRef.current }, {
      onSuccess: (result) => { onProgressSaveStateChange("saved"); onCompletionChange(Boolean(result.progress?.isCompleted)); }, onError: () => onProgressSaveStateChange("failed"),
    });
  }, [duration, mutation, onCompletionChange, onProgressSaveStateChange, videoId]);

  const reveal = useCallback(() => { setControlsVisible(true); if (hideTimer.current) clearTimeout(hideTimer.current); if (playing) hideTimer.current = setTimeout(() => setControlsVisible(false), 3500); }, [playing]);
  const seek = useCallback((delta: number) => { const p = playerRef.current; if (!p) return; p.seekTo(Math.max(0, Math.min(duration || p.getDuration(), p.getCurrentTime() + delta)), true); reveal(); save("seek"); }, [duration, reveal, save]);
  const togglePlay = useCallback(() => { const p = playerRef.current; if (!p) return; if (playing) p.pauseVideo(); else p.playVideo(); reveal(); }, [playing, reveal]);

  useEffect(() => {
    let cancelled = false;
    const load = () => new Promise<void>((resolve, reject) => { if (window.YT?.Player) return resolve(); const timeout = setTimeout(() => reject(new Error("timeout")), VIDEO_PROGRESS_CONFIG.youtubeApiTimeoutMs); const previous = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { clearTimeout(timeout); previous?.(); resolve(); }; if (!document.querySelector("script[src='https://www.youtube.com/iframe_api']")) { const script = document.createElement("script"); script.src = "https://www.youtube.com/iframe_api"; script.onerror = () => reject(new Error("load")); document.body.appendChild(script); } });
    load().then(() => { if (cancelled || !window.YT) return; const api = window.YT; playerRef.current = new api.Player(`kaigo-youtube-${videoId}`, { videoId: youtubeId, playerVars: { rel: 0, modestbranding: 1, controls: 0, disablekb: 1, playsinline: 1 }, events: {
      onReady: () => { if (!playerRef.current) return; setReady(true); setBuffering(false); setDuration(playerRef.current.getDuration()); playerRef.current.setVolume(volume); playerRef.current.setPlaybackRate(rate); if (!isCompleted && initialPositionSeconds > 5) playerRef.current.seekTo(initialPositionSeconds, true); save("start"); },
      onStateChange: (event) => { const state = event.data; setPlaying(state === api.PlayerState.PLAYING); setBuffering(api.PlayerState.BUFFERING !== undefined && state === api.PlayerState.BUFFERING); if (state === api.PlayerState.PLAYING) save("play"); if (state === api.PlayerState.PAUSED) save("pause"); if (state === api.PlayerState.ENDED) save("ended"); reveal(); },
    } }); }).catch(() => { if (!cancelled) setError(true); });
    return () => { cancelled = true; if (hideTimer.current) clearTimeout(hideTimer.current); save("pause"); playerRef.current?.destroy?.(); playerRef.current = null; };
  // Provider lifecycle intentionally resets when the video identity changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId, youtubeId]);
  useEffect(() => {
    if (!playing) return; const timer = setInterval(() => { const p = playerRef.current; if (!p) return; const now = p.getCurrentTime(); setCurrent(now); setDuration(p.getDuration()); if (now > lastPosition.current && now - lastPosition.current < 2) rangesRef.current = [...rangesRef.current, [lastPosition.current, now]]; lastPosition.current = now; if (loop?.b !== undefined && now >= loop.b) p.seekTo(loop.a, true); }, 250); const heartbeat = setInterval(() => save("heartbeat"), VIDEO_PROGRESS_CONFIG.heartbeatSeconds * 1000); return () => { clearInterval(timer); clearInterval(heartbeat); };
  }, [loop, playing, save]);
  useEffect(() => { const onPageHide = () => save("pause"); window.addEventListener("pagehide", onPageHide); return () => window.removeEventListener("pagehide", onPageHide); }, [save]);
  useEffect(() => { const handler = (event: KeyboardEvent) => { const target = event.target as HTMLElement; if (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) || target.isContentEditable) return; const key = event.key.toLowerCase(); if (![" ", "k", "arrowleft", "arrowright", "j", "l", "m", "f", "p", "arrowup", "arrowdown", "escape"].includes(key)) return; event.preventDefault(); if (key === " " || key === "k") togglePlay(); else if (["arrowleft", "j"].includes(key)) seek(-10); else if (["arrowright", "l"].includes(key)) seek(10); else if (key === "m") { const p = playerRef.current; if (!p) return; muted || p.mute(); if (muted) p.unMute(); setMuted(!muted); } else if (key === "f") shellRef.current?.requestFullscreen?.(); else if (key === "arrowup" || key === "arrowdown") { const next = Math.max(0, Math.min(100, volume + (key === "arrowup" ? 5 : -5))); setVolume(next); playerRef.current?.setVolume(next); localStorage.setItem("kaigolearn:video:volume", String(next)); } else if (key === "escape") setSpeedOpen(false); }; window.addEventListener("keydown", handler); return () => window.removeEventListener("keydown", handler); }, [muted, seek, togglePlay, volume]);
  const button = "flex min-h-11 min-w-11 items-center justify-center rounded-xl text-white/90 transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] active:scale-95";
  if (error) return <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-2xl bg-[#0c1827] px-6 text-center text-white"><p className="text-sm font-bold">Pemutar video gagal dimuat.</p><button className="rounded-xl bg-[#F97316] px-4 py-2 text-xs font-black" onClick={() => location.reload()}>Coba lagi</button></div>;
  return <div ref={shellRef} className="group relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0c1827] shadow-[0_20px_60px_rgba(12,24,39,0.25)]" onClick={(event) => { if (event.target === event.currentTarget) togglePlay(); }} onMouseMove={reveal} onTouchStart={reveal} onDoubleClick={() => document.fullscreenElement ? document.exitFullscreen() : shellRef.current?.requestFullscreen?.()} onKeyDown={(event) => { if (event.key === "Enter") togglePlay(); }} tabIndex={0} role="region" aria-label={`Pemutar video: ${title}`}>
    {!ready && <img src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover" />}
    <div id={`kaigo-youtube-${videoId}`} className="pointer-events-none h-full w-full" title={title} />
    {buffering && <div className="absolute inset-0 flex items-center justify-center"><span className="h-9 w-9 animate-spin rounded-full border-2 border-white/30 border-t-white" role="status" aria-label="Memuat video" /></div>}
    <div className="absolute inset-0 flex items-center justify-center"><button type="button" aria-label={playing ? "Jeda video" : "Putar video"} className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F97316] text-white shadow-xl transition hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70" onClick={togglePlay}>{playing ? icon("M6 4h4v16H6zM14 4h4v16h-4z") : icon("M8 5v14l11-7z")}</button></div>
    <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08111e] via-[#08111e]/85 to-transparent px-3 pb-[calc(0.6rem+env(safe-area-inset-bottom))] pt-12 transition-opacity ${controlsVisible || !playing ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} onMouseEnter={() => setControlsVisible(true)}>
      <input aria-label="Posisi video" type="range" min={0} max={duration || 0} step={0.1} value={Math.min(current, duration || 0)} onChange={(e) => { const next = Number(e.target.value); playerRef.current?.seekTo(next, true); setCurrent(next); save("seek"); }} className="mb-2 h-1.5 w-full accent-[#F97316]" />
      <div className="flex flex-wrap items-center gap-1"><button type="button" className={button} onClick={togglePlay} aria-label={playing ? "Jeda video" : "Putar video"}>{playing ? icon("M6 4h4v16H6zM14 4h4v16h-4z") : icon("M8 5v14l11-7z")}</button><button type="button" className={button} onClick={() => seek(-10)} aria-label="Mundur 10 detik" title="Mundur 10 detik">{icon("M4 12a8 8 0 1 0 2.3-5.6L4 8.7M4 4v4.7h4.7")}</button><button type="button" className={button} onClick={() => seek(10)} aria-label="Maju 10 detik" title="Maju 10 detik">{icon("M20 12a8 8 0 1 1-2.3-5.6L20 8.7M20 4v4.7h-4.7")}</button><span className="px-2 text-xs font-bold tabular-nums text-white" aria-live="off">{formatVideoTimestamp(current)} / {formatVideoTimestamp(duration)}</span><button type="button" className={button} onClick={() => { const next = !muted; setMuted(next); next ? playerRef.current?.mute() : playerRef.current?.unMute(); localStorage.setItem("kaigolearn:video:muted", String(next)); }} aria-label={muted ? "Nyalakan suara" : "Bisukan suara"}>{icon(muted ? "M12 5v14M5 9h4l5-4v14l-5-4H5zM18 9l4 6M22 9l-4 6" : "M12 5v14M5 9h4l5-4v14l-5 4H5z")}</button><input aria-label="Volume" type="range" min={0} max={100} value={volume} onChange={(e) => { const next = Number(e.target.value); setVolume(next); setMuted(next === 0); playerRef.current?.setVolume(next); localStorage.setItem("kaigolearn:video:volume", String(next)); }} className="hidden w-20 accent-[#F97316] sm:block" /><div className="relative"><button type="button" className={`${button} px-2 text-xs font-black`} onClick={() => setSpeedOpen(!speedOpen)} aria-label={`Kecepatan ${rate} kali`} aria-expanded={speedOpen}>{rate}×</button>{speedOpen && <div className="absolute bottom-12 right-0 z-10 rounded-xl bg-white p-1 text-slate-800 shadow-xl" role="menu">{RATES.map((option) => <button key={option} type="button" role="menuitemradio" aria-checked={rate === option} className="flex w-24 items-center justify-between rounded-lg px-3 py-2 text-xs font-bold hover:bg-orange-50" onClick={() => { setRate(option); playerRef.current?.setPlaybackRate(option); localStorage.setItem("kaigolearn:video:rate", String(option)); setSpeedOpen(false); }}>{option}× {rate === option && "✓"}</button>)}</div>}</div><button type="button" className={button} onClick={() => { if (!loop) setLoop({ a: current }); else if (loop.b === undefined) setLoop({ ...loop, b: Math.max(current, loop.a + 0.5) }); else setLoop(null); }} aria-label={!loop ? "Tetapkan titik A untuk loop" : loop.b === undefined ? "Tetapkan titik B untuk loop" : "Hapus loop A B"} title="Loop bagian A–B">{loop ? `A ${formatVideoTimestamp(loop.a)}${loop.b ? `–${formatVideoTimestamp(loop.b)}` : ""}` : "A–B"}</button><button type="button" className={button} onClick={() => seek(-5)} aria-label="Ulang 5 detik" title="Ulang 5 detik">↶5</button><button type="button" className={`${button} ml-auto`} onClick={() => document.fullscreenElement ? document.exitFullscreen() : shellRef.current?.requestFullscreen?.()} aria-label="Masuk atau keluar fullscreen" title="Fullscreen">{icon("M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3")}</button></div>
    </div>
  </div>;
}
