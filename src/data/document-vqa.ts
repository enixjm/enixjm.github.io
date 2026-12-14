import type { Project, ProjectFigure } from './portfolio';

// HCLT 2026 논문과 사용자가 제공한 원본 그림 기준.
// 논문 표 1·2의 수치는 0–100 점수이며, 평균 페이지 수만 페이지 단위입니다.
const framework: ProjectFigure = {
  src: '/projects/agentic-document-vqa/framework.png',
  alt: 'H2DG 전체 구조. 문서를 Document–Section–Page–Element 그래프로 구성하고, 에이전트가 근거를 탐색·확인한 뒤 선택한 요소의 원본 페이지를 VLM에 전달합니다.',
  caption: '문서 파싱과 그래프 구축, 에이전트 탐색, 근거 페이지 복원, 답변 생성으로 이어지는 H2DG의 전체 구조. 논문 그림 1.',
  width: 3520,
  height: 1544,
};

export const documentVqaProject: Project = {
  slug: 'agentic-document-vqa',
  shortTitle: 'H2DG: 문서 구조를 따라 근거를 찾는 VQA 에이전트',
  title: 'Hierarchical Heterogeneous Document Graph Construction and Agentic Exploration for Long-Document Visual Question Answering',
  context: 'HCLT 2026 · 최우수논문상 · 1저자',
  featured: 2,
  draft: false,
  thumbnail: framework,
  cover: framework,
  description: '문서의 계층과 요소 간 관계를 그래프로 연결하고, 에이전트가 직접 확인한 근거의 원본 페이지로 답변하는 긴 시각 문서 질의응답 연구.',
  takeaway: 'LongDocURL에서 평균 2.40페이지를 선택하고, 세 생성 모델 모두 ColPali top-k 검색보다 높은 전체 질의응답 점수를 기록했습니다.',
  tags: ['Agentic RAG', 'Document VQA', 'MinerU', 'BM25 · RRF'],
  repository: 'https://github.com/enixjm/H2DG',
  paper: '/projects/agentic-document-vqa/hclt-2026.pdf',
  sections: [
    {
      id: 'document-structure',
      title: '서로 다른 페이지의 근거를 연결하기',
      blocks: [
        {
          type: 'text',
          text: '긴 문서에서는 표의 수치, 그 수치를 설명하는 본문, 다른 페이지의 그림이 함께 있어야 답할 수 있는 질문이 있습니다. 페이지를 독립적으로 순위화하는 top-k 검색만으로는 이러한 근거의 조합과 연결 관계를 충분히 반영하기 어렵습니다. H2DG는 문서의 구조 자체를 탐색에 사용합니다.',
        },
        {
          type: 'text',
          text: 'MinerU로 제목·문단·표·그림·캡션과 페이지 위치, 경계상자를 추출한 뒤 Document, Section, Page, Element의 네 종류 노드를 만듭니다. 문서 전체, 논리적 섹션, 물리적 페이지, 실제 근거 요소를 구분해 표현합니다.',
        },
        {
          type: 'text',
          text: '노드 사이에는 포함 관계(CONTAINS), 본문이 다른 요소를 참조하는 관계(REFERS_TO), 페이지 경계로 나뉜 표·문단의 연속 관계(CONTINUATION), 표·그림과 설명문의 관계(DESCRIBES)를 연결합니다. 포함 관계는 파서의 구조 정보로 생성하고, 나머지 관계는 관련 요소와 주변 문맥을 LLM에 제공해 판별합니다.',
        },
      ],
    },
    {
      id: 'locate-and-inspect',
      title: '후보를 찾고, 내용을 확인하고, 다시 탐색하기',
      blocks: [
        {
          type: 'text',
          text: '에이전트는 최상위 섹션 구조와 사전에 생성한 섹션 요약에서 탐색을 시작합니다. 요약은 어느 영역을 살펴볼지 정하는 길잡이이며, 최종 답변의 직접적인 근거로 사용하지 않습니다.',
        },
        {
          type: 'text',
          text: 'Locate는 현재까지 확인한 내용을 바탕으로 여러 검색 질의를 만들고, 원질의와 생성한 질의 각각에 대해 Element를 BM25로 검색합니다. 결과 순위는 Reciprocal Rank Fusion(RRF)으로 합치고, 후보의 압축된 내용을 먼저 보여줍니다. Inspect는 후보의 실제 내용과 하위 구조, 연결된 관계를 확인합니다. 본문에서 참조하는 표로 이동하거나, 다음 페이지에 이어진 표를 찾아가는 탐색이 여기서 이루어집니다.',
        },
        {
          type: 'text',
          text: '실제 내용을 확인한 Element만 Select로 근거 집합에 넣습니다. 근거가 부족하면 다른 후보를 확인하거나 문서 전체에서 다시 검색하므로, 초기 섹션 선택이 이후 경로를 고정하지 않습니다. 충분한 근거를 모았다고 판단하거나 최대 탐색 단계에 도달하면 탐색을 종료합니다.',
        },
        {
          type: 'text',
          text: '선택한 요소는 해당 요소가 포함된 원본 페이지 이미지로 복원합니다. 페이지를 문서 순서대로 정렬해 질의와 함께 VLM에 전달하므로, 최종 응답 생성에는 텍스트로 압축된 검색 결과 대신 원래 문서의 시각 정보가 사용됩니다.',
        },
      ],
    },
    {
      id: 'evidence-selection',
      title: '평균 2.40페이지로 구성한 근거 집합',
      blocks: [
        {
          type: 'text',
          text: 'LongDocURL에서 H2DG는 질의마다 필요한 페이지 수를 조절해 평균 2.40페이지를 선택했습니다. ColPali@5의 5.00페이지보다 적은 페이지로 근거 재현율은 77.82에서 80.65, 정밀도는 24.72에서 67.84로 높아졌습니다.',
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
            note: 'HCLT 2026 논문 표 2에서 발췌. 평균 페이지 수를 제외한 지표는 0–100 점수입니다. 재현율은 정답 근거 중 찾은 비율, 정밀도는 선택한 페이지 중 정답 근거의 비율입니다. 전체 근거 포함률은 필요한 모든 근거 페이지를 찾은 질의의 비율입니다.',
          },
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/agentic-document-vqa/retrieval-quality.png',
            alt: 'ColPali의 검색 페이지 수 k를 1부터 10까지 늘렸을 때의 근거 재현율, 정밀도, 하나 이상 근거 포함률, 전체 근거 포함률과 평균 2.40페이지를 선택한 H2DG를 비교한 네 그래프.',
            caption: '검색 페이지 수에 따른 ColPali의 변화와 H2DG의 근거 선택 결과. 주황색 점은 H2DG, 파란색 선은 ColPali top-k입니다. 논문 그림 2.',
            width: 3505,
            height: 913,
          },
        },
        {
          type: 'text',
          text: '더 적게 선택하는 만큼 포괄성에는 차이가 남습니다. ColPali@10은 H2DG보다 근거 재현율과 전체 근거 포함률이 높습니다. 반면 H2DG는 훨씬 작은 페이지 집합에서 높은 정밀도를 유지했고, 하나 이상 근거 포함률은 94.62로 ColPali@10의 94.96과 비슷한 수준을 보였습니다.',
        },
      ],
    },
    {
      id: 'answer-quality',
      title: '근거 선택의 차이가 답변 성능으로 이어지는가',
      blocks: [
        {
          type: 'text',
          text: '응답 생성 모델을 고정하고 검색 방법을 바꾸어 비교했습니다. GPT-5 mini, Qwen2.5-VL-7B, InternVL3-8B 모두에서 H2DG가 ColPali@5와 ColPali@10보다 높은 전체 질의응답 점수를 기록했습니다.',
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
            note: 'HCLT 2026 논문 표 1의 전체 점수. 0–100 범위이며 높을수록 좋습니다. 두 ColPali 설정 중 더 높은 점수 대비 향상 폭은 각각 +3.37, +1.20, +4.53점입니다. 정답 근거 페이지를 제공하는 Oracle 조건은 원문 표에서 별도로 보고합니다.',
          },
        },
        {
          type: 'text',
          text: '여러 페이지에 정답 근거가 있는 Multi-page 질의에서도 세 모델 모두 ColPali 기반 검색보다 높은 점수를 보였습니다. 다만 모든 세부 유형에서 개선된 것은 아닙니다. InternVL3-8B의 Reasoning 점수는 H2DG 42.89, ColPali@5 43.99로 ColPali가 소폭 높았습니다.',
        },
        {
          type: 'text',
          text: '이 결과는 페이지를 더 많이 가져오는 것만으로 최종 응답이 좋아지지는 않는다는 점을 보여줍니다. 예를 들어 InternVL3-8B는 ColPali의 검색 수를 5개에서 10개로 늘렸을 때 전체 점수가 50.76에서 48.47로 낮아졌습니다. 문서 구조를 이용해 필요한 근거를 선별하는 방식이 어떤 차이를 만드는지 확인한 실험입니다.',
        },
      ],
    },
  ],
};
