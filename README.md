# To-Do

브라우저에만 데이터를 저장하는 개인용 할 일 웹앱입니다.
서버도, 데이터베이스도, 로그인도 없습니다. 모든 항목은 `localStorage`에 저장되므로
같은 브라우저에서만 보이고 외부로 전송되지 않습니다.

## 기술 스택

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- React 19 (기본 훅만 사용, 별도 상태관리 라이브러리 없음)
- [Tailwind CSS 4](https://tailwindcss.com)

## 기능

- **추가** — 입력창에 텍스트를 넣고 Enter 또는 `추가` 버튼. 빈 문자열은 무시합니다.
- **완료 토글** — 체크박스로 완료 처리. 완료 항목은 취소선과 흐린 색으로 표시됩니다.
- **수정** — 항목 텍스트를 클릭(또는 포커스 후 Enter)하면 인라인 편집. Enter로 저장, Esc로 취소.
- **삭제** — 항목별 `삭제` 버튼.
- **마감일** — 추가·수정 시 선택 가능(생략 가능). 항목마다 `지남` / `오늘` / `내일` / `D-3` 뱃지를 표시하고,
  기한이 지난 미완료 항목은 빨간색, 오늘 마감은 주황색으로 강조합니다.
- **정렬** — 미완료 항목이 위, 완료 항목이 아래. 각 그룹 안에서는 마감일이 빠른 순이고,
  마감일이 없는 항목은 맨 뒤로 갑니다.
- **필터** — 전체 / 진행 중 / 완료.
- **완료 항목 모두 지우기** — 확인 창을 한 번 거친 뒤 일괄 삭제.
- **빈 상태 화면** — 보여줄 항목이 없을 때 안내 문구를 표시합니다.

화면은 모바일 우선 반응형(최대 너비 640px 중앙 정렬)이고, 다크 모드는 시스템 설정을 따릅니다.
모든 입력에는 label이, 버튼에는 aria-label이 있어 키보드만으로도 전체 조작이 가능합니다.

## 데이터 저장 방식

localStorage 키 `todo-app.v1`에 아래 형식으로 저장합니다.

```ts
type Todo = {
  id: string;              // crypto.randomUUID()
  title: string;
  done: boolean;
  dueDate: string | null;  // 'YYYY-MM-DD' 또는 null
  createdAt: string;       // ISO 문자열
};

// 저장 형식
{ version: 1, items: Todo[] }
```

저장된 값이 없거나 JSON 파싱에 실패하면 빈 목록으로 시작합니다(앱이 죽지 않습니다).
SSR hydration mismatch를 피하려고 첫 렌더는 항상 빈 목록으로 그리고,
마운트 후 `useEffect` 안에서 읽어온 값으로 교체합니다. 목록이 바뀔 때마다 다시 저장합니다.

## 로컬 실행

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

프로덕션 빌드를 확인하려면:

```bash
npm run build
npm run start
```

## 배포 (Vercel)

서버나 환경 변수가 필요 없으므로 저장소를 연결하기만 하면 됩니다.

1. [vercel.com/new](https://vercel.com/new) 에서 이 저장소를 import 합니다.
2. Framework Preset이 **Next.js**로 잡히는지 확인합니다. Build Command(`npm run build`)와
   Output Directory는 기본값 그대로 두면 됩니다.
3. `Deploy`를 누릅니다. 설정할 환경 변수는 없습니다.

이후 연결된 브랜치에 푸시하면 자동으로 재배포됩니다.

CLI로 배포하려면:

```bash
npx vercel        # 프리뷰 배포
npx vercel --prod # 프로덕션 배포
```

## 프로젝트 구조

```
app/
  layout.tsx        루트 레이아웃, 메타데이터
  page.tsx          페이지 (서버 컴포넌트)
  globals.css       Tailwind 및 전역 스타일
components/
  TodoApp.tsx       상태를 소유하는 클라이언트 컴포넌트
  TodoForm.tsx      추가 폼
  TodoItem.tsx      항목 하나 (토글 / 인라인 편집 / 삭제)
  FilterTabs.tsx    전체 / 진행 중 / 완료 필터
  DueBadge.tsx      마감일 뱃지
lib/
  types.ts          Todo 타입과 저장 형식
  storage.ts        localStorage 읽기 / 쓰기
  date.ts           날짜 단위 비교와 뱃지 계산
  todos.ts          생성 / 정렬 / 필터 로직
```
