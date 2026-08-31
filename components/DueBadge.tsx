import type { DueBadge as DueBadgeData } from "@/lib/date";

const TONE_STYLES: Record<DueBadgeData["tone"], string> = {
  overdue:
    "border-red-300 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300",
  today:
    "border-orange-300 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950 dark:text-orange-300",
  upcoming:
    "border-zinc-300 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  muted:
    "border-zinc-200 bg-transparent text-zinc-400 dark:border-zinc-800 dark:text-zinc-500",
};

export default function DueBadge({ badge }: { badge: DueBadgeData }) {
  return (
    <span
      className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium ${TONE_STYLES[badge.tone]}`}
      title={badge.description}
    >
      <span aria-hidden="true">{badge.label}</span>
      <span className="sr-only">{badge.description}</span>
    </span>
  );
}
