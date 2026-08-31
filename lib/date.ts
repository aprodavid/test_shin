const DATE_KEY = /^(\d{4})-(\d{2})-(\d{2})$/;
const MS_PER_DAY = 86_400_000;

/** Date 객체를 로컬 기준 'YYYY-MM-DD' 문자열로 변환한다. */
export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** 오늘 날짜를 로컬 기준 'YYYY-MM-DD'로 반환한다. */
export function todayKey(): string {
  return toDateKey(new Date());
}

/** 'YYYY-MM-DD'를 시각을 뺀 UTC 자정 타임스탬프로 변환한다. */
function toUtcMidnight(key: string): number | null {
  const match = DATE_KEY.exec(key);
  if (!match) return null;
  const [, year, month, day] = match;
  return Date.UTC(Number(year), Number(month) - 1, Number(day));
}

/**
 * 오늘부터 마감일까지 남은 일수. 시각은 무시하고 날짜 단위로만 계산한다.
 * 지난 날짜는 음수, 오늘은 0을 반환한다.
 */
export function daysUntil(dueDate: string, today: string): number | null {
  const due = toUtcMidnight(dueDate);
  const base = toUtcMidnight(today);
  if (due === null || base === null) return null;
  return Math.round((due - base) / MS_PER_DAY);
}

export type DueTone = "overdue" | "today" | "upcoming" | "muted";

export type DueBadge = {
  label: string;
  tone: DueTone;
  /** 스크린 리더용 설명 */
  description: string;
};

/**
 * 마감일 뱃지에 표시할 문구와 강조 색상을 계산한다.
 * 완료된 항목은 강조하지 않고 흐리게(muted) 표시한다.
 */
export function getDueBadge(
  dueDate: string,
  today: string,
  done: boolean,
): DueBadge | null {
  const diff = daysUntil(dueDate, today);
  if (diff === null) return null;

  let label: string;
  if (diff < 0) label = "지남";
  else if (diff === 0) label = "오늘";
  else if (diff === 1) label = "내일";
  else label = `D-${diff}`;

  let tone: DueTone = "upcoming";
  if (done) tone = "muted";
  else if (diff < 0) tone = "overdue";
  else if (diff === 0) tone = "today";

  return { label, tone, description: `마감일 ${dueDate}, ${label}` };
}
