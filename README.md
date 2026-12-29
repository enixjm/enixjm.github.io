# enixjm · 프로젝트

Astro와 TypeScript로 만든 정적 포트폴리오입니다. `https://enixjm.github.io`에 배포하도록 구성했습니다.

## 로컬 실행

Node.js 24와 pnpm 11.25.0을 사용합니다.

```sh
pnpm install
pnpm dev
```

터미널에 표시되는 로컬 주소를 열면 됩니다. 기본 주소는 `http://localhost:4321`입니다.

```sh
pnpm check    # Astro / TypeScript 검사
pnpm build    # dist/에 정적 사이트 생성
pnpm preview  # 빌드 결과 확인
```

## 내 정보로 수정하기

첫 화면은 직무·소속과 연구 분야, 대표 연구·프로젝트 4개, 나머지 프로젝트, 학력·경력 및 주요 수상 요약으로 구성했습니다. 대표 작업은 LLM 튜터 연구, 국립국어원 AI 말평 경진대회 대상, H2DG, RANGER 순서이며 데스크톱에서 2×2로 배치됩니다.

- `src/data/portfolio.ts`: 프로필, 원본 프로젝트 제목·발표 정보, LLM 튜터 연구의 검증된 본문.
- `src/data/document-vqa.ts`: H2DG의 HCLT 2026 논문 기반 설명, 그림, 실험 결과와 코드·논문 링크.
- `src/data/text-simplification.ts`에 HCLT-KACL 2025 논문집 19–24쪽의 GRPO 학습 과정과 문장 비교, 평가 결과를 정리했습니다. 그림 1은 `public/projects/grpo-text-simplification/`에, 논문 원문은 학회 공식 논문집 링크로 제공합니다.
- `src/data/korean-culture-qa.ts`: AI 말평 대회의 기술서·최종 발표 기반 설명, 원본 성능 그래프, 리더보드 결과와 모델 링크.
- `src/data/ranger.ts`: RANGER 논문 기반 학습·시스템 설명, 원본 구조도와 성능·비용 비교.
- `src/data/scene-graph-vqa.ts`에 KCC 2025 논문집 593–595쪽의 질문별 서브그래프 구성 방법과 GQA 평가 결과를 정리했습니다. 그림 1은 원문에서 추출하고 표 1은 질문 유형별로 행과 열을 바꿔 표시했습니다. 논문은 DBpia로 연결합니다.
- `src/data/text-augmentation.ts`에 한국통신학회 2024년 하계 발표 논문의 뉴스 분류 F1과 요약 평가 지표를 정리했습니다. `unit-score` 표의 두 번째 열에 0~1 범위의 값을 입력하면 막대 길이가 자동으로 조정됩니다.
- `src/data/music-transcription.ts`에 Cantabile의 악보 인식과 연주 피드백을 정리했습니다. 2021년 한국지능정보시스템학회 추계 발표자료의 그림과 사례별 인식 건수, App Store 1.0.8 등록 화면을 사용했습니다.
- `src/data/project-notes.ts`는 접근 물체 경고 시스템의 **예시 초안**입니다. 자료로 확인되지 않은 설명이 포함됩니다.
- `src/data/resume.ts`: 원본 이력서에서 정리한 전체 정보의 보관용 데이터.
- `src/pages/index.astro`: 대표 연구와 소개의 배치, 간략한 경력·수상 내역.
- `src/components/SiteHeader.astro`: 이름, 직무·소속, 연구 분야와 연락처.
- `src/components/FeaturedProject.astro`: 대표 연구의 그림·제목·설명 배치.
- `src/components/CompetitionAward.astro`: AI 말평 대상·장관상·가 유형 1위를 표시하는 메인 수상 카드. 상세 페이지의 원본 성능 그래프는 유지합니다.
- `src/pages/projects/index.astro`: 전체 연구·프로젝트 목록.
- `src/pages/projects/[slug].astro`: 상세 페이지. 프로젝트마다 자유로운 목차를 사용합니다.
- `src/styles/global.css`: 색상, 글꼴, 간격과 반응형 스타일.

### 예시 초안 교정

`project-notes.ts`의 각 프로젝트를 하나씩 수정합니다. `description`은 목록의 짧은 설명, `tags`는 주제·기술, `sections`는 상세 본문입니다. 담당 작업은 별도 항목으로 나누지 않고 저자 정보를 발표 정보와 함께 표시합니다. **설명, 기술과 구조도를 모두 확인한 뒤 해당 프로젝트의 `draft`를 `false`로 바꾸면 ‘예시 초안’ 표시가 사라집니다.** 현재 가상 성능 수치는 넣지 않았습니다. 논문 제목과 발표 상태는 제공된 이력서 기준이며 최신 상태로 직접 수정할 수 있습니다.

`shortTitle`은 화면에서 읽기 쉬운 짧은 제목입니다. 원래 논문 제목인 `title`도 전체 목록과 상세 화면에 유지됩니다. `featured` 숫자가 있는 프로젝트가 메인에 표시되며 숫자 순서로 배치됩니다. `thumbnail`은 대표 연구 목록의 그림, `cover`는 상세 첫 그림입니다. `paper`에는 공개 논문 페이지 주소 또는 공개를 승인한 PDF 경로를 넣습니다. 사용자 확인에 따라 H2DG 논문과 대회 기술서는 PDF로 제공하며, RANGER 원고 PDF는 저장소와 배포 파일에 포함하지 않습니다.

