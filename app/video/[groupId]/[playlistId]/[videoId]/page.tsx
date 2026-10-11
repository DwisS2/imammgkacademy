"use client";

import { use, useState, useRef, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { trpc } from "@/lib/trpc/client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { formatVideoDuration, formatVideoTimestamp, VIDEO_PROGRESS_CONFIG } from "@/lib/video/monitoring";
import { hasUnreadStudentReply } from "@/lib/video/student-ui";
import KaigoYouTubePlayer from "@/components/video/KaigoYouTubePlayer";

type SideTab = "notes" | "comments" | "pdf";
type ProgressSaveState = "idle" | "saving" | "saved" | "retrying" | "failed";
type ProgressEventType = "start" | "play" | "pause" | "heartbeat" | "seek" | "ended";
type VideoCommentItem = {
  id: string;
  content: string;
  adminReply: string | null;
  adminRepliedAt: Date | string | null;
  replyUpdatedAt: Date | string | null;
  studentReplyReadAt: Date | string | null;
  createdAt: Date | string;
  isOwn: boolean;
  userName: string | null;
};
type CommentsCursor = { createdAt: Date | string; id: string } | null;

type YouTubePlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState?: () => number;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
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

type YouTubePlayerEvent = {
  data: number;
  target?: YouTubePlayer;
};

type YouTubeApi = {
  Player: new (
    elementId: string,
    options: {
      videoId: string;
      playerVars: Record<string, number>;
      events: {
        onReady: (event: YouTubePlayerEvent) => void;
        onStateChange: (event: YouTubePlayerEvent) => void;
        onPlaybackRateChange?: (event: YouTubePlayerEvent) => void;
        onError?: (event: YouTubePlayerEvent) => void;
      };
    },
  ) => YouTubePlayer;
  PlayerState: {
    PLAYING: number;
    PAUSED: number;
    BUFFERING?: number;
    ENDED: number;
  };
};

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
    __KAIGO_YOUTUBE_API_TIMEOUT_MS?: number;
  }
}

