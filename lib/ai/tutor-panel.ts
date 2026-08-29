export type TutorPanelMode = "compact" | "expanded" | "fullscreen" | "bottom-sheet";
export type TutorTextSize = "small" | "normal" | "large";

export function nextTutorPanelMode(
  current: TutorPanelMode,
  isMobile: boolean,
): TutorPanelMode | "closed" {
  if (current === "fullscreen") return isMobile ? "bottom-sheet" : "expanded";
  if (current === "expanded") return "compact";
  return "closed";
}

export function toggleTutorPanelMode(
  current: TutorPanelMode,
  isMobile: boolean,
): TutorPanelMode {
  if (isMobile) return current === "fullscreen" ? "bottom-sheet" : "fullscreen";
  if (current === "fullscreen") return "expanded";
  return current === "compact" ? "expanded" : "fullscreen";
}

export function changeTutorTextSize(
  current: TutorTextSize,
  direction: "increase" | "decrease",
): TutorTextSize {
  const sizes: TutorTextSize[] = ["small", "normal", "large"];
  const index = sizes.indexOf(current);
  const nextIndex = direction === "increase" ? index + 1 : index - 1;
  return sizes[Math.max(0, Math.min(sizes.length - 1, nextIndex))];
}

export const tutorTextSizePx: Record<TutorTextSize, number> = {
  small: 15,
  normal: 16,
  large: 18,
};
