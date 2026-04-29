# 운동 맞춤 추천 서비스 (P0 구조)

React(Vite) + Tailwind CSS를 기준으로, PRD의 P0 기능인 온보딩 설문과 결과 페이지 중심 구조입니다.

## 폴더 구조

```text
.
├─ public/
├─ src/
│  ├─ app/
│  │  ├─ App.jsx
│  │  └─ routes.jsx
│  ├─ pages/
│  │  ├─ StartPage.jsx
│  │  ├─ OnboardingPage.jsx
│  │  └─ ResultPage.jsx
│  ├─ features/
│  │  ├─ onboarding/
│  │  │  ├─ components/
│  │  │  │  └─ QuestionStep.jsx
│  │  │  ├─ config/
│  │  │  │  └─ questions.js
│  │  │  └─ model/
│  │  │     └─ useOnboardingSurvey.js
│  │  └─ result/
│  │     ├─ components/
│  │     │  └─ ResultCard.jsx
│  │     └─ lib/
│  │        └─ recommendationEngine.js
│  ├─ shared/
│  │  ├─ data/
│  │  │  └─ exercises.js
│  │  └─ ui/
│  │     └─ Button.jsx
│  ├─ main.jsx
│  └─ index.css
├─ index.html
├─ package.json
└─ vite.config.js
```

## 설계 포인트

- `features/onboarding`: 질문 6개, 단일 질문 화면, 다음 버튼 활성화 조건 처리
- `features/result`: 추천 카드, 추천 이유 문구, 0개 결과 예외 처리
- `shared/data/exercises.js`: 추천 대상 운동 메타(예산/목적/실내외/혼자-같이/시간대/성향)
- `pages`: 화면 단위 조합만 담당, 추천 계산 로직은 `features/result/lib`에 분리
