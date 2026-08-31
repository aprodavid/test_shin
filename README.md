# To-Do

브라우저 `localStorage`에만 저장되는 개인용 할 일 웹앱. 서버도, 데이터베이스도, 로그인도 없습니다.

## 기술 스택

- Next.js (App Router) + TypeScript
- Tailwind CSS
- 상태 관리는 React 기본 훅만 사용 (외부 라이브러리 없음)

## 기능

- **추가** — 입력창에 텍스트를 넣고 Enter 또는 `추가` 버튼. 빈 문자열은 무시됩니다.
- **완료 토글** — 체크박스 클릭. 완료된 항목은 취소선 + 흐린 색으로 표시됩니다.
- **수정** — 항목 텍스트를 클릭하면 인라인 편집. Enter로 저장, Esc로 취소.
- **삭제** — 항목별 `삭제` 버튼.
- **마감일** — 추가/수정 시 선택 사항으로 지정. 각 항목에 `지남` / `오늘` / `내일` / `D-3` 형식의 뱃지가 붙습니다.
  - 기한이 지난 미완료 항목은 빨간색, 오늘 마감은 주황색, 그 외에는 회색 뱃지.
  - 완료된 항목의 뱃지는 색을 죽여서 표시합니다.

## 저장 방식

- localStorage 키: `todo-app.v1`
- 저장 형식: `{ version: 1, items: Todo[] }`

```ts
type Todo = {
  id: string;              // crypto.randomUUID()
  title: string;
  done: boolean;
  dueDate: string | null;  // 'YYYY-MM-DD' 또는 null
  createdAt: string;       // ISO 문자열
};
```

저장된 값이 없거나 JSON 파싱에 실패하면 빈 목록으로 시작합니다. 형식이 어긋난 항목은 걸러내며, 어떤 경우에도 예외로 앱이 죽지 않습니다.

## 로컬 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 배포 (Vercel)

정적인 클라이언트 앱이라 별도 환경 변수나 빌드 설정이 필요 없습니다. Vercel에서 이 저장소를 import하면 Next.js 프리셋이 자동으로 잡히고, 기본값(`npm run build`)으로 배포됩니다.
