import type { Project } from './portfolio';

// HCLT-KACL 2025 논문집 19–24쪽. 그림 1은 20쪽, 표 1·2는 22쪽.
export const textSimplificationProject: Project = {
  slug: 'grpo-text-simplification',
  shortTitle: '한국어 텍스트 단순화를 위한 GRPO 보상 설계',
  title: 'GRPO 기반 다중 보상 강화학습을 통한 텍스트 단순화에서의 가독성-사실성 상충관계 완화',
  context: 'HCLT-KACL 2025.10 · 구두 발표 · 1저자',
  description: '가독성과 의미 보존을 함께 고려한 한국어 문장 단순화. 가독성만을 보상한 모델 대비 BERTScore 0.0261 상승.',
  abstract: '한국어 전문 문장을 쉽게 고쳐 쓰는 과정에서 핵심 용어나 조건이 누락되는 문제를 분석하였다. 가독성에만 보상을 주었을 때 원문과의 의미 유사도(BERTScore)는 0.7222에서 0.6867로 하락하였다. 의미 유사도까지 보상에 반영하자 이 값은 0.7128로 회복되었다.',
  tags: ['GRPO', 'Text Simplification', 'Kanana', 'BERTScore'],
  repository: '',
  resources: [
    { label: '공식 논문집 · 19–24쪽', href: 'https://drive.google.com/file/d/1VkCiW46Tvo5dBE-LLmaDPe06dMHlSJGD/view?usp=sharing' },
    { label: '학회 발표 일정', href: 'https://sites.google.com/view/hclt-2025/프로그램' },
  ],
  cover: {
    src: '/projects/grpo-text-simplification/grpo-training.png',
    alt: '동일한 원문에서 생성한 후보 문장들의 가독성 및 사실성 보상을 합산하고 상대 보상에 따라 정책을 갱신하는 GRPO 학습 과정',
    caption: '그림 1. 가독성과 사실성을 고려한 다중 보상 GRPO 학습 과정.',
    width: 4510,
    height: 1604,
  },
  sections: [
    {
      id: 'legal-example',
      title: '가독성 최적화에 따른 정보 손실',
      blocks: [
        {
          type: 'text',
          text: '한국어 읽기 난이도 지수(Korean Gunning Fog Index, KGF)는 문장당 평균 단어 수와 고난도 어휘의 비율로 결정된다. 정의문에서 전문 용어를 삭제하면 KGF는 낮아질 수 있으나, 독자는 그 정의가 어떤 개념을 가리키는지 알 수 없다.',
        },
        {
          type: 'table',
          table: {
            variant: 'comparison',
            caption: '보상 조건에 따른 법률 용어 정의문의 단순화 결과',
            columns: ['구분', '문장'],
            rows: [
              ['원문', '당사자 쌍방이 상호 대가적인 의사 표시를 경합하게 되어 계약의 합의가 성립된 때를 ‘교차승낙’이라 칭한다.'],
              ['가독성 보상', '두 사람이 서로 주고받기로 약속해서, 그 말이 딱 맞을 때 계약이 된 거예요.'],
              ['다중 보상', '계약을 하려는 두 사람이 조건을 말하고, 그 말이 꼭 맞아 합의에 이르렀을 때, 이를 ‘교차승낙’이라고 합니다.'],
            ],
            highlightedRows: [2],
            note: '논문 표 1의 법률 분야 예시. 원문과 두 모델의 출력을 그대로 인용하였다.',
          },
        },
        {
          type: 'text',
          text: '가독성만 보상한 모델의 출력에는 합의에 이르는 과정만 남았다. 원문과의 의미 유사도를 함께 보상한 모델은 ‘상호 대가적인 의사 표시’를 ‘두 사람이 조건을 말하고’로 풀어 쓰면서 정의의 대상인 ‘교차승낙’을 유지하였다.',
        },
      ],
    },
    {
      id: 'reference-free-training',
      title: '경제·의료·법률 분야의 학습 데이터',
      blocks: [
        {
          type: 'text',
          text: '하나의 원문에서 생성한 여러 후보를 가독성과 의미 보존 정도에 따라 비교하였다. 이 방식은 원문만으로 학습할 수 있어 사람이 단순화한 참조 문장이 필요하지 않다.',
        },
        {
          type: 'text',
          text: 'Wikidata에서 경제·의료·법률 분야의 항목명과 설명을 추출한 뒤 GPT-4o-mini에 입력하여 원문을 생성하였다. KGF가 22 이상인 문장의 문법적 적절성과 의미 일관성을 검토하여 3,064건을 선별하였다. 이 중 2,506건은 학습에, 558건은 평가에 사용하였다.',
        },
      ],
    },
    {
      id: 'reward-design',
      title: 'GRPO의 보상 함수와 가중치',
      blocks: [
        {
          type: 'definitions',
          items: [
            { term: '가독성 보상', detail: '형태소 분석으로 복원한 기본형을 국립국어원의 기초 어휘 등급표와 대조하여 KGF를 계산하였다. 초등학생 독해 수준에 해당하는 0~9 구간에서는 보상을 1로 두고, 구간을 벗어나면 가까운 경계까지의 거리에 따라 가우스 함수(σ = 5)로 보상을 낮추었다.' },
            { term: '사실성 보상', detail: '전문 용어를 일상어로 바꾸면 같은 의미를 다른 어휘로 표현하게 된다. 이 점을 고려해 원문과 후보 문장 간의 문맥적 유사도를 측정하는 BERTScore F1을 사실성의 근사 지표로 사용하였다.' },
          ],
        },
        {
          type: 'text',
          text: '가독성 보상에 사실성 보상의 0.3배를 더해 각 후보의 최종 보상을 산출하였다. 동일한 원문에서 생성한 후보들 사이의 상대 보상을 이용해 Kanana-1.5-2.1B-Instruct를 GRPO로 학습하였다.',
        },
      ],
    },
    {
      id: 'reward-comparison',
      title: '읽기 난이도와 의미 보존의 상충관계',
      blocks: [
        {
          type: 'table',
          table: {
            caption: '경제·의료·법률 분야 텍스트 558건에 대한 평가 결과',
            columns: ['모델', 'KGF ↓', 'BERTScore ↑'],
            rows: [
              ['기본 모델', '12.0527', '0.7222'],
              ['가독성 보상', '9.2632', '0.6867'],
              ['다중 보상', '9.9585', '0.7128'],
            ],
            highlightedRows: [2],
            note: '논문 표 2. KGF가 낮을수록 읽기 난이도가 낮고, BERTScore가 높을수록 원문과의 의미 유사도가 높다.',
          },
        },
        {
          type: 'text',
          text: '가독성만 보상한 모델에서 KGF와 BERTScore가 모두 가장 낮았다. 사실성 보상을 추가하자 KGF는 0.6953 높아졌고 BERTScore는 0.0261 상승하였다.',
        },
        {
          type: 'text',
          text: '다중 보상 모델의 KGF는 기본 모델보다 2.0942 낮았다. 이때 기본 모델 대비 BERTScore 하락 폭은 가독성만 보상했을 때의 0.0355에서 0.0094로 줄었다.',
        },
        {
          type: 'text',
          text: '다만 BERTScore가 높더라도 특정 용어나 조건이 빠질 수 있다. 사실의 누락과 왜곡을 구분하려면 원문에 담긴 개별 정보를 기준으로 생성 문장을 평가해야 한다.',
        },
      ],
    },
  ],
};
