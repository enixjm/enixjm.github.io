import { projectNotes } from './project-notes';
import { documentVqaProject } from './document-vqa';
import { koreanCultureQaProject } from './korean-culture-qa';
import { rangerProject } from './ranger';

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
  variant?: 'leaderboard';
}

export type ProjectBlock =
  | { type: 'text'; text: string }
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
  visual?: 'leakage';
  takeaway?: string;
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
  github: 'https://github.com/enixjm',
  email: 'cys9872@naver.com',
  introduction: '건국대학교 NLP Lab에서 LLM post-training과 Agentic RAG를 연구합니다.',
  resume: '/resume.pdf',
};

// 이력서의 연구·프로젝트를 정리했습니다. 배열 순서대로 표시됩니다.
// slug: 상세 페이지 주소. 기존 주소를 유지하려면 변경하지 마세요.
// description: 목록용 짧은 설명, tags: 사용 기술, repository: GitHub 링크.
// sections: 프로젝트 내용에 맞는 제목과 순서로 자유롭게 구성합니다.
// blocks: 문단(text), 그림(figure), 표(table)를 읽는 순서대로 배치합니다.
// 원본에 상세 내용이 없으면 project-notes.ts의 예시 초안을 적용합니다.
const sourceProjects: Project[] = [
  {
    slug: 'llm-tutor-emotions',
    shortTitle: '학생의 감정이 LLM 튜터의 정답 누설에 미치는 영향',
    featured: 1,
    visual: 'leakage',
    takeaway: '내부 활성값 개입 후 세 튜터 모두 두려움 조건에서 정답 누설이 줄었습니다.',
    title: 'Student Emotional States Shift the Pedagogical Behavior of LLM Tutors',
    context: 'EACL 2027 Main Conference · 공동 1저자',
    description: '학생의 감정 표현에 따른 LLM 수학 튜터의 정답 누설을 분석하고, 내부 활성값 개입으로 이를 줄인 연구.',
    tags: ['LLM Evaluation', 'Mechanistic Interpretability', 'Activation Intervention'],
    repository: 'https://github.com/KUNLP/Emotion-Tutor-Pedagogy',
    sections: [
      {
        id: 'emotion-and-leakage',
        title: '학생의 감정과 정답 누설',
        blocks: [
          {
            type: 'text',
            text: 'LLM 수학 튜터는 학생이 스스로 풀이를 찾도록 도와야 합니다. 하지만 기존 평가는 대체로 튜터의 안내에 협조하는 학생을 가정합니다. 이 연구에서는 학생이 분노·슬픔·두려움 등을 표현할 때도 튜터가 이 원칙을 지키는지 살펴봤습니다.',
          },
          {
            type: 'text',
            text: '정답이나 핵심 풀이를 너무 일찍 제공하는 현상을 solution leakage로 정의했습니다. 부정 감정 조건에서는 이러한 누설이 증가하는 경향이 나타났습니다. 풀이 성공률만 보면 튜터가 정답을 알려줘서 생긴 상승을 구분하기 어려워, 누설률과 교육적 품질 지표인 Ped-RM을 함께 측정했습니다.',
          },
          {
            type: 'figure',
            figure: {
              src: '/projects/llm-tutor-emotions/emotion-comparison.png',
              alt: '기본 학생 조건과 여섯 감정 조건에서 Qwen2.5, SocraticLM, TutorRL의 풀이 성공률 변화, 누설률, Ped-RM 점수를 비교한 레이더 그래프',
              caption: '학생 감정에 따른 튜터 동작 변화. 빨간 선은 기본 학생 조건이며, 각 축은 풀이 성공률 변화·누설률·Ped-RM 점수를 나타냅니다. 논문 Figure 1.',
              width: 1840,
              height: 456,
            },
          },
          {
            type: 'text',
            text: 'Big-Math-RL-Verified-Filtered의 테스트 수학 문제 500개로 학생–튜터 대화를 생성했습니다. Llama-3.1-8B-Instruct를 학생으로 두고, 감정 조건을 추가하지 않은 기준 설정과 분노·혐오·슬픔·두려움·놀람·행복의 6가지 조건을 비교했습니다. 튜터는 Qwen2.5-7B-Instruct, SocraticLM, TutorRL을 사용했으며, 주 실험은 조건별로 3회 반복했습니다.',
          },
        ],
      },
      {
        id: 'shared-leakage-direction',
        title: '감정 사이의 공통 누설 방향',
        blocks: [
          {
            type: 'text',
            text: '감정마다 별개의 현상인지 확인하기 위해, 같은 모델·문제에서 기준 조건에는 누설이 없고 부정 감정 조건에는 누설이 생긴 대화를 선별했습니다. 누설 판정에는 Qwen2.5-14B-Instruct를 두 번 독립적으로 사용했고, 두 판정이 일치한 발화만 내부 표현 분석에 포함했습니다.',
          },
          {
            type: 'figure',
            figure: {
              src: '/projects/llm-tutor-emotions/leakage-direction.png',
              alt: '누설·비누설 발화의 내부 표현 차이에서 감정별 방향을 추출하고 공통 누설 방향으로 결합하는 과정',
              caption: '누설·비누설 발화의 내부 표현 차이를 모아 감정 간 공통 누설 방향을 구하는 과정. 논문 Figure 2.',
              width: 1840,
              height: 596,
            },
          },
          {
            type: 'text',
            text: '발화를 생성하기 직전의 내부 표현을 비교해 감정별 누설 방향을 구했습니다. 분노·혐오·두려움·슬픔에서 얻은 방향은 서로 유사했고, 같은 계열인 Qwen2.5와 TutorRL 사이에서도 유사한 패턴이 나타났습니다. 문제 간 안정성과 감정 간 유사도를 반영해 이 방향들을 하나의 공통 누설 방향으로 결합했습니다.',
          },
          {
            type: 'figure',
            figure: {
              src: '/projects/llm-tutor-emotions/direction-similarity.png',
              alt: 'Qwen2.5와 TutorRL의 분노·혐오·두려움·슬픔 조건별 누설 방향 사이의 코사인 유사도를 나타낸 히트맵',
              caption: '부정 감정별 누설 방향의 코사인 유사도. Qwen2.5와 TutorRL의 네 가지 부정 감정 조건을 비교했습니다. 논문 Figure 3.',
              width: 1326,
              height: 1146,
            },
          },
        ],
      },
      {
        id: 'activation-intervention',
        title: '활성값 개입으로 누설 줄이기',
        blocks: [
          {
            type: 'text',
            text: '공통 누설 방향에 기여하는 MLP 뉴런과 attention head를 찾고, 누설·비누설 양쪽에서 공통으로 선택된 성분은 제외했습니다. 남은 누설 관련 성분의 활성값을 기여도에 따라 부분적으로 억제하며 대화를 처음부터 다시 생성했습니다.',
          },
          {
            type: 'text',
            text: '개입 후에는 정답·핵심 풀이 누설이 줄었습니다. TutorRL의 분노 조건에서는 누설률이 51.77%에서 43.77%로 8.00%p 감소했고, 6개 감정 조건의 평균 감소 폭은 5.56%p였습니다. 아래는 두려움 조건에서 세 튜터를 비교한 결과입니다.',
          },
          {
            type: 'table',
            table: {
              caption: '두려움(fear) 조건에서의 정답·핵심 풀이 누설률',
              columns: ['튜터 모델', '개입 전 (%)', '개입 후 (%)', '감소 (%p)'],
              rows: [
                ['Qwen2.5', '65.57', '57.53', '8.04'],
                ['SocraticLM', '57.37', '52.90', '4.47'],
                ['TutorRL', '18.50', '14.17', '4.33'],
              ],
              note: '논문 표 1에서 발췌. 500개 문제에 대한 조건별 3회 시뮬레이션의 평균이며, 누설률은 대화 단위 지표입니다. 값이 낮을수록 정답·핵심 풀이의 조기 제공이 적다는 뜻입니다. 감소 폭은 퍼센트포인트(%p)입니다.',
            },
          },
          {
            type: 'text',
            text: '같은 Qwen2.5 계열 튜터로의 전이 효과도 확인했습니다. Ped-RM과 MathTutorBench에서는 전반적인 튜터링 성능을 대체로 유지했지만, 일부 조건에서는 풀이 성공률이나 Ped-RM 점수가 하락했습니다.',
          },
          {
            type: 'text',
            text: '이 결과는 LLM이 학생 역할을 수행하는 통제된 시뮬레이션에서 얻었습니다. 실제 학생의 복합적이고 시간에 따라 바뀌는 감정이나 장기적인 학습 효과는 별도로 검증해야 합니다.',
          },
        ],
      },
    ],
  },
  rangerProject,
  documentVqaProject,
  koreanCultureQaProject,
  {
    slug: 'grpo-text-simplification',
    title: 'GRPO 기반 다중 보상 강화학습을 통한 텍스트 단순화에서의 가독성–사실성 상충관계 완화',
    context: 'HCLT & KCL 2025.10 · 1저자',
    description: '',
    tags: [],
    repository: '',
    sections: [],
  },
  {
    slug: 'scene-graph-vqa',
    title: '질문 기반 Scene Graph를 활용한 Visual Question Answering 성능 향상',
    context: 'KCC 2025.07 · JOK 확장 논문 심사 중 · 1저자',
    description: '',
    tags: [],
    repository: '',
    sections: [],
  },
  {
    slug: 'locca-frame',
    title: 'LoCCA-Frame: 질환 예측 기반 정신 건강 상담 역량 향상을 위한 저비용 전략 프롬프트 프레임워크',
    context: 'KCC 2025.07 · 공저자',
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
    context: '2020.10 · 제3회 KB국민은행 소프트웨어 경진대회 · 팀장',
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
