# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

Next.js 15 (App Router)와 Supabase를 사용한 인증 시스템 스타터 킷입니다.

## 개발 명령어

```bash
# 개발 서버 실행 (http://localhost:3000)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# ESLint 실행
npm run lint
```

## 환경 변수 설정

프로젝트 실행 전 `.env.local` 파일에 다음 변수가 필요합니다:

```env
NEXT_PUBLIC_SUPABASE_URL=[Supabase 프로젝트 URL]
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=[Supabase Publishable Key]
```

## 핵심 아키텍처

### Supabase 클라이언트 패턴

프로젝트는 세 가지 Supabase 클라이언트를 사용합니다:

1. **Client Component용** (`lib/supabase/client.ts`)
   - 브라우저에서 실행되는 클라이언트 컴포넌트에서 사용
   - `createBrowserClient`로 생성

2. **Server Component/Actions용** (`lib/supabase/server.ts`)
   - 서버 컴포넌트, Route Handlers, Server Actions에서 사용
   - `createServerClient`로 쿠키 기반 세션 관리
   - **중요**: 매 함수 호출마다 새로 생성해야 함 (전역 변수 금지)

3. **Proxy/Middleware용** (`lib/supabase/proxy.ts`)
   - 세션 갱신 및 라우트 보호
   - `proxy.ts` (루트)에서 모든 요청에 대해 실행
   - 미인증 사용자를 `/auth/login`으로 리다이렉트

### 라우트 구조

- `/app/auth/*` - 인증 관련 페이지 (로그인, 회원가입, 비밀번호 재설정)
- `/app/protected/*` - 인증된 사용자만 접근 가능한 페이지
- `proxy.ts` - 세션 갱신 미들웨어 (정적 파일 제외한 모든 경로)

### UI 컴포넌트

- **UI 라이브러리**: shadcn/ui (new-york 스타일)
- **스타일링**: Tailwind CSS + CSS Variables
- **아이콘**: Lucide React
- **다크모드**: next-themes
- **컴포넌트 경로**: `components/ui/*` - shadcn/ui 컴포넌트, `components/*` - 커스텀 컴포넌트

### shadcn/ui 사용

새 컴포넌트 추가:

```bash
npx shadcn@latest add [component-name]
```

설정 파일: `components.json`

### 경로 별칭

- `@/*` - 프로젝트 루트
- `@/components` - components 디렉토리
- `@/lib` - lib 디렉토리
- `@/hooks` - hooks 디렉토리

## 중요 패턴 및 주의사항

### Supabase 클라이언트 사용

```typescript
// ❌ 잘못된 사용 (전역 변수)
const supabase = createClient();

// ✅ 올바른 사용 (함수 내에서 매번 생성)
async function myServerComponent() {
  const supabase = await createClient();
  // 사용...
}
```

### 인증 상태 확인

서버 컴포넌트에서:

```typescript
const supabase = await createClient();
const { data, error } = await supabase.auth.getClaims();
if (error || !data?.claims) {
  redirect("/auth/login");
}
```

### 프록시 응답 처리

`lib/supabase/proxy.ts`의 `supabaseResponse`는 반드시 그대로 반환해야 합니다. 쿠키가 손실되면 사용자 세션이 조기 종료될 수 있습니다.

## 스타일링

- 들여쓰기: 2칸
- Tailwind CSS 유틸리티 클래스 사용
- `lib/utils.ts`의 `cn()` 함수로 조건부 클래스 병합
- CSS Variables로 테마 색상 정의

## TypeScript

- strict 모드 활성화
- 모든 신규 파일은 TypeScript로 작성
- 컴포넌트는 `.tsx`, 유틸리티는 `.ts`
