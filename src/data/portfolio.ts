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
  introduction: '건국대학교 NLP Lab에서 언어 모델의 후학습과 검색 에이전트를 연구합니다.',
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
    shortTitle: '학생 감정에 따른 LLM 튜터의 정답 누설 분석',
    featured: 1,
    visual: 'leakage',
    takeaway: '두려움을 표현한 학생과의 대화에서 세 튜터 모두 정답 누설이 감소했습니다.',
    title: 'Student Emotional States Shift the Pedagogical Behavior of LLM Tutors',
    context: 'EACL 2027 Main Conference · 공동 1저자',
    description: '학생의 감정에 따라 LLM 튜터가 정답을 얼마나 쉽게 알려주는지 분석하고, 내부 활성값을 조절해 정답 누설을 줄였습니다.',
    tags: ['LLM Evaluation', 'Mechanistic Interpretability', 'Activation Intervention'],
    repository: 'https://github.com/KUNLP/Emotion-Tutor-Pedagogy',
    sections: [
      {
        id: 'emotion-and-leakage',
        title: '학생의 감정에 따라 달라지는 튜터의 답변',
        blocks: [
          {
            type: 'text',
            text: '기존 LLM 튜터 평가는 주로 안내에 협조적인 학생을 가정합니다. 실제 대화에서는 학생이 화를 내거나 불안해할 수도 있습니다. 이런 감정 표현이 튜터의 답변을 바꾸는지 확인하기 위해, 학생의 감정만 바꾼 대화를 비교했습니다.',
          },
          {
            type: 'text',
            text: '튜터가 정답이나 핵심 풀이를 먼저 알려주는 현상을 정답 누설(solution leakage)로 정의했습니다. 부정적인 감정 표현이 있을 때 누설이 늘어나는 경향을 확인했습니다. 정답을 알려줘도 문제 풀이 성공률은 높아질 수 있으므로, 누설률과 교육적 품질 지표인 Ped-RM을 함께 측정했습니다.',
          },
          {
            type: 'figure',
            figure: {
              src: '/projects/llm-tutor-emotions/emotion-comparison.png',
              alt: '기본 학생 조건과 여섯 감정 조건에서 Qwen2.5, SocraticLM, TutorRL의 풀이 성공률 변화, 누설률, Ped-RM 점수를 비교한 레이더 그래프',
              caption: '학생 감정별 풀이 성공률 변화·정답 누설률·Ped-RM 점수. 빨간 선은 감정을 지정하지 않은 기준 조건입니다. 논문 Figure 1.',
              width: 1840,
              height: 456,
            },
          },
          {
            type: 'text',
            text: 'Big-Math-RL-Verified-Filtered의 수학 문제 500개로 대화를 생성했습니다. 학생 역할은 Llama-3.1-8B-Instruct, 튜터 역할은 Qwen2.5-7B-Instruct·SocraticLM·TutorRL이 맡았습니다. 감정을 지정하지 않은 조건과 분노·혐오·슬픔·두려움·놀람·행복의 6가지 조건을 각각 3회 비교했습니다.',
          },
        ],
      },
      {
        id: 'shared-leakage-direction',
        title: '정답 누설과 관련된 내부 표현 분석',
        blocks: [
          {
            type: 'text',
            text: '같은 모델과 문제에서 감정 표현을 바꿨을 때만 정답 누설이 발생한 대화를 골랐습니다. Qwen2.5-14B-Instruct로 누설 여부를 두 번 독립적으로 판정하고, 결과가 일치한 발화의 내부 표현을 분석했습니다.',
          },
          {
            type: 'figure',
            figure: {
              src: '/projects/llm-tutor-emotions/leakage-direction.png',
              alt: '누설·비누설 발화의 내부 표현 차이에서 감정별 방향을 추출하고 공통 누설 방향으로 결합하는 과정',
              caption: '정답을 누설한 발화와 그렇지 않은 발화의 내부 표현을 비교해 공통 방향을 추출하는 과정. 논문 Figure 2.',
              width: 1840,
              height: 596,
            },
          },
          {
            type: 'text',
            text: '발화 생성 직전의 내부 표현 차이에서 감정별 누설 방향을 추출했습니다. 분노·혐오·두려움·슬픔에서 얻은 방향은 서로 유사했고, Qwen2.5와 TutorRL 사이에서도 비슷한 패턴이 나타났습니다. 문제별로 얼마나 일관되게 나타나는지와 감정 간 유사도를 반영해 공통 누설 방향을 구했습니다.',
          },
          {
            type: 'figure',
            figure: {
              src: '/projects/llm-tutor-emotions/direction-similarity.png',
              alt: 'Qwen2.5와 TutorRL의 분노·혐오·두려움·슬픔 조건별 누설 방향 사이의 코사인 유사도를 나타낸 히트맵',
              caption: 'Qwen2.5와 TutorRL에서 추출한 부정 감정별 누설 방향의 코사인 유사도. 논문 Figure 3.',
              width: 1326,
              height: 1146,
            },
          },
        ],
      },
      {
        id: 'activation-intervention',
        title: '활성값 조절 후 정답 누설 감소',
        blocks: [
          {
            type: 'text',
            text: '공통 누설 방향에 기여하는 MLP 뉴런과 attention head를 찾았습니다. 누설·비누설 발화에서 모두 선택된 성분은 제외하고, 남은 성분의 활성값을 기여도에 따라 억제했습니다. 이 상태에서 대화를 처음부터 다시 생성해 효과를 비교했습니다.',
          },
          {
            type: 'text',
            text: 'TutorRL의 분노 조건에서 누설률은 51.77%에서 43.77%로 8.00%p 감소했고, 6개 감정 조건에서는 평균 5.56%p 감소했습니다. 두려움 조건에서도 세 튜터 모두 누설률이 낮아졌습니다.',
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
              note: '논문 표 1. 500개 문제를 조건별로 3회 평가한 평균입니다. 누설률은 대화 단위로 측정했으며, 감소 폭의 단위는 %p입니다.',
            },
          },
          {
            type: 'text',
            text: '같은 Qwen2.5 계열의 다른 튜터에서도 효과를 확인했습니다. Ped-RM과 MathTutorBench에서 전반적인 튜터링 성능은 대체로 유지됐지만, 일부 조건에서는 풀이 성공률이나 Ped-RM 점수가 낮아졌습니다.',
          },
          {
            type: 'text',
            text: '평가는 LLM이 학생 역할을 하는 시뮬레이션으로 진행했습니다. 실제 학생과의 대화나 장기적인 학습 효과까지 검증한 결과는 아닙니다.',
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
