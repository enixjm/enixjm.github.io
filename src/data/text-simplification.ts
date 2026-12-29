import type { Project } from './portfolio';

// HCLT-KACL 2025 논문집 19–24쪽. 그림 1은 20쪽, 표 1·2는 22쪽.
export const textSimplificationProject: Project = {
  slug: 'grpo-text-simplification',
  shortTitle: '한국어 텍스트 단순화를 위한 GRPO 보상 설계',
  title: 'GRPO 기반 다중 보상 강화학습을 통한 텍스트 단순화에서의 가독성-사실성 상충관계 완화',
  context: 'HCLT-KACL 2025.10 · 구두 발표 · 1저자',
  description: '가독성과 의미 보존을 함께 고려한 한국어 문장 단순화. 가독성만을 보상한 모델 대비 BERTScore 0.0261 상승.',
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
          text: '한국어 읽기 난이도 지표(Korean Gunning Fog Index, KGF)는 문장당 평균 단어 수와 고난도 어휘의 비율로 산출한다. 전문 용어를 삭제하면 두 값이 모두 감소할 수 있으므로, KGF만으로는 표현의 단순화와 핵심 정보의 누락을 구분하기 어렵다.',
        },
        {
          type: 'table',
          table: {
            variant: 'comparison',
            caption: '법률 분야 원문에 대한 보상 조건별 생성 결과',
            columns: ['구분', '문장'],
            rows: [
              ['원문', '당사자 쌍방이 상호 대가적인 의사 표시를 경합하게 되어 계약의 합의가 성립된 때를 ‘교차승낙’이라 칭한다.'],
              ['가독성 보상', '두 사람이 서로 주고받기로 약속해서, 그 말이 딱 맞을 때 계약이 된 거예요.'],
              ['다중 보상', '계약을 하려는 두 사람이 조건을 말하고, 그 말이 꼭 맞아 합의에 이르렀을 때, 이를 ‘교차승낙’이라고 합니다.'],
            ],
            highlightedRows: [2],
            note: '논문 표 1 중 법률 분야 사례.',
          },
        },
        {
          type: 'text',
          text: '가독성만을 보상한 모델은 계약의 성립 조건을 서술하였으나 원문에서 정의한 용어인 ‘교차승낙’을 누락하였다. 다중 보상 모델은 계약의 성립 조건을 일상어로 설명하고 해당 용어를 유지하였다.',
        },
      ],
    },
    {
      id: 'reference-free-training',
      title: '전문 분야 한국어 데이터 구축',
      blocks: [
        {
          type: 'text',
          text: '원문과 단순화 문장의 병렬 말뭉치를 구축하는 데 드는 비용을 줄이기 위해 원문만으로 학습 데이터를 구성하였다. 동일한 원문에 대해 모델이 생성한 복수의 후보를 비교하므로 별도의 참조 문장이 필요하지 않다.',
        },
        {
          type: 'text',
          text: 'Wikidata에서 경제·의료·법률 분야의 항목명과 설명을 추출하고 이를 바탕으로 GPT-4o-mini를 이용해 전문가용 텍스트를 생성하였다. KGF가 22 이상인 텍스트의 문법성과 의미 일관성을 검토한 후 총 3,064건을 선별하였다. 이 중 2,506건을 학습에, 558건을 평가에 사용하였다.',
        },
      ],
    },
    {
      id: 'reward-design',
      title: '가독성 및 사실성 보상 함수',
      blocks: [
        {
          type: 'text',
          text: '형태소 분석으로 어휘의 기본형을 복원한 후 국립국어원의 기초 어휘 등급표와 대조하여 고난도 어휘를 판별하였다. 가독성 보상은 초등학생 독해 수준에 해당하는 KGF 구간 [0, 9]에서 1로 고정하고, 해당 구간에서 멀어질수록 감소하도록 설계하였다.',
        },
        {
          type: 'text',
          text: '‘관상동맥’을 ‘심장에 혈액을 공급하는 동맥’으로 풀어 쓴 경우처럼 원문과 어휘가 달라도 의미가 유지될 수 있다. 이러한 표현 차이를 반영하기 위해 사실성의 근사 지표로 원문과 생성 문장 간의 BERTScore F1을 사용하였다.',
        },
        {
          type: 'text',
          text: '가독성 보상과 사실성 보상의 가중치를 각각 1.0과 0.3으로 설정하였다. 두 보상의 가중합을 기준으로 동일 원문에서 생성한 후보 간 상대 보상을 산출하고, GRPO를 적용하여 Kanana-1.5-2.1B-Instruct를 학습하였다.',
        },
      ],
    },
    {
      id: 'reward-comparison',
      title: '보상 구성에 따른 단순화 성능',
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
          text: '가독성 보상에 사실성 보상을 추가한 결과, KGF는 9.2632에서 9.9585로, BERTScore는 0.6867에서 0.7128로 증가하였다. 다중 보상 모델은 기본 모델 대비 KGF가 2.0942 낮았으며, 두 모델 간 BERTScore 차이는 0.0094였다.',
        },
        {
          type: 'text',
          text: 'BERTScore는 문장 간 의미 유사도를 측정하므로 개별 사실의 보존 여부를 직접 검증하기 어렵다. 정보 누락과 사실 왜곡의 빈도는 사람이 원문과 생성 문장을 대조하는 별도의 평가를 통해 확인할 필요가 있다.',
        },
      ],
    },
  ],
};
