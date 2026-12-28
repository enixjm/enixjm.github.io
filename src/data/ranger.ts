import type { Project, ProjectFigure } from './portfolio';

// 사용자 제공 284.pdf의 Figure 1, Table 1·2 및 본문 기준.
// 발표 상태는 사용자 확인(2026.12.21)에 따라 EACL 2027 Industry Track 게재 승인으로 반영했습니다.
// 저자 순위는 사용자 정정에 따라 표시하지 않습니다.
// 전체 평가 1,000문항의 평균이며, 네 데이터셋 평균을 단순 평균한 값이 아닙니다.
// PDF의 숨겨진 그림 텍스트에는 이전 문구가 남아 있어, 렌더링된 그림과 본문을 기준으로 정리했습니다.
const framework: ProjectFigure = {
  src: '/projects/ranger/framework.png',
  alt: 'RANGER 구조. 오른쪽 생성 서버가 여러 검색 체인을 만들고, 왼쪽 학습기가 정답 F1과 hop budget으로 보상을 계산해 GRPO로 학습한 뒤 LoRA 어댑터만 서버로 전달합니다.',
  caption: 'RANGER 학습 구조. 검색 체인을 생성하는 서버와 학습기를 분리하고, LoRA 어댑터로 최신 정책을 전달합니다. 논문 Figure 1.',
  width: 1896,
  height: 675,
};