대표 카드와 목록의 소개 문구는 `description`, 상세 페이지 도입부는 `abstract`에서 따로 수정합니다. `abstract`를 생략하면 상세 페이지에도 `description`을 표시합니다.

상세 본문은 `sections` 배열에 주제에 맞는 제목과 순서로 작성합니다. 각 섹션의 `blocks`에는 문단(`text`), 용어와 설명(`definitions`의 `items`에 `{ term, detail }`을 추가), 그림(`figure`), 표(`table`)를 넣을 수 있습니다. `slug`는 공개한 주소를 유지하려면 변경하지 마세요.

논문 외 자료는 `resources`에 `{ label, href }` 형식으로 추가합니다. 각 섹션의 `sources`에는 본문과 표를 뒷받침하는 출처 링크를 같은 형식으로 넣습니다. 표의 `highlightedRows`는 강조할 행의 0부터 시작하는 번호입니다.

한국문화 질의응답의 방법·학습 설정은 모델 기술서 v3.0(2025.08.10), 비교 그래프는 최종 발표(2025.10.02)를 따릅니다. 선다형 비교 수치·최종 투표 규칙은 두 자료가 달라 최종 발표를 우선했습니다. 대회 조건·리더보드·수상은 국립국어원 공식 페이지를 2026.12.14 확인해 반영했습니다. 상위 5개 팀 표는 공식 순위와 점수이며, 유형별 순위는 49개 팀 대표 제출의 반올림 전 점수로 계산했습니다. 가 유형 1위는 정량 평가 결과이며, 최종 대상은 정성·발표 평가를 포함한 별도 결과입니다. 성능 그림 3개는 PPTX의 원본 이미지이며, 기술서 PDF와 함께 `public/projects/korean-culture-qa/`에 있습니다.

RANGER는 제공된 `284.pdf`의 Figure 1과 표 1·2를 반영했습니다. 구조도는 PDF 3쪽의 그림 영역을 300dpi로 렌더링한 것이며, 수치를 다시 그리거나 수정하지 않았습니다. 그림은 `public/projects/ranger/`에 있습니다. 논문 PDF는 업로드하지 않으며 공개 논문 주소가 확인되면 외부 링크로 연결합니다. 생성 토큰과 처리 토큰, F1과 EM을 구분하며, CoRAG와의 학습 조건 차이·조기 종료의 한계도 본문에 명시했습니다. 발표 상태는 사용자 확인(2026.12.21)에 따라 EACL 2027 Industry Track 게재 승인으로 반영했습니다. 공동 1저자가 아니라는 사용자 정정을 반영해 저자 순위는 표시하지 않습니다.

RANGER 게재 후 링크를 복구할 때는 `src/data/ranger.ts`에 주석으로 남긴 `paper` 항목을 사용합니다. 사용자가 제공한 OpenReview 주소와 본문 출처의 쪽 번호를 함께 기록해 두었습니다. 로그인 없이 열리는 최종 주소를 확인해 주석을 해제하고, ACL Anthology에 게재되면 해당 주소로 교체합니다. 본문의 `sections.sources`도 최종본의 쪽 번호를 확인해 연결합니다.

```ts
{
  id: 'evidence-retrieval',
  title: '근거를 찾는 방법',
  blocks: [
    { type: 'text', text: '실제 프로젝트 내용을 작성합니다.' },
  ],
}
```

그림은 `public/projects/<slug>/`에 넣습니다. `figure`에는 `src`, `alt`, `caption`, `width`, `height`를 적습니다. 수치 표의 `table`에는 `caption`, `columns`, `rows`, `note`를 적습니다. LLM 튜터 연구는 대표 카드와 상세 페이지 상단에 논문 Figure 2를, 본문에는 Figure 1·3과 표 1을 표시합니다. H2DG는 제공된 HCLT 2026 논문 버전을 기준으로 원제와 내용을 정리했으며, 원본 구조도·그림 2·표 1과 2의 수치를 사용합니다. 관련 그림과 공개를 승인한 논문 PDF는 `public/projects/agentic-document-vqa/`에 있습니다.

`profile.email`은 텍스트로 표시되며 주소 옆에 이메일 복사 버튼이 있습니다. GitHub 주소도 생략하지 않습니다. 사이트의 기본 주소는 `/`, 전체 목록은 `/projects/`, 상세 주소는 `/projects/<slug>/`입니다.

## GitHub Pages 배포

1. [저장소의 Pages 설정](https://github.com/enixjm/enixjm.github.io/settings/pages)에서 **Build and deployment → Source → GitHub Actions**를 선택합니다.
2. 변경 사항과 `pnpm-lock.yaml`을 커밋하고 `main` 브랜치에 push합니다.
3. 저장소의 **Actions** 탭에서 `Deploy portfolio to GitHub Pages` 실행 결과를 확인합니다.
4. 배포 성공 후 `https://enixjm.github.io`에서 확인합니다.

Pull request에서는 검사와 빌드만 실행합니다. `main`에 push하거나 Actions에서 수동 실행하면 배포합니다.

`enixjm.github.io`는 사용자 사이트 저장소이므로 `astro.config.mjs`에 `base`를 추가하지 않습니다. 주소를 변경할 경우 `site`, `public/robots.txt`의 사이트맵 주소, 프로필의 GitHub 링크를 함께 수정하세요.

참고: [Astro 공식 GitHub Pages 배포 안내](https://docs.astro.build/en/guides/deploy/github/)
