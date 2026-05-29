"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import LoadingScreen from "@/components/LoadingScreen";

const MIN_VISIBLE_MS = 700;
const INITIAL_VISIBLE_MS = 900;

function isInternalNavigation(target: EventTarget | null) {
  if (!(target instanceof Element)) {
    return false;
  }

  const anchor = target.closest("a[href]");
  if (!(anchor instanceof HTMLAnchorElement)) {
    return false;
  }

  if (
    anchor.target ||
    anchor.hasAttribute("download") ||
    anchor.getAttribute("rel")?.includes("external")
  ) {
    return false;
  }

  const nextUrl = new URL(anchor.href, window.location.href);
  if (nextUrl.origin !== window.location.origin) {
    return false;
  }

  const current = window.location;
  const samePage =
    nextUrl.pathname === current.pathname &&
    nextUrl.search === current.search;

  return !samePage;
}

export default function NavigationLoading() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isVisible, setIsVisible] = useState(true);
  const shownAtRef = useRef(Date.now());
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const clearHideTimer = () => {
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };

    const hideAfterMinimum = (minimum = MIN_VISIBLE_MS) => {
      clearHideTimer();
      const elapsed = Date.now() - shownAtRef.current;
      const delay = Math.max(0, minimum - elapsed);
      hideTimerRef.current = window.setTimeout(() => setIsVisible(false), delay);
    };

    const show = () => {
      clearHideTimer();
      shownAtRef.current = Date.now();
      setIsVisible(true);
    };

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (isInternalNavigation(event.target)) {
        show();
      }
    };

    const handleBeforeUnload = () => show();

    document.addEventListener("click", handleClick, true);
    window.addEventListener("beforeunload", handleBeforeUnload);
    hideAfterMinimum(INITIAL_VISIBLE_MS);

    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      clearHideTimer();
    };
  }, []);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const elapsed = Date.now() - shownAtRef.current;
    const delay = Math.max(0, MIN_VISIBLE_MS - elapsed);
    const timer = window.setTimeout(() => setIsVisible(false), delay);

    return () => window.clearTimeout(timer);
  }, [pathname, searchParams, isVisible]);

  if (!isVisible) {
    return null;
  }

  return <LoadingScreen />;
}
