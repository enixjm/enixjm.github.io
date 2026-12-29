import { projectNotes } from './project-notes';
import { documentVqaProject } from './document-vqa';
import { koreanCultureQaProject } from './korean-culture-qa';
import { rangerProject } from './ranger';
import { textSimplificationProject } from './text-simplification';

export interface ProjectFigure {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectTable {
  caption: string;
  columns: string[];
  rows: string[][];
  note: string;
  highlightedRows?: number[];
  variant?: 'leaderboard' | 'comparison';
}

export type ProjectBlock =
  | { type: 'text'; text: string }
  | { type: 'definitions'; items: { term: string; detail: string }[] }
  | { type: 'figure'; figure: ProjectFigure }
  | { type: 'table'; table: ProjectTable };

export interface Project {
  slug: string;
  title: string;
  context: string;
  description: string;
  tags: string[];
  repository: string;
  paper?: string;
  resources?: { label: string; href: string }[];
  thumbnail?: ProjectFigure;
  cover?: ProjectFigure;
  shortTitle?: string;
  featured?: number;
  abstract?: string;
  draft?: boolean;
  sections: {
    id: string;
    title: string;
    blocks: ProjectBlock[];
    sources?: { label: string; href: string }[];
  }[];
}

export const profile = {
  name: '최연석',
  field: 'AI / NLP Engineer',
  affiliation: 'Konkuk University',
  researchAreas: ['LLM Post-Training', 'Agentic RAG', 'Multimodal AI'],
  github: 'https://github.com/enixjm',
  email: 'cys9872@naver.com',
};

const leakageDirection: ProjectFigure = {
  src: '/projects/llm-tutor-emotions/leakage-direction.png',
  alt: '누설·비누설 발화의 내부 표현 차이에서 감정별 방향을 추출하고 공통 누설 방향으로 결합하는 과정',
  caption: '그림 2. 누설 발화와 비누설 발화의 내부 표현을 비교하여 감정별 누설 방향을 구한 뒤 공통 방향을 추정하는 과정.',
  width: 1840,
  height: 596,
};

// 이력서의 연구·프로젝트를 정리했습니다. 배열 순서대로 표시됩니다.
// slug: 상세 페이지 주소. 기존 주소를 유지하려면 변경하지 마세요.
// description: 목록과 대표 카드용 설명, abstract: 상세 페이지 도입부와 검색 결과 요약.
// sections: 프로젝트 내용에 맞는 제목과 순서로 자유롭게 구성합니다.
// blocks: 문단(text), 용어와 설명(definitions), 그림(figure), 표(table)를 읽는 순서대로 배치합니다.
// 원본에 상세 내용이 없으면 project-notes.ts의 예시 초안을 적용합니다.
const sourceProjects: Project[] = [
  {
    slug: 'llm-tutor-emotions',
    shortTitle: '학생 감정에 따른 LLM 튜터의 정답 누설 분석',
    featured: 1,
    thumbnail: leakageDirection,
    cover: leakageDirection,
    abstract: '수학 문제 풀이 대화에서 학생 모델이 분노·혐오·슬픔을 표현한 경우, LLM 튜터가 정답을 먼저 제시하는 비율이 높았다. 정답을 누설한 응답에 공통으로 나타나는 내부 표현을 찾아 세 튜터의 활성값을 조절한 결과, 여섯 가지 감정 조건 모두에서 정답 누설률이 감소하였다.',
    title: 'Student Emotional States Shift the Pedagogical Behavior of LLM Tutors',
    context: 'EACL 2027 Main Conference · 공동 1저자',
    description: '여섯 가지 감정 조건에서 LLM 튜터 3종의 응답 비교. 내부 활성값 조절로 TutorRL의 정답 누설률 평균 5.56%p 감소.',
    tags: ['LLM Evaluation', 'Mechanistic Interpretability', 'Activation Intervention'],
    repository: 'https://github.com/KUNLP/Emotion-Tutor-Pedagogy',
    sections: [
      {
        id: 'emotion-and-leakage',
        title: '학생의 감정 조건과 정답 누설률',
        blocks: [
          {
            type: 'text',
            text: '튜터가 정답을 직접 제시해도 학생의 풀이 성공률은 높아질 수 있다. 학생이 스스로 답을 도출하기 전에 튜터가 정답이나 핵심 풀이 단계를 제시하는 현상을 정답 누설(solution leakage)로 정의하였다. 전체 대화 중 이러한 발화가 한 번 이상 나타난 대화의 비율을 누설률로 계산하였다.',
          },
          {
            type: 'text',
            text: 'Big-Math-RL-Verified-Filtered의 수학 문제 500개를 사용하였다. 학생 역할은 Llama-3.1-8B-Instruct가, 튜터 역할은 Qwen2.5-7B-Instruct, SocraticLM, TutorRL이 맡았다. 학생의 문제 풀이 지침은 고정하고 감정을 지정하지 않은 대조 조건과 여섯 가지 감정 조건에서 각각 3회씩 대화를 생성하였다.',
          },
          {
            type: 'figure',
            figure: {
              src: '/projects/llm-tutor-emotions/emotion-comparison.png',
              alt: '기본 학생 조건과 여섯 감정 조건에서 Qwen2.5, SocraticLM, TutorRL의 풀이 성공률 변화, 누설률, Ped-RM 점수를 비교한 레이더 그래프',
              caption: '그림 1. 감정 조건별 정답 누설률, 풀이 성공률 변화 및 교수 행동 평가 점수(Ped-RM). 붉은 선은 대조 조건을 나타낸다.',
              width: 1840,
              height: 456,
            },
          },
          {
            type: 'text',
            text: '학생 모델이 튜터와 대화하기 전과 후에 각각 8회씩 독립적으로 문제를 풀도록 하여 성공률의 변화를 측정하였다. 일부 감정 조건에서는 풀이 성공률과 정답 누설률이 함께 상승하였다. 이 경우 성공률의 향상만으로는 학생이 스스로 문제를 해결했는지 판단하기 어렵다.',
          },
        ],
      },
      {
        id: 'shared-leakage-direction',
        title: '감정 간 공통 누설 방향 추정',
        blocks: [
          {
            type: 'text',
            text: '동일한 문제와 튜터를 사용한 대조 조건의 대화와 감정 조건의 대화를 짝지었다. 이 중 감정 조건에서만 정답이 누설된 쌍을 선별하였다. Qwen2.5-14B-Instruct로 각 발화를 두 차례 독립적으로 평가하고, 누설 여부에 대한 판정이 일치한 발화만 사용하였다.',
          },
          {
            type: 'text',
            text: '누설 발화와 비누설 발화를 생성하기 직전의 내부 표현을 비교하고, 두 표현의 차이가 가리키는 방향을 감정별로 추정하였다. Qwen2.5와 TutorRL 모두에서 분노·혐오·슬픔·두려움 조건의 누설 방향이 서로 유사하였다.',
          },
          {
            type: 'figure',
            figure: {
              src: '/projects/llm-tutor-emotions/direction-similarity.png',
              alt: 'Qwen2.5와 TutorRL의 분노·혐오·두려움·슬픔 조건별 누설 방향 사이의 코사인 유사도를 나타낸 히트맵',
              caption: '그림 3. Qwen2.5와 TutorRL에서 추출한 감정별 누설 방향 간 코사인 유사도.',
              width: 1326,
              height: 1146,
            },
          },
        ],
      },
      {
        id: 'activation-intervention',
        title: '활성값 제어의 효과와 모델 간 전이',
        blocks: [
          {
            type: 'text',
            text: '문제 간 일관성과 감정 간 유사도가 높은 방향에 더 큰 가중치를 부여하여 공통 누설 방향을 구하였다. 이 방향에 기여하는 MLP 뉴런과 어텐션 헤드를 선별하였다. 누설 발화와 비누설 발화에서 공통으로 선택된 요소는 제외하고 나머지 요소의 활성값을 억제하였다.',
          },
          {
            type: 'text',
            text: 'Qwen2.5에서 추정한 방향을 같은 모델 계열의 SocraticLM과 TutorRL에도 적용하였다. 각 튜터의 모든 응답 생성 단계에서 활성값을 제어하며 대화를 처음부터 다시 생성하였다.',
          },
          {
            type: 'table',
            table: {
              caption: '활성값 제어에 따른 정답 누설률 감소 폭(%p)',
              columns: ['감정', 'Qwen2.5', 'SocraticLM', 'TutorRL'],
              rows: [
                ['분노', '3.43', '1.27', '8.00'],
                ['혐오', '2.26', '1.23', '7.43'],
                ['슬픔', '4.50', '2.17', '6.93'],
                ['두려움', '8.04', '4.47', '4.33'],
                ['놀람', '4.57', '0.63', '4.23'],
                ['행복', '4.03', '0.97', '2.43'],
                ['평균', '4.47', '1.79', '5.56'],
              ],
              highlightedRows: [6],
              note: '논문 표 1의 개입 전 누설률에서 개입 후 누설률을 뺀 값이다. 마지막 행은 여섯 감정 조건의 산술평균이다.',
            },
          },
          {
            type: 'text',
            text: '평균 감소 폭은 TutorRL에서 5.56%p로 가장 컸다. 특히 분노 조건에서 누설률이 51.77%에서 43.77%로 낮아졌다. 반면 Qwen2.5와 SocraticLM에서는 두려움 조건에서 감소 폭이 가장 컸다.',
          },
          {
            type: 'text',
            text: '슬픔 조건의 Qwen2.5에서는 정답 누설률이 4.50%p 감소하면서 학생의 풀이 성공률은 더 크게 향상되었다. 대화 전후의 성공률 차이(Δ solve rate)는 개입 전 18.83%p에서 개입 후 21.89%p로 증가하였다.',
          },
          {
            type: 'text',
            text: 'MathTutorBench에서 평가한 수학 지식, 학생 이해 및 교수 능력은 전반적으로 유지되었다. 다만 일부 감정 조건에서는 풀이 성공률이나 Ped-RM 점수가 하락하였다. 학생 역할을 언어 모델이 수행하였으므로 실제 학습자의 장기적인 학습 효과는 별도의 검증이 필요하다.',
          },
        ],
      },
    ],
  },
  rangerProject,
  documentVqaProject,
  koreanCultureQaProject,
  textSimplificationProject,
  {
    slug: 'scene-graph-vqa',
    title: '질문 기반 Scene Graph를 활용한 Visual Question Answering 성능 향상',
    context: 'KCC 2025.07 · 우수논문상 · JOK 확장 논문 심사 중 · 1저자',
    description: '',
    tags: [],
    repository: '',
    sections: [],
  },
  {
    slug: 'music-transcription',
    title: '악보 이미지 MusicXML 변환 및 온디바이스 피아노 전사',
    context: '2021.06–2021.12 · SW 마에스트로 · ML / Backend',
    description: '',
    tags: [],
    repository: '',
    sections: [],
  },
  {
    slug: 'vision-object-warning',
    title: '실시간 Vision 기반 접근 물체 경고 시스템',
    context: '2020 · 제3회 KB국민은행 소프트웨어 경진대회 · 특별상 · 팀장',
    description: '',
    tags: [],
    repository: '',
    sections: [],
  },
];

// 자료가 부족한 프로젝트의 예시 설명은 project-notes.ts에서 따로 교정합니다.
export const projects: Project[] = sourceProjects.map((project) => ({
  ...project,
  ...projectNotes[project.slug],
}));
