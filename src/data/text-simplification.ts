import type { Project } from './portfolio';

// HCLT-KACL 2025 논문집 19–24쪽. 그림 1은 20쪽, 표 1·2는 22쪽.
export const textSimplificationProject: Project = {
  slug: 'grpo-text-simplification',
  shortTitle: 'GRPO를 활용한 한국어 텍스트 단순화',
  title: 'GRPO 기반 다중 보상 강화학습을 통한 텍스트 단순화에서의 가독성-사실성 상충관계 완화',
  context: 'HCLT-KACL 2025.10 · 구두 발표 · 1저자',
  description: '가독성 보상에 원문과의 의미 유사도를 추가해 BERTScore 0.0261 상승.',
  takeaway: '경제·의료·법률 분야 558건에서 읽기 난이도(KGF)가 기본 모델의 12.05에서 9.96으로 감소.',
  tags: ['GRPO', 'Text Simplification', 'Kanana', 'BERTScore'],
  repository: '',
  resources: [
    { label: '공식 논문집 · 19–24쪽', href: 'https://drive.google.com/file/d/1VkCiW46Tvo5dBE-LLmaDPe06dMHlSJGD/view?usp=sharing' },
    { label: '학회 발표 일정', href: 'https://sites.google.com/view/hclt-2025/프로그램' },
  ],
  cover: {
    src: '/projects/grpo-text-simplification/grpo-training.png',
    alt: '한 원문에서 여러 후보 문장을 생성하고, 가독성과 사실성 보상을 합산한 뒤 후보 간 상대 점수로 모델을 학습하는 과정',
    caption: '같은 원문을 여러 방식으로 풀어 쓰고, 후보별 보상을 비교하는 GRPO 학습 과정. 논문 그림 1.',
    width: 4510,
    height: 1604,
  },
  sections: [
    {
      id: 'legal-example',
      title: '‘교차승낙’을 풀어 쓴 두 가지 방법',
      blocks: [
        {
          type: 'text',
          text: '가독성만 보상한 모델은 계약이 성립하는 상황을 쉽게 설명했지만, 정작 원문이 정의하려던 ‘교차승낙’이라는 용어를 뺐습니다. 원문과의 의미 유사성도 보상하자 상황을 먼저 설명하고 그 뒤에 용어를 붙였습니다.',
        },
        {
          type: 'table',
          table: {
            variant: 'comparison',
            caption: '법률 분야의 문장 단순화 사례',
            columns: ['구분', '문장'],
            rows: [
              ['원문', '당사자 쌍방이 상호 대가적인 의사 표시를 경합하게 되어 계약의 합의가 성립된 때를 ‘교차승낙’이라 칭한다.'],
              ['가독성 보상', '두 사람이 서로 주고받기로 약속해서, 그 말이 딱 맞을 때 계약이 된 거예요.'],
              ['다중 보상', '계약을 하려는 두 사람이 조건을 말하고, 그 말이 꼭 맞아 합의에 이르렀을 때, 이를 ‘교차승낙’이라고 합니다.'],
            ],
            highlightedRows: [2],
            note: '논문 표 1에서 원문과 두 모델의 출력 문장을 발췌했습니다.',
          },
        },
      ],
    },
    {
      id: 'reference-free-training',
      title: '모범 답안 없이 원문만으로 학습',
      blocks: [
        {
          type: 'text',
          text: 'Wikidata에서 경제·의료·법률 분야의 항목명과 설명을 가져와 GPT-4o-mini로 전문가용 글을 생성했습니다. 한국어 읽기 난이도(KGF)가 22 이상인 글 중 문법과 의미가 자연스러운 3,064건을 골라 학습용 2,506건과 평가용 558건으로 나눴습니다.',
        },
        {
          type: 'text',
          text: 'Kanana-1.5-2.1B-Instruct가 같은 원문을 여러 방식으로 풀어 쓰게 했습니다. 가독성에 1.0, 원문과의 의미 유사도에 0.3의 가중치를 주고 두 점수를 합산했습니다. GRPO는 같은 원문에서 나온 후보들의 상대 점수로 학습하므로 사람이 미리 작성한 단순화 예문이 필요하지 않았습니다.',
        },
        {
          type: 'text',
          text: '가독성은 문장당 단어 수와 어려운 단어의 비율로 계산했습니다. 형태소 분석으로 단어의 기본형을 복원한 뒤 국립국어원의 기초 어휘 등급표와 대조했습니다. KGF가 목표 범위인 0~9에 들면 1점을 주고, 범위에서 멀어질수록 보상을 낮췄습니다. 사실성 보상에는 원문과 후보 문장의 BERTScore F1을 썼습니다.',
        },
      ],
    },
    {
      id: 'reward-comparison',
      title: '가독성 보상에 의미 유사도를 더한 결과',
      blocks: [
        {
          type: 'table',
          table: {
            caption: '한국어 원문 558건에 대한 평가 결과',
            columns: ['모델', 'KGF ↓', 'BERTScore ↑'],
            rows: [
              ['기본 모델', '12.0527', '0.7222'],
              ['가독성 보상', '9.2632', '0.6867'],
              ['다중 보상', '9.9585', '0.7128'],
            ],
            highlightedRows: [2],
            note: '논문 표 2. KGF가 낮을수록 읽기 쉽고, BERTScore가 높을수록 원문과 의미가 가깝습니다.',
          },
        },
        {
          type: 'text',
          text: '가독성만 보상했을 때 문장은 가장 쉬워졌지만 원문과의 의미 유사도는 가장 낮았습니다. 의미 유사도까지 보상하자 읽기 난이도는 조금 높아졌고, 기본 모델과의 BERTScore 차이는 0.0355에서 0.0094로 줄었습니다.',
        },
        {
          type: 'text',
          text: 'BERTScore는 표현의 의미가 얼마나 비슷한지를 측정하므로 개별 사실의 정확성까지 보장하지는 않습니다. 단순화 과정에서 어떤 정보가 빠지거나 바뀌었는지는 사람이 직접 평가할 필요가 있습니다.',
        },
      ],
    },
  ],
};
