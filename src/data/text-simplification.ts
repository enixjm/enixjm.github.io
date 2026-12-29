import type { Project } from './portfolio';

// HCLT-KACL 2025 논문집 19–24쪽. 그림 1은 20쪽, 표 1·2는 22쪽.
export const textSimplificationProject: Project = {
  slug: 'grpo-text-simplification',
  shortTitle: '한국어 텍스트 단순화를 위한 GRPO 보상 설계',
  title: 'GRPO 기반 다중 보상 강화학습을 통한 텍스트 단순화에서의 가독성-사실성 상충관계 완화',
  context: 'HCLT-KACL 2025.10 · 구두 발표 · 1저자',
  description: '경제·의료·법률 분야의 글을 쉽게 풀어 쓸 때 생기는 정보 손실 분석. 가독성 보상에 원문과의 의미 유사도를 더해 BERTScore 0.0261 상승.',
  tags: ['GRPO', 'Text Simplification', 'Kanana', 'BERTScore'],
  repository: '',
  resources: [
    { label: '공식 논문집 · 19–24쪽', href: 'https://drive.google.com/file/d/1VkCiW46Tvo5dBE-LLmaDPe06dMHlSJGD/view?usp=sharing' },
    { label: '학회 발표 일정', href: 'https://sites.google.com/view/hclt-2025/프로그램' },
  ],
  cover: {
    src: '/projects/grpo-text-simplification/grpo-training.png',
    alt: '급성 심근 경색증을 설명하는 문장 하나를 여러 방식으로 고쳐 쓰고, 가독성과 원문 의미 보존 점수를 합산해 후보들을 비교하는 GRPO 학습 과정',
    caption: '논문 그림 1. 같은 원문을 고쳐 쓴 여러 문장에 점수를 매기고, 그 차이를 학습에 활용하는 과정.',
    width: 4510,
    height: 1604,
  },
  sections: [
    {
      id: 'legal-example',
      title: '문장 단순화 과정의 정보 손실',
      blocks: [
        {
          type: 'text',
          text: '한국어 읽기 난이도(KGF)는 문장당 단어 수와 어려운 단어의 비율로 계산합니다. 이 기준으로는 전문 용어를 쉬운 말로 풀어 쓰는 것보다 아예 빼는 편이 더 좋은 점수를 받을 수 있습니다.',
        },
        {
          type: 'table',
          table: {
            variant: 'comparison',
            caption: '법률 문장 단순화 예시',
            columns: ['구분', '문장'],
            rows: [
              ['원문', '당사자 쌍방이 상호 대가적인 의사 표시를 경합하게 되어 계약의 합의가 성립된 때를 ‘교차승낙’이라 칭한다.'],
              ['가독성 보상', '두 사람이 서로 주고받기로 약속해서, 그 말이 딱 맞을 때 계약이 된 거예요.'],
              ['다중 보상', '계약을 하려는 두 사람이 조건을 말하고, 그 말이 꼭 맞아 합의에 이르렀을 때, 이를 ‘교차승낙’이라고 합니다.'],
            ],
            highlightedRows: [2],
            note: '논문 표 1에서 발췌.',
          },
        },
        {
          type: 'text',
          text: '가독성만 보상한 모델의 문장은 ‘계약이 된 거예요’에서 끝납니다. 원문이 설명하려던 ‘교차승낙’이라는 말이 빠졌습니다. 다중 보상 모델은 두 사람이 합의에 이르는 과정을 먼저 풀어 쓴 뒤, 문장 끝에 이 용어를 남겼습니다.',
        },
      ],
    },
    {
      id: 'reference-free-training',
      title: '학습 데이터 구성',
      blocks: [
        {
          type: 'text',
          text: '경제·의료·법률 분야의 글을 한 편씩 쉽게 고쳐 쓰려면 시간과 비용이 많이 듭니다. 이번 연구에서는 학습용 원문만 준비하고, 모델이 직접 고쳐 쓴 문장들을 서로 비교해 학습했습니다.',
        },
        {
          type: 'text',
          text: 'Wikidata에서 수집한 항목명과 설명을 GPT-4o-mini에 입력해 전문가용 글을 생성했습니다. KGF가 22 이상인 글만 추린 뒤 문법과 문맥을 검토해 3,064건을 골랐습니다. 이 중 2,506건은 학습에, 558건은 평가에 사용했습니다.',
        },
      ],
    },
    {
      id: 'reward-design',
      title: 'GRPO 보상 함수',
      blocks: [
        {
          type: 'text',
          text: '단어의 난이도는 형태소 분석으로 기본형을 찾은 뒤 국립국어원의 기초 어휘 등급표와 대조해 판별했습니다. 글 전체의 난이도가 초등학생 수준(KGF 0~9)에 들어오면 가독성 보상을 1점으로 고정해, 문장을 더 줄여도 추가 점수를 주지 않았습니다.',
        },
        {
          type: 'text',
          text: '원문의 의미가 얼마나 남았는지는 BERTScore F1으로 측정했습니다. ‘관상동맥’을 ‘심장에 혈액을 공급하는 동맥’으로 풀어 쓴 경우처럼, 표현이 달라져도 문맥상 의미가 가까우면 높은 점수를 주기 위해서입니다.',
        },
        {
          type: 'text',
          text: '최종 보상은 가독성 점수에 BERTScore의 0.3배를 더한 값입니다. 같은 원문을 고쳐 쓴 문장끼리 보상을 비교해 Kanana-1.5-2.1B-Instruct를 학습했습니다.',
        },
      ],
    },
    {
      id: 'reward-comparison',
      title: '보상 조건별 평가 결과',
      blocks: [
        {
          type: 'table',
          table: {
            caption: '경제·의료·법률 분야 평가 데이터 558건',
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
          text: '가독성만 보상했을 때보다 의미 유사도를 함께 보상했을 때 읽기 난이도는 조금 높았습니다(KGF 9.26 → 9.96). 대신 기본 모델과의 BERTScore 격차는 0.0355에서 0.0094로 줄었습니다.',
        },
        {
          type: 'text',
          text: '다만 문장 전체가 원문과 비슷해도 숫자 하나나 계약 조건이 바뀔 수 있습니다. 이번 실험에서는 원문과의 의미 유사도로 사실성을 추정했기 때문에, 이런 오류까지 줄었는지는 사람이 원문과 대조해 확인해야 합니다.',
        },
      ],
    },
  ],
};