// Kept temporarily for compatibility with existing test fixtures; the page uses the modular player below.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function VideoTracker({
  videoId,
  youtubeId,
  title,
  initialPositionSeconds,
  isCompleted,
  onProgressSaveStateChange,
  onCompletionChange,
}: {
  videoId: string;
  youtubeId: string;
  title: string;
  initialPositionSeconds: number;
  isCompleted: boolean;
  onProgressSaveStateChange: (state: ProgressSaveState) => void;
  onCompletionChange: (isCompleted: boolean) => void;
}) {
  const playerRef = useRef<YouTubePlayer | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const retryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveStateTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const antiSeekTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeDialogRef = useRef<HTMLDivElement | null>(null);
  const resumePrimaryButtonRef = useRef<HTMLButtonElement | null>(null);
  const resumeRestoreFocusRef = useRef<HTMLElement | null>(null);
  const lastSentPositionRef = useRef(0);
  const allowedForwardSecondsRef = useRef(initialPositionSeconds);
  const userStartedWatchingRef = useRef(false);
  const playerReadyRef = useRef(false);
  const sendProgressRef = useRef<(eventType: ProgressEventType, retryCount?: number) => void>(() => {});
  const mutation = trpc.video.trackProgress.useMutation();
  const mutateRef = useRef(mutation.mutate);
  const onProgressSaveStateChangeRef = useRef(onProgressSaveStateChange);
  const onCompletionChangeRef = useRef(onCompletionChange);
  const [playerError, setPlayerError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const [resumePromptVisible, setResumePromptVisible] = useState(false);
  const [antiSeekMessage, setAntiSeekMessage] = useState<string | null>(null);
  const [hasUserStartedWatching, setHasUserStartedWatching] = useState(false);

  useEffect(() => {
    mutateRef.current = mutation.mutate;
    onProgressSaveStateChangeRef.current = onProgressSaveStateChange;
    onCompletionChangeRef.current = onCompletionChange;
  }, [mutation.mutate, onCompletionChange, onProgressSaveStateChange]);

  const clearTransientSaveState = useCallback(() => {
    if (saveStateTimeoutRef.current) {
      clearTimeout(saveStateTimeoutRef.current);
      saveStateTimeoutRef.current = null;
    }
    saveStateTimeoutRef.current = setTimeout(() => {
      onProgressSaveStateChangeRef.current("idle");
    }, 2500);
  }, []);

  const stopHeartbeat = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const sendProgress = useCallback((eventType: ProgressEventType, retryCount = 0) => {
    const player = playerRef.current;
    if (!player?.getCurrentTime) return;

    const positionSeconds = Math.max(0, Number(player.getCurrentTime()) || 0);
    const durationSeconds = Math.max(0, Number(player.getDuration?.()) || 0);
    const previousPosition = lastSentPositionRef.current;
    const jumped = Math.abs(positionSeconds - previousPosition) > VIDEO_PROGRESS_CONFIG.maxCreditedHeartbeatSeconds;
    const effectiveEventType = eventType !== "start" && jumped ? "seek" : eventType;
    const allowedForwardSeconds = Math.max(allowedForwardSecondsRef.current, previousPosition);

    if (
      !isCompleted &&
      effectiveEventType === "seek" &&
      positionSeconds > allowedForwardSeconds + 5
    ) {
      player.seekTo(allowedForwardSeconds, true);
      lastSentPositionRef.current = allowedForwardSeconds;
      setAntiSeekMessage("Bagian ini belum tercatat ditonton. Mundur tetap bisa.");
      if (antiSeekTimeoutRef.current) clearTimeout(antiSeekTimeoutRef.current);
      antiSeekTimeoutRef.current = setTimeout(() => setAntiSeekMessage(null), 3500);
      return;
    }

    lastSentPositionRef.current = positionSeconds;
    if (effectiveEventType !== "seek" || positionSeconds <= allowedForwardSeconds + 5) {
      allowedForwardSecondsRef.current = Math.max(allowedForwardSecondsRef.current, positionSeconds);
    }

    const payload = {
      videoId,
      eventType: effectiveEventType,
      positionSeconds,
      durationSeconds,
      isVisible: document.visibilityState === "visible",
    } as const;

    onProgressSaveStateChangeRef.current(retryCount > 0 ? "retrying" : "saving");
    mutateRef.current(payload, {
      onSuccess: (result) => {
        const completed = Boolean(result.progress?.isCompleted);
        onCompletionChangeRef.current(completed);
        allowedForwardSecondsRef.current = Math.max(
          allowedForwardSecondsRef.current,
          result.progress?.highestPositionSeconds ?? positionSeconds,
          result.progress?.lastPositionSeconds ?? positionSeconds,
        );
        onProgressSaveStateChangeRef.current("saved");
        clearTransientSaveState();
      },
      onError: () => {
        if (retryCount < 2) {
          onProgressSaveStateChangeRef.current("retrying");
          if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
          retryTimeoutRef.current = setTimeout(() => sendProgressRef.current(eventType, retryCount + 1), 1500 * (retryCount + 1));
          return;
        }
        onProgressSaveStateChangeRef.current("failed");
      },
    });
  }, [clearTransientSaveState, isCompleted, videoId]);

  useEffect(() => {
    sendProgressRef.current = sendProgress;
  }, [sendProgress]);

  const startHeartbeat = useCallback(() => {
    stopHeartbeat();
    intervalRef.current = setInterval(
      () => sendProgress("heartbeat"),
      VIDEO_PROGRESS_CONFIG.heartbeatSeconds * 1000,
    );
  }, [sendProgress, stopHeartbeat]);

  useEffect(() => {
    let cancelled = false;

    function ensureYoutubeApi() {
      if (window.YT?.Player) return Promise.resolve();
      return new Promise<void>((resolve, reject) => {
        const timeoutMs = window.__KAIGO_YOUTUBE_API_TIMEOUT_MS ?? VIDEO_PROGRESS_CONFIG.youtubeApiTimeoutMs;
        const timeout = window.setTimeout(() => {
          reject(new Error("YouTube API timed out"));
        }, timeoutMs);
        const previousReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          window.clearTimeout(timeout);
          previousReady?.();
          resolve();
        };
        if (!document.querySelector("script[src='https://www.youtube.com/iframe_api']")) {
          const script = document.createElement("script");
          script.src = "https://www.youtube.com/iframe_api";
          script.onerror = () => {
            window.clearTimeout(timeout);
            reject(new Error("YouTube API failed to load"));
          };
          document.body.appendChild(script);
        }
      });
    }

    ensureYoutubeApi().then(() => {
      if (cancelled || !window.YT?.Player) return;
      const youtubeApi = window.YT;
      playerRef.current = new youtubeApi.Player(`youtube-player-${videoId}`, {
        videoId: youtubeId,
        playerVars: { rel: 0, modestbranding: 1, enablejsapi: 1 },
        events: {
          onReady: () => {
            playerReadyRef.current = true;
            allowedForwardSecondsRef.current = Math.max(allowedForwardSecondsRef.current, initialPositionSeconds);
            if (!isCompleted && initialPositionSeconds > 5) setResumePromptVisible(true);
            sendProgress("start");
          },
          onStateChange: (event: YouTubePlayerEvent) => {
            if (event.data === youtubeApi.PlayerState.PLAYING) {
              userStartedWatchingRef.current = true;
              setHasUserStartedWatching(true);
              setResumePromptVisible(false);
              sendProgress("play");
              startHeartbeat();
            }
            if (event.data === youtubeApi.PlayerState.PAUSED) {
              sendProgress("pause");
              stopHeartbeat();
            }
            if (event.data === youtubeApi.PlayerState.ENDED) {
              sendProgress("ended");
              stopHeartbeat();
            }
          },
        },
      });
    }).catch(() => {
      if (!cancelled) setPlayerError("Pemutar video gagal dimuat. Periksa koneksi lalu coba lagi.");
    });

    function handlePageHide() {
      stopHeartbeat();
      sendProgress("pause");
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") {
        stopHeartbeat();
        sendProgress("pause");
        return;
      }
      if (playerRef.current?.getPlayerState?.() === window.YT?.PlayerState.PLAYING) {
        sendProgress("play");
        startHeartbeat();
      }
    }

    window.addEventListener("pagehide", handlePageHide);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      cancelled = true;
      window.removeEventListener("pagehide", handlePageHide);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
      if (saveStateTimeoutRef.current) clearTimeout(saveStateTimeoutRef.current);
      if (antiSeekTimeoutRef.current) clearTimeout(antiSeekTimeoutRef.current);
      stopHeartbeat();
      sendProgress("pause");
      playerRef.current?.destroy?.();
    };
  }, [initialPositionSeconds, isCompleted, retryKey, sendProgress, startHeartbeat, stopHeartbeat, videoId, youtubeId]);

  function handleResume() {
    const player = playerRef.current;
    if (!playerReadyRef.current || !player) return;
    player.seekTo(initialPositionSeconds, true);
    lastSentPositionRef.current = initialPositionSeconds;
    allowedForwardSecondsRef.current = Math.max(allowedForwardSecondsRef.current, initialPositionSeconds);
    setResumePromptVisible(false);
    resumeRestoreFocusRef.current?.focus();
  }

  function handleStartOver() {
    const player = playerRef.current;
    if (playerReadyRef.current && player) {
      player.seekTo(0, true);
      lastSentPositionRef.current = 0;
    }
    setResumePromptVisible(false);
    resumeRestoreFocusRef.current?.focus();
  }

  useEffect(() => {
    if (!resumePromptVisible) return;
    resumeRestoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    resumePrimaryButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setResumePromptVisible(false);
        resumeRestoreFocusRef.current?.focus();
      }
      if (event.key !== "Tab" || !resumeDialogRef.current) return;
      const focusable = Array.from(
        resumeDialogRef.current.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"),
      ).filter((item) => !item.hasAttribute("disabled"));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [resumePromptVisible]);

  if (playerError) {
    return (
      <div
        className="aspect-video w-full bg-[#0c1827] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(12,24,39,0.25)] flex flex-col items-center justify-center gap-4 px-6 text-center"
        data-testid="youtube-player-error"
      >
        <p className="text-sm font-bold text-white">{playerError}</p>
        <button
          type="button"
          onClick={() => {
            setPlayerError(null);
            setRetryKey((value) => value + 1);
          }}
          className="rounded-xl bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-slate-900 hover:bg-slate-100 transition-colors"
        >
          Coba lagi
        </button>
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full bg-[#0c1827] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(12,24,39,0.25)]" data-testid="youtube-player-shell">
      <div id={`youtube-player-${videoId}`} title={title} className="h-full w-full" />
      {resumePromptVisible && !hasUserStartedWatching && (
        <div
          ref={resumeDialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-dialog-title"
          aria-describedby="resume-dialog-desc"
          className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-slate-950/90 p-4 text-white shadow-2xl backdrop-blur"
          data-testid="resume-prompt"
        >
          <p id="resume-dialog-title" className="text-sm font-black">Lanjutkan dari {formatVideoTimestamp(initialPositionSeconds)}?</p>
          <p id="resume-dialog-desc" className="mt-1 text-xs font-semibold text-white/70">Progress lama tetap tersimpan jika kamu mulai dari awal.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              ref={resumePrimaryButtonRef}
              type="button"
              onClick={handleResume}
              className="rounded-xl bg-[#F97316] px-4 py-2 text-xs font-black uppercase tracking-wider text-white transition-colors hover:bg-[#EA580C]"
            >
              Lanjutkan
            </button>
            <button
              type="button"
              onClick={handleStartOver}
              className="rounded-xl bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-wider text-white transition-colors hover:bg-white/20"
            >
              Mulai dari Awal
            </button>
          </div>
        </div>
      )}
      {antiSeekMessage && (
        <div className="absolute left-4 top-4 max-w-sm rounded-xl bg-white px-3 py-2 text-xs font-bold text-slate-800 shadow-lg" aria-live="polite" data-testid="anti-seek-feedback">
          {antiSeekMessage}
        </div>
      )}
    </div>
  );
}

export default function VideoPlayerPage({ params }: { params: Promise<{ groupId: string; playlistId: string; videoId: string }> }) {
  const { groupId, playlistId, videoId } = use(params);
  const { status } = useSession();
  const router = useRouter();
  const utils = trpc.useUtils();

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  const { data: video, isLoading } = trpc.video.getVideo.useQuery(
    { videoId },
    { enabled: status === "authenticated" }
  );

  const [activeTab, setActiveTab] = useState<SideTab>("notes");
  const [noteText, setNoteText] = useState("");
  const [noteSavedState, setNoteSavedState] = useState<"idle" | "saving" | "saved">("idle");
  const [commentText, setCommentText] = useState("");
  const [loadedComments, setLoadedComments] = useState<VideoCommentItem[]>([]);
  const [commentsBefore, setCommentsBefore] = useState<CommentsCursor>(null);
  const [hasMoreComments, setHasMoreComments] = useState(false);
  const [isLoadingMoreComments, setIsLoadingMoreComments] = useState(false);
  const [progressSaveState, setProgressSaveState] = useState<ProgressSaveState>("idle");
  const [completionOverride, setCompletionOverride] = useState<{ videoId: string; completed: boolean } | null>(null);
  const noteTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const commentsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (video?.note !== undefined) setNoteText(video.note ?? "");
  }, [video?.note]);

  useEffect(() => {
    if (!video) return;
    // Local comment pagination needs a reset when the route query returns a different video.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoadedComments(video.comments);
    setCommentsBefore(video.commentsPage.before);
    setHasMoreComments(video.commentsPage.hasMoreBefore);
  }, [video]);

  const saveNoteMutation = trpc.video.saveNote.useMutation({
    onSuccess: () => {
      setNoteSavedState("saved");
      setTimeout(() => setNoteSavedState("idle"), 2500);
    },
  });

  const markRepliesReadMutation = trpc.video.markRepliesRead.useMutation({
    onSuccess: () => {
      utils.video.getVideo.invalidate({ videoId });
    },
  });

  const addCommentMutation = trpc.video.addComment.useMutation({
    onSuccess: (comment) => {
      setLoadedComments((current) => [
        ...current,
        {
          id: comment.id,
          content: comment.content,
          adminReply: null,
          adminRepliedAt: null,
          replyUpdatedAt: null,
          studentReplyReadAt: null,
          createdAt: comment.createdAt,
          isOwn: true,
          userName: null,
        },
      ]);
      setCommentText("");
      setTimeout(() => commentsEndRef.current?.scrollIntoView({ behavior: "smooth" }), 200);
    },
  });

  const deleteCommentMutation = trpc.video.deleteComment.useMutation({
    onSuccess: (_result, variables) => {
      setLoadedComments((current) => current.filter((comment) => comment.id !== variables.commentId));
    },
  });

  async function handleLoadMoreComments() {
    if (!commentsBefore || isLoadingMoreComments) return;
    setIsLoadingMoreComments(true);
    try {
      const page = await utils.video.listComments.fetch({
        videoId,
        beforeCreatedAt: commentsBefore.createdAt,
        beforeId: commentsBefore.id,
      });
      setLoadedComments((current) => {
        const existing = new Set(current.map((comment) => comment.id));
        return [...page.comments.filter((comment) => !existing.has(comment.id)), ...current];
      });
      setCommentsBefore(page.before);
      setHasMoreComments(page.hasMoreBefore);
    } finally {
      setIsLoadingMoreComments(false);
    }
  }

  function handleNoteChange(val: string) {
    setNoteText(val);
    setNoteSavedState("saving");
    if (noteTimeout.current) clearTimeout(noteTimeout.current);
    noteTimeout.current = setTimeout(() => {
      saveNoteMutation.mutate({ videoId, content: val });
    }, 1200);
  }

  if (status === "loading" || isLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-16">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="grid lg:grid-cols-[1fr_380px] gap-6">
              <div className="space-y-4">
                <div className="aspect-video w-full bg-slate-100 rounded-2xl animate-pulse" />
                <div className="h-24 bg-slate-100 rounded-2xl animate-pulse" />
              </div>
              <div className="h-[574px] bg-slate-100 rounded-3xl animate-pulse w-full lg:w-[380px]" />
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!video) {
    return (
      <>
        <Navbar />
        <div className="min-h-[60vh] flex items-center justify-center pt-[84px] bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat">
          <p className="text-slate-500 font-semibold text-sm">Video tidak ditemukan.</p>
        </div>
        <Footer />
      </>
    );
  }

  const unreadReplyCount = video.unreadReplyCount ?? loadedComments.filter((comment) => comment.isOwn && hasUnreadStudentReply(comment)).length;

  function handleTabChange(tab: SideTab) {
    setActiveTab(tab);
    if (tab === "comments" && unreadReplyCount > 0 && !markRepliesReadMutation.isPending) {
      markRepliesReadMutation.mutate({ videoId });
    }
  }

  const tabs: { key: SideTab; label: string; icon: React.ReactNode; show: boolean; badge?: string }[] = [
    {
      key: "notes",
      label: "Catatan",
      show: true,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
          <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      ),
    },
    {
      key: "comments",
      label: `Diskusi${video.commentsPage.totalCount > 0 ? ` (${video.commentsPage.totalCount})` : ""}`,
      show: true,
      badge: unreadReplyCount > 0 ? "Balasan baru" : undefined,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      key: "pdf",
      label: "Materi",
      show: video.hasAttachment,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
        </svg>
      ),
    },
  ];

  const visibleTabs = tabs.filter((t) => t.show);
  const isVideoCompleted = video.isCompleted || (completionOverride?.videoId === videoId && completionOverride.completed);
  const progressPercent = isVideoCompleted ? 100 : video.progress?.progressPercent ?? 0;
  const progressSaveLabel: Record<ProgressSaveState, string> = {
    idle: video.progress ? "Progres otomatis tersimpan saat kamu menonton." : "Progres mulai tercatat saat video diputar.",
    saving: "Menyimpan...",
    saved: "Progres tersimpan",
    retrying: "Koneksi terputus, progres akan dicoba ulang",
    failed: "Progres belum tersimpan",
  };
  const progressSaveTone: Record<ProgressSaveState, string> = {
    idle: "text-slate-400",
    saving: "text-amber-500",
    saved: "text-emerald-600",
    retrying: "text-amber-600",
    failed: "text-rose-600",
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-16">
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-[11px] font-bold text-slate-400 flex-wrap" aria-label="Breadcrumb">
            <Link href="/video" className="hover:text-[#F97316] transition-colors">Video</Link>
            <span className="text-slate-300">/</span>
            {video.group && (
              <>
                <Link href={`/video/${groupId}`} className="hover:text-[#F97316] transition-colors truncate max-w-[120px]">{video.group.name}</Link>
                <span className="text-slate-300">/</span>
              </>
            )}
            <Link href={`/video/${groupId}/${playlistId}`} className="hover:text-[#F97316] transition-colors truncate max-w-[140px]">{video.playlist.title}</Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-600 truncate max-w-[180px] font-black">{video.title}</span>
          </nav>

          <div className="grid lg:grid-cols-[1fr_380px] gap-5 items-start">

            {/* ── Left: Video + Info ───────────────────────────────────── */}
            <div className="space-y-4">

              {/* Player */}
              <KaigoYouTubePlayer
                key={videoId}
                videoId={videoId}
                youtubeId={video.youtubeId}
                title={video.title}
                initialPositionSeconds={video.progress?.lastPositionSeconds ?? 0}
                isCompleted={isVideoCompleted}
                onProgressSaveStateChange={setProgressSaveState}
                onCompletionChange={(completed) => {
                  if (completed) {
                    setCompletionOverride({ videoId, completed: true });
                    utils.video.getVideo.invalidate({ videoId });
                  }
                }}
              />

              {/* Video info card */}
              <div className="bg-white rounded-3xl border border-orange-100/30 p-5 shadow-[0_12px_40px_rgba(249,115,22,0.02)]">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-grow min-w-0">
                    <h1 className="text-lg font-black text-slate-900 leading-snug">{video.title}</h1>
                    {video.description && (
                      <p className="text-sm text-slate-500 font-semibold mt-1.5 leading-relaxed">{video.description}</p>
                    )}
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 bg-slate-50 border border-slate-100 rounded-full px-2.5 py-1">
                        {video.playlist.title}
                      </span>
                      {video.hasAttachment && (
                        <button
                          onClick={() => setActiveTab("pdf")}
                          className="text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-2.5 py-1 hover:bg-blue-100 transition-colors cursor-pointer"
                        >
                          + Materi PDF
                        </button>
                      )}
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-100 rounded-full px-2.5 py-1">
                        {formatVideoDuration(video.durationSeconds)}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider ${isVideoCompleted
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-orange-50 text-[#C2410C] border border-orange-100"
                      }`}
                  >
                    {isVideoCompleted ? (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-3.5 w-3.5">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Selesai
                      </>
                    ) : (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
                          <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                        </svg>
                        {progressPercent}% ditonton
                      </>
                    )}
                  </div>
                </div>
                <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-[10px] font-black uppercase tracking-wider">
                      <span className={isVideoCompleted ? "text-emerald-600" : progressPercent > 0 ? "text-[#C2410C]" : "text-slate-400"}>
                        {isVideoCompleted ? "Selesai" : progressPercent > 0 ? "Sedang Dipelajari" : "Belum Dimulai"}
                      </span>
                      <span className="text-slate-400">{progressPercent}%</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-[#F97316] transition-[width] duration-500" style={{ width: `${progressPercent}%` }} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] font-semibold leading-relaxed text-slate-500">
                      Tonton minimal {VIDEO_PROGRESS_CONFIG.completionPercent}% dan capai bagian akhir agar materi selesai.
                    </p>
                    <p className={`text-[10px] font-black ${progressSaveTone[progressSaveState]}`} aria-live="polite" data-testid="progress-save-status">
                      {progressSaveLabel[progressSaveState]}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-orange-100/30 bg-white p-5 shadow-[0_12px_40px_rgba(249,115,22,0.02)]">
                {isVideoCompleted ? (
                  video.navigation.nextVideo ? (
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-wider text-emerald-600">Materi selesai</p>
                        <p className="mt-1 text-sm font-black text-slate-900">Siap lanjut ke video berikutnya.</p>
                        <p className="mt-0.5 text-xs font-semibold text-slate-500 line-clamp-1">{video.navigation.nextVideo.title}</p>
                      </div>
                      <Link
                        href={`/video/${groupId}/${playlistId}/${video.navigation.nextVideo.id}`}
                        className="inline-flex items-center justify-center rounded-xl bg-[#F97316] px-5 py-3 text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-orange-500/10 transition-colors hover:bg-[#EA580C]"
                      >
                        Lanjut ke Video Berikutnya
                      </Link>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">
                      Semua video pada bagian ini sudah selesai.
                    </div>
                  )
                ) : (
                  <div className="rounded-2xl bg-orange-50 px-4 py-3 text-xs font-bold leading-relaxed text-[#C2410C]">
                    Jika video sudah berakhir tetapi belum selesai, beberapa bagian belum tercatat ditonton. Putar kembali bagian yang terlewat.
                  </div>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  {video.navigation.previousVideo && (
                    <Link
                      href={`/video/${groupId}/${playlistId}/${video.navigation.previousVideo.id}`}
                      className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-black text-slate-600 transition-colors hover:bg-slate-50"
                    >
                      Video Sebelumnya
                    </Link>
                  )}
                  <Link
                    href={`/video/${groupId}/${playlistId}`}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-black text-slate-600 transition-colors hover:bg-slate-50"
                  >
                    Kembali ke Playlist
                  </Link>
                </div>
              </div>
            </div>

            {/* ── Right: Side Panel ────────────────────────────────────── */}
            <div className="bg-white rounded-3xl border border-orange-100/30 overflow-hidden shadow-[0_12px_40px_rgba(249,115,22,0.02)] flex flex-col h-[min(620px,calc(100dvh-120px))] min-h-[520px] shrink-0 w-full lg:h-[574px] lg:w-[380px]">

              {/* Tab bar */}
              <div className="flex border-b border-slate-100 shrink-0" role="tablist" aria-label="Panel belajar video">
                {visibleTabs.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === t.key}
                    aria-controls={`video-panel-${t.key}`}
                    onClick={() => handleTabChange(t.key)}
                    className={`relative flex-1 flex items-center justify-center gap-1.5 py-3.5 text-[10px] font-black uppercase tracking-wider transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-200 ${activeTab === t.key
                        ? "text-[#F97316] border-b-2 border-[#F97316] -mb-px bg-orange-50/50"
                        : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"
                      }`}
                  >
                    {t.icon}
                    {t.label}
                    {t.badge && (
                      <span className="absolute right-2 top-1.5 rounded-full bg-orange-100 px-1.5 py-0.5 text-[8px] font-black normal-case tracking-normal text-[#F97316] ring-1 ring-orange-200">
                        {t.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* ── Notes Tab ──────────────────────────────────────────── */}
              {activeTab === "notes" && (
                <div id="video-panel-notes" role="tabpanel" className="flex flex-col flex-grow p-4 gap-3 overflow-hidden h-full">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Catatan pribadi — hanya kamu yang bisa lihat
                  </p>
                  <label htmlFor="video-note-textarea" className="sr-only">Catatan pribadi</label>
                  <textarea
                    id="video-note-textarea"
                    className="flex-grow min-h-[280px] rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-sm font-semibold text-slate-700 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100/50 focus:bg-white resize-none transition-all duration-200 placeholder:text-slate-300"
                    placeholder="Tulis catatan dari video ini…&#10;&#10;Contoh: poin penting, kata-kata baru, hal yang perlu diingat..."
                    value={noteText}
                    onChange={(e) => handleNoteChange(e.target.value)}
                  />
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold transition-colors ${noteSavedState === "saving" ? "text-amber-500" : noteSavedState === "saved" ? "text-green-600" : "text-slate-300"}`}>
                      {noteSavedState === "saving" ? "Menyimpan..." : noteSavedState === "saved" ? "✓ Tersimpan" : noteText ? "Otomatis tersimpan" : "Mulai mengetik..."}
                    </span>
                    <span className="text-[10px] font-bold text-slate-300">{noteText.length} karakter</span>
                  </div>
                </div>
              )}

              {/* ── Comments Tab ───────────────────────────────────────── */}
              {activeTab === "comments" && (
                <div id="video-panel-comments" role="tabpanel" className="flex flex-col flex-grow overflow-hidden h-full">
                  <div className="flex-grow overflow-y-auto p-4 space-y-5">
                    {loadedComments.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-8">
                        <div className="h-14 w-14 rounded-2xl bg-slate-50 flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6 text-slate-300">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-black text-slate-500">Belum ada diskusi</p>
                          <p className="text-[11px] font-semibold text-slate-400 mt-0.5">Ada yang belum dipahami? Tanyakan di sini.</p>
                        </div>
                      </div>
                    ) : (
                      <>
                      {hasMoreComments && (
                        <button
                          type="button"
                          onClick={handleLoadMoreComments}
                          disabled={isLoadingMoreComments}
                          className="mx-auto flex rounded-xl border border-slate-200 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-slate-500 transition-colors hover:bg-slate-50 disabled:opacity-50"
                        >
                          {isLoadingMoreComments ? "Memuat..." : "Muat komentar lainnya"}
                        </button>
                      )}
                      {loadedComments.map((c) => {
                        const isUnreadReply = c.isOwn && hasUnreadStudentReply(c);
                        return (
                        <div key={c.id} className="space-y-2.5">
                          <div className="flex items-start gap-2.5">
                            <div className="h-7 w-7 rounded-full bg-orange-50 flex items-center justify-center text-[11px] font-black text-[#F97316] shrink-0 border border-orange-100">
                              {c.userName?.charAt(0).toUpperCase() ?? "?"}
                            </div>
                            <div className="flex-grow min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-[11px] font-black text-slate-800">{c.isOwn ? "Kamu" : c.userName ?? "Murid"}</span>
                                <span className="text-[9px] text-slate-400 font-bold">
                                  {new Date(c.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                                </span>
                              </div>
                              <div className="bg-slate-50 rounded-xl rounded-tl-sm px-3 py-2">
                                <p className="text-xs text-slate-700 font-semibold leading-relaxed">{c.content}</p>
                              </div>
                            </div>
                            {c.isOwn && (
                              <button
                                onClick={() => deleteCommentMutation.mutate({ commentId: c.id })}
                                className="shrink-0 mt-1 text-slate-200 hover:text-red-400 transition-colors cursor-pointer"
                                aria-label="Hapus komentar"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
                                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                              </button>
                            )}
                          </div>

                          {c.adminReply && (
                            <div className="ml-9 flex items-start gap-2.5">
                              <div className="h-7 w-7 rounded-full bg-[#F97316] flex items-center justify-center shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5 text-white">
                                  <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                                </svg>
                              </div>
                              <div className="flex-grow min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-[11px] font-black text-[#F97316]">Instruktur</span>
                                  {isUnreadReply && (
                                    <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[9px] font-black text-[#F97316] ring-1 ring-orange-200">
                                      Balasan baru
                                    </span>
                                  )}
                                </div>
                                <div className={`border rounded-xl rounded-tl-sm px-3 py-2 ${isUnreadReply ? "border-orange-200 bg-orange-100/70" : "border-orange-100 bg-orange-50"}`}>
                                  <p className="text-xs text-slate-700 font-semibold leading-relaxed">{c.adminReply}</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                      })}
                      </>
                    )}
                    <div ref={commentsEndRef} />
                  </div>

                  <div className="p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] border-t border-slate-100 bg-slate-50/50 space-y-2 shrink-0">
                    <label htmlFor="video-comment-textarea" className="sr-only">Tulis pertanyaan atau komentar</label>
                    <textarea
                      id="video-comment-textarea"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100/50 resize-none transition-all duration-200 placeholder:text-slate-300"
                      rows={2}
                      placeholder="Tulis pertanyaan atau komentar..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && commentText.trim()) {
                          addCommentMutation.mutate({ videoId, content: commentText });
                        }
                      }}
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold text-slate-300">⌘ + Enter untuk kirim</span>
                      <button
                        onClick={() => addCommentMutation.mutate({ videoId, content: commentText })}
                        disabled={addCommentMutation.isPending || !commentText.trim()}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-40 text-white text-[10px] font-black uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-95 shadow-[0_2px_8px_rgba(249,115,22,0.3)]"
                      >
                        {addCommentMutation.isPending ? "Mengirim..." : "Kirim"}
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                          <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ── PDF Tab ────────────────────────────────────────────── */}
              {activeTab === "pdf" && video.hasAttachment && (
                <div id="video-panel-pdf" role="tabpanel" className="flex flex-col gap-3 p-4 flex-grow overflow-hidden h-full">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 text-blue-400">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
                    </svg>
                    Materi pendamping
                  </div>
                  <iframe
                    src={`/api/video/attachment/${videoId}`}
                    className="w-full flex-grow rounded-xl border border-slate-100 bg-slate-50"
                    title="Materi PDF"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
