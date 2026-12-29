import type { Project, ProjectFigure } from './portfolio';

// 사용자 제공 284.pdf의 Figure 1, Table 1·2 및 본문 기준.
// 발표 상태는 사용자 확인(2026.12.21)에 따라 EACL 2027 Industry Track 게재 승인으로 반영했습니다.
// 저자 순위는 사용자 정정에 따라 표시하지 않습니다.
// 전체 평가 1,000문항의 평균이며, 네 데이터셋 평균을 단순 평균한 값이 아닙니다.
// PDF의 숨겨진 그림 텍스트에는 이전 문구가 남아 있어, 렌더링된 그림과 본문을 기준으로 정리했습니다.
const framework: ProjectFigure = {
  src: '/projects/ranger/framework.png',
  alt: 'RANGER의 생성 서버가 복수의 검색 경로를 생성하고, 학습기가 정답 F1과 허용 검색 단계 수를 바탕으로 GRPO 학습을 수행한 후 LoRA 어댑터를 전달하는 구조',
  caption: '그림 1. RANGER 학습 구조. 학습기는 정책 갱신 시 LoRA 어댑터만 생성 서버에 전송한다.',
  width: 1896,
  height: 675,
};

export const rangerProject: Project = {
  slug: 'ranger',
  shortTitle: 'RANGER: 검색을 언제 멈출지 학습한 LLM 에이전트',
  title: 'RANGER: Data-Efficient Reinforcement Learning for Multi-hop Retrieval Agents',
  context: 'EACL 2027 Industry Track 게재 승인',
  featured: { order: 3, venue: 'EACL 2027 Industry Track', status: '게재 승인' },
  draft: false,
  thumbnail: framework,
  cover: framework,
  description: 'GRPO로 다단계 검색의 종료 시점 학습. SFT 대비 F1 4.83점 상승, 질문당 생성 토큰 수 50.6% 감소.',
  abstract: '다단계 질의응답에서 검색을 계속할지, 현재까지 확보한 근거로 답할지를 모델이 결정하도록 학습하였다. 지도 미세조정을 마친 3B 모델에 GRPO를 적용하자 평가 문항 1,000개에서 정답 F1은 4.83점 상승하고 질문당 생성 토큰 수는 50.6% 감소하였다.',
  tags: ['Multi-hop RAG', 'GRPO', 'vLLM', 'LoRA', 'BM25'],
  repository: '',
  // 게재 후 로그인 없이 열리는 최종 공개 주소를 확인하고 아래 paper 항목을 활성화합니다.
  // ACL Anthology 주소가 생기면 그 주소로 교체합니다. 원고 PDF를 다시 업로드하지 않습니다.
  // paper: 'https://openreview.net/forum?id=66MYz4sZhu',
  // 본문 출처 복구 참고(제공 원고 기준): 데이터·SFT 3쪽, GRPO 3–4쪽,
  // 학습 시스템 4–6쪽, 전체 결과 표 1은 6쪽, 데이터셋별 결과·한계는 6–7쪽.
  // 최종본의 쪽 번호를 확인한 뒤 각 sections.sources에 공개 링크를 연결합니다.
  sections: [
    {
      id: 'retrieval-and-stopping',
      title: '검색 종료 기준과 경로별 보상',
      blocks: [
        {
          type: 'text',
          text: '모델은 각 단계에서 새 검색어를 생성하고, BM25로 검색한 상위 5개 문서를 읽어 해당 검색어에 대한 중간 답변을 작성한다. 이어 지금까지의 검색어와 중간 답변, 원래 질문으로 검색한 상위 20개 문서를 바탕으로 원래 질문에 대한 잠정 답변을 생성한다.',
        },
        {
          type: 'text',
          text: '모델이 <CONTINUE>를 출력하면 다음 단계로 진행한다. <STOP>을 출력하거나 최대 5단계에 도달하면 해당 단계의 잠정 답변을 반환한다.',
        },
        {
          type: 'text',
          text: '별도의 보상 모델 없이 정답과 경로 길이로 보상을 계산하였다. 질문별 허용 단계 수를 h, 실제 경로 길이를 d라 하면 보상은 R = F1 × min(1, h/d)이다. 예를 들어 3단계까지 허용된 질문에서 2단계와 3단계에 얻은 답의 F1이 같다면 보상도 같다. 4단계에 도달하면 F1의 75%만 보상으로 받는다.',
        },
        {
          type: 'text',
          text: '한 번의 정책 갱신에 질문 8개를 사용하고 질문당 5개 경로를 비교하였다. 동일 경로에서 생성한 토큰에는 같은 이점 추정치(advantage)를 적용하고, 손실은 경로 단위로 정규화하였다. 종료 여부를 나타내는 토큰은 학습에 포함하고 검색 문서는 제외하였다.',
        },
      ],
    },
    {
      id: 'five-thousand-questions',
      title: '학습 경로의 생성과 선별',
      blocks: [
        {
          type: 'text',
          text: 'MuSiQue에서 질문·정답 5,000쌍과 질문별 추론 단계 수를 사용하였다. 이는 CoRAG의 학습 질문 약 125,000개의 1/25에 해당한다. 각 질문에 대한 중간 검색 경로는 모델이 직접 생성하였다.',
        },
        {
          type: 'definitions',
          items: [
            { term: '경로 생성', detail: 'Llama-3.2-3B-Instruct로 질문당 32개씩 총 160,000개의 경로를 생성하였다. 경로당 최대 탐색 깊이는 10단계로 설정하였다.' },
            { term: '지도 미세조정', detail: '5단계 이내에 정답에 도달한 경로를 질문당 최대 5개까지 선별하였다. 1,101개 질문에서 얻은 3,714개 경로를 모델이 한 번에 생성하는 응답 단위로 나누었다. 이 중 23,000건을 학습에, 1,493건을 검증에 사용하였다.' },
            { term: '강화학습', detail: '지도 미세조정(SFT)에 사용할 경로를 얻지 못한 질문까지 포함하여 전체 5,000개 질문을 GRPO에 사용하였다. 동일 질문의 모든 경로가 같은 보상을 받은 경우에는 정책을 갱신하지 않았다.' },
          ],
        },
      ],
    },
    {
      id: 'accuracy-and-cost',
      title: '답변 정확도와 토큰 사용량',
      blocks: [
        {
          type: 'text',
          text: 'MuSiQue 250문항, HotpotQA 375문항, 2WikiMultihopQA 250문항, Bamboogle 125문항을 평가하였다. 모든 모델에 BM25 검색과 최대 5단계의 탐색 조건을 적용하고, 질문당 하나의 경로를 탐욕적 디코딩으로 생성하였다.',
        },
        {
          type: 'table',
          table: {
            caption: '전체 1,000문항의 정답 점수와 질문당 평균 생성 토큰 수',
            columns: ['모델', 'EM', 'F1', '생성\n토큰'],
            rows: [
              ['Llama 3.2 3B', '15.80', '26.76', '136.0'],
              ['Llama 3.1 8B', '25.50', '34.88', '114.0'],
              ['CoRAG-8B', '40.20', '51.78', '108.9'],
              ['3B-SFT', '21.70', '30.77', '108.8'],
              ['RANGER-3B', '22.80', '35.60', '53.8'],
            ],
            highlightedRows: [4],
            note: '논문 표 1. EM은 정답과 완전히 일치한 응답의 비율이며, F1은 정답과의 부분 일치까지 반영한다. 두 지표 모두 0–100 척도이다. Llama와 CoRAG는 5단계를 고정 수행하였다.',
          },
        },
        {
          type: 'text',
          text: '3B-SFT에 GRPO를 적용한 결과, 질문당 평균 검색 단계 수는 3.03에서 1.36으로 감소하였다. 입력 프롬프트를 포함한 질문당 처리 토큰 수도 10,933개에서 4,810개로 감소하였다. 비용은 토큰 수를 기준으로 비교하였으며 응답 지연 시간은 측정하지 않았다.',
        },
        {
          type: 'text',
          text: 'Llama 3.1 8B와 비교하면 RANGER-3B의 F1은 0.72점 높았으나 EM은 2.70점 낮았다. CoRAG-8B는 F1이 51.78점으로 가장 높았다. 단, CoRAG는 모델 크기와 학습 데이터 규모가 다르고 평가 시 학습에 사용한 밀집 검색기를 BM25로 대체하였으므로 직접 비교에 한계가 있다.',
        },
      ],
    },
    {
      id: 'early-stopping-tradeoff',
      title: '조기 종료와 부분 정답의 영향',
      blocks: [
        {
          type: 'table',
          table: {
            caption: '데이터셋별 F1과 GRPO 적용 전후의 차이',
            columns: ['데이터셋', '3B-SFT', 'RANGER', '증감'],
            rows: [
              ['MuSiQue', '15.80', '19.46', '+3.66'],
              ['HotpotQA', '39.28', '41.87', '+2.59'],
              ['2WikiMultihopQA', '34.52', '39.83', '+5.31'],
              ['Bamboogle', '27.67', '40.61', '+12.94'],
            ],
            note: '논문 표 2. 학습에는 MuSiQue만 사용하였다. 증감은 RANGER-3B와 3B-SFT의 F1 차이이다.',
          },
        },
        {
          type: 'text',
          text: '네 데이터셋 모두에서 F1이 상승하였으나 MuSiQue에서는 EM이 8.80에서 7.60으로 하락하였다. 이때 평균 경로 길이는 4.20단계에서 1.72단계로 감소하였다. F1은 부분 정답에도 보상을 부여하므로 정답을 완성하는 데 필요한 후속 검색이 생략되었을 가능성이 있다.',
        },
        {
          type: 'text',
          text: '첫 단계에서 탐색을 종료한 비율은 3B-SFT의 31.2%에서 RANGER-3B의 72.0%로 증가하였다. 첫 단계에는 원질문과 모델이 생성한 질의에 대한 두 번의 검색이 포함된다.',
        },
        {
          type: 'text',
          text: '허용 단계 이내에서는 길이에 따른 보상 차이가 없다. 따라서 조기 종료의 원인을 구분하려면 경로별 손실 정규화의 영향도 분석해야 한다. 평가는 영어 Wikipedia 환경에서 1회 수행하였으며, 데이터셋별 차이의 통계적 유의성은 검증하지 않았다.',
        },
      ],
    },
    {
      id: 'adapter-synchronization',
      title: '생성 서버와 학습기 간 정책 동기화',
      blocks: [
        {
          type: 'text',
          text: '검색어 생성과 답변 생성은 입력 길이가 다르고, 질문마다 검색이 종료되는 시점도 다르다. 생성 요청을 단계와 유형별로 묶어 처리할 수 있도록 vLLM 생성 서버, BM25 검색 서버, LoRA 학습기를 분리하였다. 검색은 병렬화하고 학습 배치의 크기는 토큰 수에 따라 조절하였다.',
        },
        {
          type: 'text',
          text: '정책 갱신 시 생성 서버에는 LoRA 어댑터만 전송하였다. KL 발산 계산에는 어댑터를 비활성화한 SFT 모델을 기준 정책으로 사용하여 동일한 가중치를 메모리에 중복 적재하지 않도록 하였다.',
        },
        {
          type: 'text',
          text: 'NVIDIA H200 141GB GPU 2개에서 SFT에 약 53분, GRPO 625회 갱신에 약 11.2시간이 소요되었다. 초기 검색 경로 160,000개를 생성한 시간은 제외하였다.',
        },
      ],
    },
  ],
};
