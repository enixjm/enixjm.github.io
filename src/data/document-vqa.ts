import type { Project, ProjectFigure } from './portfolio';

// HCLT 2026 논문과 사용자가 제공한 원본 그림 기준.
// 논문 표 1·2의 수치는 0–100 점수이며, 평균 페이지 수만 페이지 단위입니다.
const framework: ProjectFigure = {
  src: '/projects/agentic-document-vqa/framework.png',
  alt: '문서·절·페이지·요소로 구성된 그래프에서 에이전트가 근거를 탐색하고, 선택한 근거의 원본 페이지를 VLM에 전달하는 H2DG 구조',
  caption: '그림 1. H2DG의 문서 그래프 구축, 에이전트 기반 근거 탐색 및 원본 페이지를 이용한 답변 생성 과정.',
  width: 3520,
  height: 1544,
};

export const documentVqaProject: Project = {
  slug: 'agentic-document-vqa',
  shortTitle: 'H2DG: 긴 문서를 탐색하는 VQA 에이전트',
  title: 'Hierarchical Heterogeneous Document Graph Construction and Agentic Exploration for Long-Document Visual Question Answering',
  context: 'HCLT 2026 · 최우수논문상 · 1저자',
  featured: 3,
  draft: false,
  thumbnail: framework,
  cover: framework,
  description: '본문·표·그림을 연결한 그래프에서 답변 근거 탐색. VLM 3종에서 ColPali 대비 질의응답 점수 1.20~4.53점 상승.',
  takeaway: 'LongDocURL에서 질문당 평균 2.40페이지 선별. 모델별로 ColPali@5와 @10 중 더 높은 점수를 기준으로 비교.',
  tags: ['Agentic RAG', 'Document VQA', 'MinerU', 'BM25 · RRF'],
  repository: 'https://github.com/enixjm/H2DG',
  paper: '/projects/agentic-document-vqa/hclt-2026.pdf',
  sections: [
    {
      id: 'document-structure',
      title: '계층적 이종 문서 그래프 구축',
      blocks: [
        {
          type: 'text',
          text: '장문 문서에서는 본문과 본문이 참조하는 표 또는 그림이 서로 다른 페이지에 위치할 수 있다. 페이지 단위의 독립적인 검색에서 누락되기 쉬운 참조 관계를 반영하기 위해 문서의 계층 구조와 요소 간 관계를 하나의 그래프로 표현하였다.',
        },
        {
          type: 'text',
          text: 'MinerU를 이용하여 제목, 문단, 표, 그림, 캡션 및 각 요소의 위치 정보를 추출하였다. 그래프의 노드는 문서(Document), 절(Section), 페이지(Page), 요소(Element)의 네 유형으로 구분하였다.',
        },
        {
          type: 'text',
          text: '노드 간 관계는 포함(CONTAINS), 참조(REFERS_TO), 연속(CONTINUATION), 설명(DESCRIBES)으로 정의하였다. 포함 관계는 문서 파싱 결과에서 추출하고, 나머지 관계는 관련 요소와 주변 문맥을 언어 모델에 입력하여 판별하였다.',
        },
      ],
    },
    {
      id: 'locate-and-inspect',
      title: '에이전트 기반 근거 탐색 및 선택',
      blocks: [
        {
          type: 'text',
          text: '에이전트는 각 절의 제목과 요약을 바탕으로 초기 탐색 범위를 결정한다. 요약은 탐색 위치를 결정하는 데만 사용하며, 답변의 근거는 원문에서 확인한 요소로 한정한다.',
        },
        {
          type: 'text',
          text: 'Locate 단계에서는 원질문과 에이전트가 생성한 질의로 각각 BM25 검색을 수행하고, 검색 순위를 RRF로 통합하여 후보 요소의 일부를 제시한다. Inspect 단계에서는 후보의 원문과 인접 노드를 조회한다. 이때 참조 관계를 따라 본문에 언급된 표를 조회하거나 연속 관계를 따라 다음 페이지에 이어지는 내용을 확인할 수 있다.',
        },
        {
          type: 'text',
          text: 'Select 단계에서는 Inspect를 거친 요소만 선택할 수 있다. 근거가 불충분하면 다른 후보를 조사하거나 문서 전체를 재검색한다. 충분한 근거를 확보하거나 사전에 설정한 최대 탐색 단계에 도달하면 탐색을 종료한다.',
        },
        {
          type: 'text',
          text: '표의 배치와 그림 등 시각 정보를 보존하기 위해 선택한 요소가 포함된 원본 페이지를 문서 순서대로 정렬하여 시각언어모델(VLM)에 입력한다.',
        },
      ],
    },
    {
      id: 'evidence-selection',
      title: '근거 페이지 검색 성능',
      blocks: [
        {
          type: 'text',
          text: 'LongDocURL에서 H2DG가 선택한 근거는 질문당 평균 2.40페이지였다. ColPali@5와 비교하여 근거 재현율은 77.82에서 80.65로, 정밀도는 24.72에서 67.84로 상승하였다.',
        },
        {
          type: 'table',
          table: {
            caption: 'LongDocURL에서의 근거 페이지 선택 결과',
            columns: ['지표', 'ColPali\n@5', 'ColPali\n@10', 'H2DG'],
            rows: [
              ['평균 페이지 수', '5.00', '10.00', '2.40'],
              ['근거 재현율', '77.82', '85.16', '80.65'],
              ['근거 정밀도', '24.72', '14.19', '67.84'],
              ['하나 이상 근거 포함률', '90.79', '94.96', '94.62'],
              ['전체 근거 포함률', '65.43', '75.20', '66.64'],
            ],
            note: '논문 표 2. 페이지 수를 제외한 지표는 0–100 척도로 표시하였다. 재현율은 전체 정답 근거 중 검색된 비율, 정밀도는 검색된 페이지 중 정답 근거의 비율이다. 전체 근거 포함률은 필요한 근거를 모두 검색한 질문의 비율을 의미한다.',
          },
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/agentic-document-vqa/retrieval-quality.png',
            alt: 'ColPali의 검색 페이지 수 k를 1부터 10까지 늘렸을 때의 근거 재현율, 정밀도, 하나 이상 근거 포함률, 전체 근거 포함률과 평균 2.40페이지를 선택한 H2DG를 비교한 네 그래프.',
            caption: '그림 2. 검색 페이지 수에 따른 근거 검색 성능. 주황색 점은 H2DG, 청색 선은 ColPali top-k의 결과를 나타낸다.',
            width: 3505,
            height: 913,
          },
        },
        {
          type: 'text',
          text: '근거를 하나 이상 검색한 질문의 비율은 H2DG가 94.62, ColPali@10이 94.96으로 유사하였다. 반면 전체 근거 포함률은 각각 66.64와 75.20으로, ColPali@10이 더 높았다. 근거 재현율 역시 ColPali@10이 85.16으로 H2DG의 80.65를 상회하였다.',
        },
      ],
    },
    {
      id: 'answer-quality',
      title: '근거 검색 방법에 따른 질의응답 성능',
      blocks: [
        {
          type: 'text',
          text: '답변 생성 모델을 고정하고 근거 검색 방법만 변경하여 질의응답 성능을 비교하였다. GPT-5 mini, Qwen2.5-VL-7B, InternVL3-8B 모두에서 H2DG의 전체 점수가 ColPali@5 및 ColPali@10보다 높았다.',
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
            note: '논문 표 1. 각 모델에서 ColPali@5와 ColPali@10 중 높은 점수를 기준으로 각각 3.37점, 1.20점, 4.53점 상승하였다. 점수 범위는 0–100이다.',
          },
        },
        {
          type: 'text',
          text: '여러 페이지의 근거를 요구하는 Multi-page 유형에서도 세 모델 모두 성능이 향상되었다. 다만 InternVL3-8B의 Reasoning 유형에서는 H2DG가 42.89점으로 ColPali@5의 43.99점보다 낮았다.',
        },
        {
          type: 'text',
          text: 'InternVL3-8B에서 ColPali의 검색 페이지 수를 5개에서 10개로 늘리자 전체 점수는 50.76에서 48.47로 하락하였다. 해당 모델에서는 검색 페이지 수의 증가가 질의응답 성능 향상으로 이어지지 않았다.',
        },
      ],
    },
  ],
};