export const rangerProject: Project = {
  slug: 'ranger',
  shortTitle: 'RANGER: 검색을 언제 멈출지 학습한 LLM 에이전트',
  title: 'RANGER: Data-Efficient Reinforcement Learning for Multi-hop Retrieval Agents',
  context: 'EACL 2027 Industry Track 게재 승인',
  featured: 4,
  draft: false,
  thumbnail: framework,
  cover: framework,
  description: 'GRPO로 다단계 검색의 종료 시점 학습. SFT 대비 F1 4.83점 상승, 질문당 생성 토큰 수 50.6% 감소.',
  takeaway: 'MuSiQue 질문 5,000개로 학습 후 4개 데이터셋의 1,000문항으로 평가.',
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
      id: 'five-thousand-questions',
      title: '5,000개 질문으로 학습 데이터 구성',
      blocks: [
        {
          type: 'text',
          text: '다단계 질의응답에서는 검색 결과를 읽고 다음에 찾을 정보를 정해야 합니다. 이 과정을 적은 데이터로 학습하기 위해 MuSiQue의 질문·정답 5,000쌍과 질문별 hop 수를 사용했습니다. CoRAG의 학습 질문 약 125,000개에 비해 1/25 규모입니다. 중간 검색 경로는 모델이 직접 생성하도록 했습니다.',
        },
        {
          type: 'text',
          text: 'Llama-3.2-3B-Instruct로 질문마다 검색 체인을 32개씩 생성했습니다. 최대 길이는 10단계로 두고, 총 160,000개 중 5단계 안에 정답에 도달한 체인을 질문당 최대 5개씩 골랐습니다. 이렇게 확보한 1,101개 질문의 3,714개 체인을 생성 호출 단위로 나눠, 23,000개 예시로 SFT를 진행하고 1,493개로 검증했습니다.',
        },
        {
          type: 'text',
          text: 'GRPO에는 같은 5,000개 질문을 다시 사용했습니다. SFT용 체인을 얻지 못한 질문도 포함해, 현재 모델이 생성한 체인들의 보상 차이로 학습했습니다. 보상은 정답과 체인 길이로 계산하며 별도 보상 모델은 사용하지 않았습니다. 같은 질문의 체인들이 모두 같은 보상을 받으면 업데이트에서 제외했습니다.',
        },
      ],
    },
    {
      id: 'retrieval-and-stopping',
      title: '검색 종료 판단을 포함한 GRPO 학습',
      blocks: [
        {
          type: 'text',
          text: '한 단계에서 검색어, 중간 답변, 잠정 답변과 종료 판단을 차례로 생성합니다. 각 검색어로 BM25 상위 5개 문서를 찾고, 잠정 답변을 만들 때는 원질문으로 검색한 상위 20개 문서와 이전 단계의 검색어·답변을 함께 제공합니다. 모델이 <STOP>을 출력하거나 5단계에 도달하면 마지막 잠정 답변을 반환합니다.',
        },
        {
          type: 'text',
          text: '보상은 R = F1 × min(1, h/d)로 설계했습니다. h는 질문에 주어진 hop budget, d는 실제 체인 길이입니다. 허용된 단계 수를 넘으면 정답 F1에 h/d를 곱해 보상을 줄입니다. 예산 안에서 더 빨리 끝내는 것에는 추가 보상을 주지 않으며, F1이 0인 답변은 길이와 관계없이 보상이 0입니다.',
        },
        {
          type: 'text',
          text: '업데이트마다 질문 8개에서 체인을 5개씩 생성하고, 같은 질문의 체인끼리 보상을 비교했습니다. 한 체인의 생성 결과에는 같은 advantage를 적용하고, 긴 체인에 가중치가 쏠리지 않도록 손실을 체인 단위로 정규화했습니다. 검색 문서는 손실 계산에서 제외하고 <STOP>·<CONTINUE> 토큰은 학습에 포함했습니다.',
        },
      ],
    },
    {
      id: 'adapter-synchronization',
      title: 'vLLM 생성 서버와 LoRA 학습기 분리',
      blocks: [
        {
          type: 'text',
          text: '검색어 생성에는 짧은 프롬프트가, 답변 생성에는 20개 문서가 들어가는 긴 프롬프트가 필요합니다. 체인별 종료 시점도 달라 vLLM 생성 서버, BM25 검색 서버, LoRA 학습기를 분리했습니다. 생성 요청은 단계와 유형별로 묶고 검색은 병렬로 처리했습니다. 학습에는 토큰 수에 맞춘 마이크로배치를 사용했습니다.',
        },
        {
          type: 'text',
          text: '업데이트마다 LoRA 어댑터만 생성 서버에 전달해 최신 정책으로 다음 체인을 생성했습니다. SFT 모델을 기본 가중치로 두고 어댑터를 끈 상태를 KL 계산의 기준 정책으로 사용해, 기준 모델을 메모리에 따로 올리지 않도록 했습니다.',
        },
        {
          type: 'text',
          text: 'NVIDIA H200 141GB 두 장에서 SFT는 약 53분, GRPO 625회 업데이트는 약 11.2시간이 걸렸습니다. 초기 검색 체인 160,000개를 생성한 시간은 제외한 학습 시간입니다.',
        },
      ],
    },
    {
      id: 'accuracy-and-cost',
      title: 'SFT 대비 F1 +4.83점, 생성 토큰 50.6% 감소',
      blocks: [
        {
          type: 'text',
          text: 'MuSiQue 250문항, HotpotQA 375문항, 2WikiMultihopQA 250문항, Bamboogle 125문항으로 평가했습니다. BM25 검색 환경과 최대 5단계 조건을 맞추고, 질문당 greedy 체인 하나를 생성했습니다. 같은 기반 모델과 질문으로 학습한 3B-SFT를 기준으로 GRPO의 효과를 비교했습니다.',
        },
        {
          type: 'table',
          table: {
            caption: '전체 1,000문항의 정답 점수와 질문당 생성 토큰',
            columns: ['모델', 'EM', 'F1', '생성\n토큰'],
            rows: [
              ['Llama 3.2 3B', '15.80', '26.76', '136.0'],
              ['Llama 3.1 8B', '25.50', '34.88', '114.0'],
              ['CoRAG-8B', '40.20', '51.78', '108.9'],
              ['3B-SFT', '21.70', '30.77', '108.8'],
              ['RANGER-3B', '22.80', '35.60', '53.8'],
            ],
            highlightedRows: [4],
            note: '논문 표 1. EM·F1은 0–100 점수, 생성 토큰은 질문당 평균입니다. Llama는 Instruct 모델을 프롬프팅으로 평가했습니다. Llama·CoRAG는 5단계를 고정 수행하고, 3B-SFT·RANGER는 종료 시점을 판단합니다.',
          },
        },
        {
          type: 'text',
          text: 'GRPO 적용 후 F1은 30.77에서 35.60으로, 질문당 생성 토큰은 108.8개에서 53.8개로 바뀌었습니다. 평균 체인 길이가 3.03단계에서 1.36단계로 짧아지면서 프롬프트를 포함한 처리 토큰도 10,933개에서 4,810개로 줄었습니다. 이 비교는 토큰 사용량 기준이며 응답 지연시간은 포함하지 않습니다.',
        },
        {
          type: 'text',
          text: 'Llama 3.1 8B와 비교하면 F1은 비슷하지만 EM은 22.80으로 25.50보다 낮았습니다. CoRAG-8B의 F1 51.78에도 미치지 못했습니다. 다만 CoRAG는 모델 크기와 학습 데이터 규모가 다르고, 학습에 쓴 dense 검색기를 BM25로 바꿔 평가했으므로 참고 비교로 두었습니다.',
        },
      ],
    },
    {
      id: 'early-stopping-tradeoff',
      title: '조기 종료로 줄어든 비용과 남은 오류',
      blocks: [
        {
          type: 'table',
          table: {
            caption: '데이터셋별 F1 · SFT 이후 GRPO의 변화',
            columns: ['데이터셋', '3B-SFT', 'RANGER'],
            rows: [
              ['MuSiQue', '15.80', '19.46'],
              ['HotpotQA', '39.28', '41.87'],
              ['2WikiMultihopQA', '34.52', '39.83'],
              ['Bamboogle', '27.67', '40.61'],
            ],
            note: '논문 표 2. 학습에는 MuSiQue만 사용했습니다. 데이터셋별 평가 규모는 125–375문항입니다.',
          },
        },
        {
          type: 'text',
          text: '네 데이터셋에서 F1이 올랐지만, MuSiQue의 EM은 8.80에서 7.60으로 낮아졌습니다. 평균 검색 체인도 4.20단계에서 1.72단계로 짧아졌습니다. 정답 일부만 포함해도 F1 보상을 받을 수 있어, 필요한 추가 검색을 마치기 전에 종료하는 경우가 있었을 가능성이 있습니다.',
        },
        {
          type: 'text',
          text: '전체 질문의 72.0%는 첫 단계에서 종료했습니다. 첫 단계에서도 원질문과 생성 검색어로 각각 검색하므로 검색 횟수가 한 번인 것은 아닙니다. 예산 안에서는 길이에 따른 보상이 같아 조기 종료를 길이 페널티만으로 설명하기 어렵고, 체인별 손실 정규화의 영향도 별도 실험이 필요합니다.',
        },
        {
          type: 'text',
          text: '평가는 영어 Wikipedia 기반 환경에서 단일 greedy 실행으로 진행했습니다. 신뢰구간을 구하지 않았으므로 전체 EM의 1.10점 상승과 소규모 데이터셋의 차이는 추가 검증이 필요합니다. 다른 문서 도메인이나 검색기로의 확장도 남은 과제입니다.',
        },
      ],
    },
  ],
};
