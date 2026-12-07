# AI 콘텐츠 플래너

키워드 하나로 유튜브 영상 기획안(제목 3안, 썸네일 컨셉, 대본 구조, 영상 컨셉)을 만들어 주는 웹앱입니다.

**데모:** https://ai-content-planner-phi.vercel.app

## 만든 이유

영상 편집과 기획을 함께 맡으면서, 제목을 고르고 썸네일 방향과 대본 흐름을 잡는 기획 단계가 편집보다 오래 걸리는 경우가 많았습니다. 그 사고 과정을 입력 몇 개로 정리할 수 있게 만들었습니다.

## 주요 기능

| 기능 | 설명 |
| --- | --- |
| 기획안 생성 | 키워드 입력 시 제목 3안, 썸네일 컨셉, 대본 구조, 영상 컨셉을 한 번에 생성 |
| 채널 맞춤 설정 | 장르, 타깃 연령, 톤앤매너, 영상 포맷(롱폼·쇼츠) 선택 |
| 연관 주제 추천 | 다음 영상으로 이어갈 주제 제안 |
| PDF 저장 | 기획안 전체를 PDF로 저장 |
| 오류 안내 | API 오류를 한국어로 안내하고 재시도 버튼 제공 |

## 기술 스택

React, Vite, Gemini API, Vercel(배포·서버 함수), jsPDF, html2canvas

## 구조

```
브라우저 (React)  →  /api/generate (Vercel 서버 함수)  →  Gemini API
```

처음에는 브라우저에서 AI API를 바로 호출했는데, 이 방식은 배포된 사이트에서 API 키가 그대로 드러납니다. 지금은 서버 함수가 키를 보관하고 대신 호출하도록 바꿨습니다. 모델명도 환경변수(`GEMINI_MODEL`)로 분리해, 모델이 종료돼도 코드 수정 없이 교체할 수 있습니다.

## 로컬 실행

```bash
git clone https://github.com/yooona12/ai-content-planner.git
cd ai-content-planner
npm install
cp .env.example .env   # .env에 GEMINI_API_KEY 입력
npx vercel dev          # 화면 + 서버 함수(api/)를 함께 실행
```

`npm run dev`는 화면만 띄우므로 AI 기능을 쓰려면 `vercel dev`로 실행해야 합니다. Gemini API 키는 [Google AI Studio](https://aistudio.google.com)에서 발급받을 수 있습니다.
