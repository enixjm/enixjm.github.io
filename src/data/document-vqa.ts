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
  featured: { order: 4, venue: 'HCLT 2026', authorship: '1저자', award: '최우수논문상' },
  draft: false,
  thumbnail: framework,
  cover: framework,
  description: '본문·표·그림을 연결한 그래프에서 답변 근거 탐색. VLM 3종에서 ColPali 대비 질의응답 점수 1.20~4.53점 상승.',
  abstract: '본문과 표, 그림이 서로 다른 페이지에 분산된 문서에서 질문에 필요한 근거를 탐색하는 방법을 제안하였다. LongDocURL에서 질문당 평균 2.40페이지를 선택하였으며, 세 시각언어모델 모두에서 ColPali로 상위 5개 또는 10개 페이지를 검색했을 때보다 질의응답 점수가 높았다.',
  tags: ['Agentic RAG', 'Document VQA', 'MinerU', 'BM25 · RRF'],
  repository: 'https://github.com/enixjm/H2DG',
  paper: '/projects/agentic-document-vqa/hclt-2026.pdf',
  sections: [
    {
      id: 'document-structure',
      title: '문서 계층과 참조 관계의 그래프 표현',
      blocks: [
        {
          type: 'text',
          text: '본문에서 인용한 표가 다른 페이지에 있거나 하나의 표가 여러 페이지에 걸쳐 있는 경우, 페이지별 검색 점수만으로는 관련 내용을 함께 확보하기 어렵다. H2DG는 문서의 계층 구조와 요소 간 참조 관계를 하나의 그래프로 표현하고, 검색된 요소에서 관련 근거로 탐색 범위를 확장한다.',
        },
        {
          type: 'text',
          text: 'MinerU로 제목, 문단, 표, 그림, 캡션 및 위치 정보를 추출하고 문서·절·페이지·요소의 네 유형으로 노드를 구성하였다.',
        },
        {
          type: 'text',
          text: '포함 관계(CONTAINS)는 파싱 결과에서 직접 추출하였다. 참조(REFERS_TO), 연속(CONTINUATION), 설명(DESCRIBES) 관계는 관련 요소와 주변 문맥을 언어 모델에 입력하여 판별하였다.',
        },
      ],
    },
    {
      id: 'locate-and-inspect',
      title: '질의에 따른 탐색 범위 결정',
      blocks: [
        {
          type: 'text',
          text: '에이전트는 절의 제목과 요약을 바탕으로 탐색을 시작한다. 초기 위치를 잘못 선택하더라도 문서 전체를 다시 검색할 수 있으며, 요약은 최종 근거에 포함하지 않는다.',
        },
        {
          type: 'definitions',
          items: [
            { term: 'Locate', detail: '원질문과 에이전트가 생성한 질의로 각각 BM25 검색을 수행하고, 두 순위를 RRF로 통합하여 후보 요소의 미리보기를 구성한다.' },
            { term: 'Inspect', detail: '후보의 원문과 인접 노드를 조회한다. 본문이 인용한 표는 참조 관계를, 다음 페이지로 이어지는 표는 연속 관계를 따라 확인한다.' },
            { term: 'Select', detail: '원문을 확인한 요소 중 답변에 필요한 근거를 선택한다. 근거가 부족하면 추가 탐색을 수행하고, 충분한 근거를 확보하거나 최대 단계에 도달하면 종료한다.' },
          ],
        },
        {
          type: 'text',
          text: '선택한 요소가 실린 원본 페이지를 문서 순서대로 정렬하여 시각언어모델(VLM)에 입력하였다. 이 과정에서 표의 행과 열, 그림과 캡션의 배치 등 시각 정보가 유지된다.',
        },
      ],
    },
    {
      id: 'evidence-selection',
      title: '근거 페이지의 정밀도와 재현율',
      blocks: [
        {
          type: 'text',
          text: 'LongDocURL에서 ColPali가 검색 점수 순으로 5페이지 또는 10페이지를 선택하는 조건을 기준으로 삼았다. H2DG는 질문당 평균 2.40페이지를 선택하였다. ColPali@5와 비교하면 검색한 페이지 수는 절반 미만이었으나 근거 정밀도와 재현율은 모두 높았다.',
        },
        {
          type: 'table',
          table: {
            caption: '질문당 선택한 페이지 수와 정답 근거 포함률',
            columns: ['지표', 'ColPali\n@5', 'ColPali\n@10', 'H2DG'],
            rows: [
              ['평균 페이지 수', '5.00', '10.00', '2.40'],
              ['근거 재현율', '77.82', '85.16', '80.65'],
              ['근거 정밀도', '24.72', '14.19', '67.84'],
              ['하나 이상 근거 포함률', '90.79', '94.96', '94.62'],
              ['전체 근거 포함률', '65.43', '75.20', '66.64'],
            ],
            note: '논문 표 2. 페이지 수 외의 지표는 백분율이다. 재현율은 정답 페이지 중 검색된 비율, 정밀도는 검색한 페이지 중 정답인 비율이다. 근거 포함률은 질문 단위로 계산하였다.',
          },
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/agentic-document-vqa/retrieval-quality.png',
            alt: 'ColPali의 검색 페이지 수 k를 1부터 10까지 늘렸을 때의 근거 재현율, 정밀도, 하나 이상 근거 포함률, 전체 근거 포함률과 평균 2.40페이지를 선택한 H2DG를 비교한 네 그래프.',
            caption: '그림 2. 검색 페이지 수에 따른 근거 선택 성능. 파란 선은 ColPali의 검색 개수(k)를 1에서 10까지 변경한 결과이며, 주황색 점은 H2DG의 평균 성능이다.',
            width: 3505,
            height: 913,
          },
        },
        {
          type: 'text',
          text: '근거를 하나 이상 찾은 질문의 비율은 H2DG가 94.62%, ColPali@10이 94.96%로 비슷하였다. 그러나 근거를 모두 찾은 비율은 각각 66.64%와 75.20%로 8.56%p 차이가 났다. 여러 페이지의 근거를 빠짐없이 확보해야 하는 경우에는 ColPali@10이 유리하였다.',
        },
      ],
    },
    {
      id: 'answer-quality',
      title: '근거 선택이 최종 답변에 미치는 영향',
      blocks: [
        {
          type: 'text',
          text: '각 VLM에 동일한 질문을 입력하고 근거 페이지의 선정 방법만 변경하였다. ColPali의 두 조건 중 높은 점수와 비교했을 때 H2DG의 점수는 GPT-5 mini에서 3.37점, Qwen2.5-VL-7B에서 1.20점, InternVL3-8B에서 4.53점 상승하였다.',
        },
        {
          type: 'table',
          table: {
            caption: 'LongDocURL 질의응답 점수(0–100)',
            columns: ['응답 생성 모델', 'ColPali\n@5', 'ColPali\n@10', 'H2DG'],
            rows: [
              ['GPT-5 mini', '63.25', '63.35', '66.72'],
              ['Qwen2.5-VL-7B', '48.45', '51.11', '52.31'],
              ['InternVL3-8B', '50.76', '48.47', '55.29'],
            ],
            note: '논문 표 1. ColPali@5와 ColPali@10은 각각 검색 점수가 높은 5개, 10개 페이지를 입력한 결과이다.',
          },
        },
        {
          type: 'text',
          text: '개선 폭이 가장 큰 모델은 InternVL3-8B였다. ColPali가 제공하는 페이지를 5개에서 10개로 늘렸을 때 점수는 50.76에서 48.47로 하락한 반면, H2DG로 근거를 선별했을 때는 55.29로 상승하였다.',
        },
        {
          type: 'text',
          text: '복수 페이지에 걸친 질문(Multi-page)에서도 세 모델 모두 점수가 상승하였다. 다만 추론형 질문(Reasoning)에 InternVL3-8B로 답한 경우 H2DG가 42.89점으로 ColPali@5의 43.99점보다 낮았다.',
        },
      ],
    },
  ],
};
