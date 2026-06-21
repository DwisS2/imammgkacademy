export type ColorKey =
  | "orange" | "violet" | "pink" | "emerald" | "blue"
  | "amber" | "red" | "cyan" | "lime" | "yellow"
  | "purple" | "teal" | "rose";

export const COLOR_OPTIONS: { key: ColorKey; label: string }[] = [
  { key: "orange",  label: "Oranye" },
  { key: "violet",  label: "Violet" },
  { key: "pink",    label: "Pink" },
  { key: "emerald", label: "Hijau" },
  { key: "blue",    label: "Biru" },
  { key: "amber",   label: "Amber" },
  { key: "red",     label: "Merah" },
  { key: "cyan",    label: "Cyan" },
  { key: "lime",    label: "Lime" },
  { key: "yellow",  label: "Kuning" },
  { key: "purple",  label: "Ungu" },
  { key: "teal",    label: "Teal" },
  { key: "rose",    label: "Mawar" },
];

export const COLOR_MAP: Record<ColorKey, { bg: string; text: string; border: string; dot: string }> = {
  orange:  { bg: "bg-orange-50",  text: "text-orange-500",  border: "border-orange-100",  dot: "bg-orange-400" },
  violet:  { bg: "bg-violet-50",  text: "text-violet-500",  border: "border-violet-100",  dot: "bg-violet-400" },
  pink:    { bg: "bg-pink-50",    text: "text-pink-500",    border: "border-pink-100",    dot: "bg-pink-400" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-500", border: "border-emerald-100", dot: "bg-emerald-400" },
  blue:    { bg: "bg-blue-50",    text: "text-blue-500",    border: "border-blue-100",    dot: "bg-blue-400" },
  amber:   { bg: "bg-amber-50",   text: "text-amber-500",   border: "border-amber-100",   dot: "bg-amber-400" },
  red:     { bg: "bg-red-50",     text: "text-red-500",     border: "border-red-100",     dot: "bg-red-400" },
  cyan:    { bg: "bg-cyan-50",    text: "text-cyan-500",    border: "border-cyan-100",    dot: "bg-cyan-400" },
  lime:    { bg: "bg-lime-50",    text: "text-lime-600",    border: "border-lime-100",    dot: "bg-lime-400" },
  yellow:  { bg: "bg-yellow-50",  text: "text-yellow-600",  border: "border-yellow-100",  dot: "bg-yellow-400" },
  purple:  { bg: "bg-purple-50",  text: "text-purple-500",  border: "border-purple-100",  dot: "bg-purple-400" },
  teal:    { bg: "bg-teal-50",    text: "text-teal-600",    border: "border-teal-100",    dot: "bg-teal-400" },
  rose:    { bg: "bg-rose-50",    text: "text-rose-500",    border: "border-rose-100",    dot: "bg-rose-400" },
};

export function getColor(key: string) {
  return COLOR_MAP[key as ColorKey] ?? COLOR_MAP.orange;
}
