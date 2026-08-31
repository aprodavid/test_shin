export type DueTone = "overdue" | "today" | "upcoming";

export type DueBadge = {
  label: string;
  tone: DueTone;
  /** 스크린리더 및 title 속성용 전체 표기 */
  description: string;
};

/** 로컬 기준 자정으로 맞춘 날짜를 돌려준다. */
function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** 'YYYY-MM-DD'를 로컬 시간대의 자정으로 파싱한다. (UTC 파싱으로 인한 하루 밀림 방지) */
function parseDueDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [, y, m, d] = match;
  const date = new Date(Number(y), Number(m) - 1, Number(d));
  if (
    date.getFullYear() !== Number(y) ||
    date.getMonth() !== Number(m) - 1 ||
    date.getDate() !== Number(d)
  ) {
    return null;
  }
  return date;
}

export function formatDueDate(value: string): string {
  const date = parseDueDate(value);
  if (!date) return value;
  return `${date.getFullYear()}. ${date.getMonth() + 1}. ${date.getDate()}.`;
}

/** 오늘로부터 마감일까지 남은 일수. 지났으면 음수. */
export function daysUntil(dueDate: string, now: Date = new Date()): number | null {
  const due = parseDueDate(dueDate);
  if (!due) return null;
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((due.getTime() - startOfDay(now).getTime()) / msPerDay);
}

/** 마감일을 '지남' / '오늘' / '내일' / 'D-3' 형태의 뱃지로 변환한다. */
export function getDueBadge(dueDate: string, now: Date = new Date()): DueBadge | null {
  const diff = daysUntil(dueDate, now);
  if (diff === null) return null;

  const full = formatDueDate(dueDate);

  if (diff < 0) {
    return { label: "지남", tone: "overdue", description: `${full} 마감 (지남)` };
  }
  if (diff === 0) {
    return { label: "오늘", tone: "today", description: `${full} 마감 (오늘)` };
  }
  if (diff === 1) {
    return { label: "내일", tone: "upcoming", description: `${full} 마감 (내일)` };
  }
  return { label: `D-${diff}`, tone: "upcoming", description: `${full} 마감 (D-${diff})` };
}

/** 오늘 날짜를 date input의 기본 표기인 'YYYY-MM-DD'로 돌려준다. */
export function toDateInputValue(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
