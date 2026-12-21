import type { Project, ProjectFigure } from './portfolio';

// HCLT 2026 논문과 사용자가 제공한 원본 그림 기준.
// 논문 표 1·2의 수치는 0–100 점수이며, 평균 페이지 수만 페이지 단위입니다.
const framework: ProjectFigure = {
  src: '/projects/agentic-document-vqa/framework.png',
  alt: 'H2DG 전체 구조. 문서를 Document–Section–Page–Element 그래프로 구성하고, 에이전트가 근거를 탐색·확인한 뒤 선택한 요소의 원본 페이지를 VLM에 전달합니다.',
  caption: 'H2DG 전체 구조. 문서를 그래프로 구성하고, 에이전트가 찾은 근거의 원본 페이지로 답변을 생성합니다. 논문 그림 1.',
  width: 3520,
  height: 1544,
};

export const documentVqaProject: Project = {
  slug: 'agentic-document-vqa',
  shortTitle: 'H2DG: 긴 문서를 탐색하는 VQA 에이전트',
  title: 'Hierarchical Heterogeneous Document Graph Construction and Agentic Exploration for Long-Document Visual Question Answering',
  context: 'HCLT 2026 · 최우수논문상 · 1저자',
  featured: 2,
  draft: false,
  thumbnail: framework,
  cover: framework,
  description: '긴 문서에서 질문에 필요한 페이지를 찾는 에이전트를 만들었습니다. 문서 구조를 그래프로 표현해 탐색하고, 선별한 원본 페이지를 VLM에 전달합니다.',
  takeaway: 'LongDocURL에서 평균 2.40페이지의 근거로, 세 생성 모델 모두 ColPali top-k 검색보다 높은 질의응답 점수를 얻었습니다.',
  tags: ['Agentic RAG', 'Document VQA', 'MinerU', 'BM25 · RRF'],
  repository: 'https://github.com/enixjm/H2DG',
  paper: '/projects/agentic-document-vqa/hclt-2026.pdf',
  sections: [
    {
      id: 'document-structure',
      title: '문서의 계층과 참조 관계를 그래프로 표현',
      blocks: [
        {
          type: 'text',
          text: '긴 문서에는 표의 수치와 이를 설명하는 본문, 관련 그림이 서로 다른 페이지에 있는 경우가 많습니다. 페이지를 개별적으로 검색하면 이 관계를 놓칠 수 있어, 문서의 계층과 요소 사이의 연결을 따라 근거를 찾도록 설계했습니다.',
        },
        {
          type: 'text',
          text: 'MinerU로 제목·문단·표·그림·캡션과 위치 정보를 추출했습니다. 이를 Document, Section, Page, Element의 네 종류 노드로 구성해 문서 전체부터 개별 근거 요소까지 탐색할 수 있게 했습니다.',
        },
        {
          type: 'text',
          text: '노드 사이에는 포함(CONTAINS), 참조(REFERS_TO), 이어짐(CONTINUATION), 설명(DESCRIBES) 관계를 연결했습니다. 포함 관계는 파서에서 얻고, 나머지는 주변 문맥과 관련 요소를 LLM에 제공해 판별했습니다. 이 연결로 다른 페이지의 표나 앞뒤로 나뉜 문단을 따라갈 수 있습니다.',
        },
      ],
    },
    {
      id: 'locate-and-inspect',
      title: '검색·확인·선택을 반복하는 에이전트',
      blocks: [
        {
          type: 'text',
          text: '에이전트는 섹션 구조와 요약을 보고 탐색을 시작합니다. 요약은 탐색할 위치를 고르는 데만 사용하고, 답변의 근거는 원문에서 직접 확인하도록 했습니다.',
        },
        {
          type: 'text',
          text: 'Locate는 원질문과 에이전트가 만든 검색어로 Element를 BM25 검색하고, 결과를 RRF로 합쳐 후보의 미리보기를 제공합니다. Inspect는 후보의 원문과 연결된 노드를 확인합니다. 본문이 참조하는 표로 이동하거나 다음 페이지에 이어진 표를 찾는 작업을 이 도구로 수행합니다.',
        },
        {
          type: 'text',
          text: 'Select로 선택할 수 있는 근거는 Inspect에서 확인한 Element로 제한했습니다. 근거가 부족하면 다른 후보를 보거나 문서 전체를 다시 검색합니다. 처음 고른 섹션에 탐색이 갇히지 않도록 했으며, 근거가 충분하거나 최대 단계에 도달하면 종료합니다.',
        },
        {
          type: 'text',
          text: '선택한 근거가 있는 원본 페이지를 문서 순서대로 정렬해 VLM에 전달합니다. 답변을 생성할 때 표의 배치나 그림 같은 시각 정보를 그대로 활용하기 위한 구성입니다.',
        },
      ],
    },
    {
      id: 'evidence-selection',
      title: '평균 2.40페이지로 근거 선별',
      blocks: [
        {
          type: 'text',
          text: 'LongDocURL에서 질문당 평균 2.40페이지를 선택했습니다. ColPali@5보다 적은 페이지를 사용하면서 근거 재현율은 77.82에서 80.65로, 정밀도는 24.72에서 67.84로 높아졌습니다.',
        },
        {
          type: 'table',
          table: {
            caption: '근거 페이지 선택 결과',
            columns: ['지표', 'ColPali\n@5', 'ColPali\n@10', 'H2DG'],
            rows: [
              ['평균 페이지 수', '5.00', '10.00', '2.40'],
              ['근거 재현율', '77.82', '85.16', '80.65'],
              ['근거 정밀도', '24.72', '14.19', '67.84'],
              ['하나 이상 근거 포함률', '90.79', '94.96', '94.62'],
              ['전체 근거 포함률', '65.43', '75.20', '66.64'],
            ],
            note: 'HCLT 2026 논문 표 2. 페이지 수 외 지표는 0–100 점수입니다. 재현율은 정답 근거 중 찾은 비율, 정밀도는 선택한 페이지 중 정답 근거의 비율입니다. 전체 근거 포함률은 필요한 근거를 모두 찾은 질문의 비율입니다.',
          },
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/agentic-document-vqa/retrieval-quality.png',
            alt: 'ColPali의 검색 페이지 수 k를 1부터 10까지 늘렸을 때의 근거 재현율, 정밀도, 하나 이상 근거 포함률, 전체 근거 포함률과 평균 2.40페이지를 선택한 H2DG를 비교한 네 그래프.',
            caption: '검색 페이지 수에 따른 근거 선택 성능. 주황색 점은 H2DG, 파란색 선은 ColPali top-k입니다. 논문 그림 2.',
            width: 3505,
            height: 913,
          },
        },
        {
          type: 'text',
          text: '10페이지를 사용하는 ColPali@10은 재현율과 전체 근거 포함률에서 더 높았습니다. H2DG는 적은 페이지에 근거를 모으는 데 강점이 있었고, 하나 이상의 근거를 찾은 비율은 94.62로 ColPali@10의 94.96과 비슷했습니다.',
        },
      ],
    },
    {
      id: 'answer-quality',
      title: '세 VLM에서 질의응답 성능 개선',
      blocks: [
        {
          type: 'text',
          text: '같은 VLM에 검색 방법만 바꿔 답변을 생성했습니다. GPT-5 mini, Qwen2.5-VL-7B, InternVL3-8B 모두에서 ColPali@5·@10보다 높은 전체 질의응답 점수를 얻었습니다.',
        },
        {
          type: 'table',
          table: {
            caption: 'LongDocURL 전체 질의응답 점수',
            columns: ['응답 생성 모델', 'ColPali\n@5', 'ColPali\n@10', 'H2DG'],
            rows: [
              ['GPT-5 mini', '63.25', '63.35', '66.72'],
              ['Qwen2.5-VL-7B', '48.45', '51.11', '52.31'],
              ['InternVL3-8B', '50.76', '48.47', '55.29'],
            ],
            note: 'HCLT 2026 논문 표 1. 0–100 점수이며 높을수록 좋습니다. 각 모델에서 더 높은 ColPali 점수 대비 +3.37, +1.20, +4.53점 개선됐습니다.',
          },
        },
        {
          type: 'text',
          text: '근거가 여러 페이지에 흩어진 Multi-page 질문에서도 세 모델 모두 점수가 높아졌습니다. 다만 InternVL3-8B의 Reasoning 유형에서는 H2DG가 42.89, ColPali@5가 43.99로 일부 세부 유형의 성능 차이는 남았습니다.',
        },
        {
          type: 'text',
          text: 'InternVL3-8B에서는 ColPali의 검색 페이지를 5개에서 10개로 늘렸을 때 점수가 50.76에서 48.47로 낮아졌습니다. 페이지 수를 늘리는 것보다 질문에 필요한 근거를 정확히 고르는 것이 더 나은 답변으로 이어진 경우입니다.',
        },
      ],
    },
  ],
};
