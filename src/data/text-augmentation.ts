import type { Project } from './portfolio';

// 한국통신학회 2024년도 하계종합학술발표회 13A-P-14. 수치는 원고 2쪽 표 1–3 기준.
export const textAugmentationProject: Project = {
  slug: 'text-augmentation',
  shortTitle: '문서 요약을 활용한 한국어 뉴스 분류 데이터 증강',
  title: '문서 요약 기반의 텍스트 데이터 증강 기법에 관한 연구',
  context: '한국통신학회 하계종합학술발표회 2024.06 · 포스터 발표 · 단독 저자',
  description: '추출 요약과 생성 요약으로 한국어 뉴스 분류 데이터 증강. TextRank 요약문 추가 시 BERT 분류 F1 0.7919에서 0.9349로 상승.',
  abstract: '한 기사에서 원문과 주제가 같은 짧은 학습 사례를 추가로 얻기 위해 요약문을 활용하였다. 사람이 작성한 요약문과 세 가지 자동 요약 방식을 비교한 결과, 원문에서 주요 문장을 추출하는 TextRank를 사용했을 때 뉴스 분류 F1이 가장 높았다.',
  tags: ['Data Augmentation', 'Text Summarization', 'TextRank', 'BERT'],
  repository: '',
  resources: [
    { label: '학회 프로그램 · 13A-P-14 (PDF, 50 MB)', href: 'https://conf.kics.or.kr/e2024s/downloadProgram?type=program#page=117' },
  ],
  sections: [
    {
      id: 'news-sample',
      title: '뉴스 기사의 주제 분류와 요약문 증강',
      blocks: [
        {
          type: 'text',
          text: 'AI Hub의 ‘문서요약 텍스트’에서 정치, 경제, 사회, 스포츠, IT·과학 분야의 뉴스 기사 500건을 무작위로 추출하였다. 원문을 먼저 학습용 400건과 검증용 100건으로 나눈 뒤 학습용 기사에만 요약문을 추가하였다.',
        },
        {
          type: 'text',
          text: 'TextRank는 원문에서 중요도가 높은 문장을 추출한다. T5와 KoBART는 원문의 내용을 새로운 문장으로 요약한다. 각 모델의 요약문과 사람이 작성한 참조 요약문에 원문과 같은 주제 레이블을 부여하고, 증강 방식별로 한국어 BERT 분류기를 학습하였다.',
        },
      ],
    },
    {
      id: 'classification-f1',
      title: '요약 방식에 따른 뉴스 분류 성능',
      blocks: [
        {
          type: 'table',
          table: {
            variant: 'unit-score',
            caption: '학습 데이터 구성별 검증 F1',
            columns: ['학습 데이터', '분류 F1'],
            rows: [
              ['원문', '0.7919'],
              ['원문 + 참조 요약', '0.8950'],
              ['원문 + TextRank', '0.9349'],
              ['원문 + T5', '0.8787'],
              ['원문 + KoBART', '0.8431'],
            ],
            highlightedRows: [2],
            note: '논문 표 3. 막대는 0에서 1까지의 F1을 나타낸다. 각 조건에서 동일한 검증 기사 100건을 사용하였다.',
          },
        },
        {
          type: 'text',
          text: 'TextRank 요약문을 추가하자 분류 F1이 0.7919에서 0.9349로 0.1430 상승하였다. 참조 요약문을 추가했을 때보다 0.0399, 생성 요약 중 가장 높은 성능을 보인 T5보다 0.0562 높았다.',
        },
      ],
    },
    {
      id: 'summary-quality',
      title: '요약문 품질과 분류 성능',
      blocks: [
        {
          type: 'text',
          text: '요약문의 퍼플렉서티(Perplexity)와 ROUGE 점수를 분류 F1과 비교하였다. 생성 요약 두 방식 중 T5는 KoBART보다 퍼플렉서티가 낮고 ROUGE-1, ROUGE-2, ROUGE-L이 모두 높았다. 두 조건의 분류 F1 차이는 0.0356이었다.',
        },
        {
          type: 'table',
          table: {
            caption: '요약 방식별 퍼플렉서티와 ROUGE',
            columns: ['요약 방식', 'PPL', 'R-1', 'R-2', 'R-L'],
            rows: [
              ['참조 요약', '1.3940', '0.1366', '0.0678', '0.1319'],
              ['TextRank', '1.3841', '0.5408', '0.5118', '0.5408'],
              ['T5', '1.3626', '0.1750', '0.1228', '0.1738'],
              ['KoBART', '1.4039', '0.1071', '0.0717', '0.1054'],
            ],
            note: '논문 표 1·2. R-1, R-2, R-L은 각각 ROUGE-1, ROUGE-2, ROUGE-L을 나타낸다. 요약 전 원문의 퍼플렉서티(PPL)는 1.5349였다.',
          },
        },
        {
          type: 'text',
          text: '전체 조건에서 퍼플렉서티가 가장 낮은 방식은 T5였으나 분류 F1은 TextRank가 가장 높았다. 따라서 이 실험에서는 퍼플렉서티만으로 분류에 가장 유리한 요약 방식을 고를 수 없었다. 원문과 요약문의 비율이나 학습 기사 수에 따른 차이는 별도의 실험이 필요하다.',
        },
      ],
    },
  ],
};
