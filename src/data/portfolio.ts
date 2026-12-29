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
  affiliation: 'Konkuk University',
  researchAreas: ['LLM Post-Training', 'Agentic RAG', 'Multimodal AI'],
  github: 'https://github.com/enixjm',
  email: 'cys9872@naver.com',
};

const leakageDirection: ProjectFigure = {
  src: '/projects/llm-tutor-emotions/leakage-direction.png',
  alt: '누설·비누설 발화의 내부 표현 차이에서 감정별 방향을 추출하고 공통 누설 방향으로 결합하는 과정',
  caption: '그림 2. 정답 누설 여부에 따른 내부 표현의 차이로부터 감정별 누설 방향과 공통 누설 방향을 추출하는 과정.',
  width: 1840,
  height: 596,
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
    shortTitle: '학생 감정에 따른 LLM 튜터의 정답 누설 분석',
    featured: 1,
    thumbnail: leakageDirection,
    cover: leakageDirection,
    takeaway: '학생이 두려움을 표현한 대화에서 모델별 정답 누설률 4.33~8.04%p 감소.',
    title: 'Student Emotional States Shift the Pedagogical Behavior of LLM Tutors',
    context: 'EACL 2027 Main Conference · 공동 1저자',
    description: '여섯 가지 감정 조건에서 LLM 튜터 3종의 응답 비교. 내부 활성값 조절로 TutorRL의 정답 누설률 평균 5.56%p 감소.',
    tags: ['LLM Evaluation', 'Mechanistic Interpretability', 'Activation Intervention'],
    repository: 'https://github.com/KUNLP/Emotion-Tutor-Pedagogy',
    sections: [
      {
        id: 'emotion-and-leakage',
        title: '학생의 감정 표현이 튜터의 정답 누설에 미치는 영향',
        blocks: [
          {
            type: 'text',
            text: '기존 LLM 튜터 평가에서는 주로 튜터의 지시에 협조적인 학생을 가정한다. 본 연구에서는 동일한 수학 문제와 튜터 모델에 대해 학생의 감정 조건을 달리하여 튜터의 응답 변화를 분석하였다.',
          },
          {
            type: 'text',
            text: '튜터가 학생에게 정답이나 핵심 풀이를 먼저 제공하는 현상을 정답 누설(solution leakage)로 정의하였다. 정답을 제공하는 경우에도 풀이 성공률이 상승할 수 있으므로, 교육적 적절성을 평가하기 위해 성공률 변화와 함께 정답 누설률 및 Ped-RM 점수를 측정하였다.',
          },
          {
            type: 'figure',
            figure: {
              src: '/projects/llm-tutor-emotions/emotion-comparison.png',
              alt: '기본 학생 조건과 여섯 감정 조건에서 Qwen2.5, SocraticLM, TutorRL의 풀이 성공률 변화, 누설률, Ped-RM 점수를 비교한 레이더 그래프',
              caption: '그림 1. 학생의 감정 조건별 풀이 성공률 변화, 정답 누설률 및 Ped-RM 점수. 적색 선은 감정을 지정하지 않은 대조 조건을 나타낸다.',
              width: 1840,
              height: 456,
            },
          },
          {
            type: 'text',
            text: 'Big-Math-RL-Verified-Filtered의 수학 문제 500개를 대상으로 Llama-3.1-8B-Instruct를 학생 모델로, Qwen2.5-7B-Instruct, SocraticLM, TutorRL을 튜터 모델로 사용하였다. 대조 조건과 여섯 가지 감정 조건(분노, 혐오, 슬픔, 두려움, 놀람, 행복)에서 각각 3회 실험하였다. 부정적 감정 조건에서는 대조 조건에 비해 정답 누설률이 증가하는 경향을 보였다.',
          },
        ],
      },
      {
        id: 'shared-leakage-direction',
        title: '감정 조건별 정답 누설 방향 추출',
        blocks: [
          {
            type: 'text',
            text: '동일한 튜터와 문제에 대해 학생의 감정 조건을 변경한 경우에만 정답 누설이 발생한 대화 쌍을 선별하였다. Qwen2.5-14B-Instruct로 각 발화의 누설 여부를 독립적으로 두 차례 판정하고, 두 판정이 일치한 발화만 분석에 포함하였다.',
          },
          {
            type: 'text',
            text: '누설 발화와 비누설 발화를 생성하기 직전의 내부 표현 차이로부터 감정별 누설 방향을 추출하였다. 분노·혐오·두려움·슬픔 조건에서 추출한 방향은 서로 유사하였으며, Qwen2.5와 TutorRL에서도 유사한 양상을 관찰하였다. 문제 간 방향의 일관성과 감정 간 유사도를 반영하여 공통 누설 방향을 산출하였다.',
          },
          {
            type: 'figure',
            figure: {
              src: '/projects/llm-tutor-emotions/direction-similarity.png',
              alt: 'Qwen2.5와 TutorRL의 분노·혐오·두려움·슬픔 조건별 누설 방향 사이의 코사인 유사도를 나타낸 히트맵',
              caption: '그림 3. Qwen2.5와 TutorRL에서 추출한 부정적 감정 조건별 누설 방향 간 코사인 유사도.',
              width: 1326,
              height: 1146,
            },
          },
        ],
      },
      {
        id: 'activation-intervention',
        title: '내부 활성값 제어에 따른 누설률 변화',
        blocks: [
          {
            type: 'text',
            text: '공통 누설 방향에 기여하는 MLP 뉴런과 어텐션 헤드를 식별하였다. 누설 발화와 비누설 발화에서 공통으로 선택된 요소를 제외한 후, 나머지 요소의 활성값을 기여도에 따라 억제하였다. 개입 효과는 대화 전체를 다시 생성하여 평가하였다.',
          },
          {
            type: 'text',
            text: 'TutorRL의 정답 누설률은 여섯 감정 조건에서 평균 5.56%p 감소하였다. 분노 조건에서는 51.77%에서 43.77%로 8.00%p 감소하였으며, 두려움 조건에서는 세 튜터 모델 모두에서 감소가 관찰되었다.',
          },
          {
            type: 'table',
            table: {
              caption: '두려움 조건에서의 활성값 제어 전후 정답 누설률',
              columns: ['튜터 모델', '개입 전 (%)', '개입 후 (%)', '감소 (%p)'],
              rows: [
                ['Qwen2.5', '65.57', '57.53', '8.04'],
                ['SocraticLM', '57.37', '52.90', '4.47'],
                ['TutorRL', '18.50', '14.17', '4.33'],
              ],
              note: '논문 표 1. 수학 문제 500개에 대한 조건별 3회 평가의 평균값이다. 누설률은 대화 단위로 산출하였다.',
            },
          },
          {
            type: 'text',
            text: '동일한 Qwen2.5 계열의 다른 튜터에서도 정답 누설률이 감소하였다. Ped-RM 및 MathTutorBench로 평가한 튜터링 성능은 전반적으로 유지되었으나, 일부 조건에서는 풀이 성공률 또는 Ped-RM 점수가 하락하였다.',
          },
          {
            type: 'text',
            text: '학생의 응답은 모두 언어 모델로 생성하였다. 실제 학생과의 상호작용에서 나타나는 개입 효과와 장기 학습 성과는 본 실험의 평가 범위에 포함되지 않는다.',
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
    context: 'KCC 2025.07 · JOK 확장 논문 심사 중 · 1저자',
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
