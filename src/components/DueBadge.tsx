import { getDueBadge } from "@/lib/dueDate";

const TONE_CLASSES: Record<string, string> = {
  overdue:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300",
  today:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-300",
  upcoming:
    "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

type Props = {
  dueDate: string;
  /** 완료된 항목의 뱃지는 색을 죽여서 표시한다. */
  muted?: boolean;
};

export default function DueBadge({ dueDate, muted = false }: Props) {
  const badge = getDueBadge(dueDate);
  if (!badge) return null;

  const tone = muted ? TONE_CLASSES.upcoming : TONE_CLASSES[badge.tone];

  return (
    <span
      title={badge.description}
      className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium tabular-nums ${tone} ${
        muted ? "opacity-60" : ""
      }`}
    >
      <span className="sr-only">마감 </span>
      {badge.label}
    </span>
  );
}
