import type { Project } from './portfolio';

// 방법·학습 설정: 모델 기술서 v3.0 (2025.08.10).
// 비교 그래프: 최종 발표자료 (2025.10.02), 슬라이드 8·11·15.
// 선다형 비교 수치와 마지막 투표 규칙은 두 자료가 달라 최종 발표를 따릅니다.
// 대회 설명·점수·수상: 아래 국립국어원 공식 페이지를 2026.12.14 확인.
// 순위는 리더보드의 49개 팀 대표 제출 점수로 계산하며, 동률은 공동 순위입니다.
// KUNLP 75.5110787, ISNLP 74.8240865. 반올림 전 차이는 0.6869922점.
// 선다형은 cocacola 89.1191710, bugcore 88.0829016에 이은 3위입니다.
const competition = {
  overview: 'https://kli.korean.go.kr/taskOrdtm/taskList.do?clCd=END_TASK&subMenuId=sub01&taskOrdtmId=180',
  leaderboard: 'https://kli.korean.go.kr/taskOrdtm/taskLeaderBoard.do?clCd=END_TASK&subMenuId=sub04&taskOrdtmId=180',
  awards: 'https://kli.korean.go.kr/benchmark/taskBoardsOrdtm/boardsOrdtm/noticeView.do?boardOrdtmId=&recordId=472',
};

export const koreanCultureQaProject: Project = {
  slug: 'korean-culture-qa',
  shortTitle: '한국문화 질의응답을 위한 GRPO와 자기 교정',
  title: '2025 국립국어원 AI 말평 경진대회 · 한국문화 질의응답',
  context: '2025 · 팀 KUNLP · 대상 · KT 특별상',
  description: '외부 데이터를 사용할 수 없는 조건에서 Midm의 응답을 개선한 프로젝트. 서술형에는 GRPO 학습을, 단답형과 선다형에는 유형별 자기 교정 절차를 적용했습니다.',
  takeaway: '가 유형 리더보드 49개 팀 중 1위. 정성·발표 평가를 거쳐 대회 대상인 문화체육관광부 장관상과 KT 특별상을 수상했습니다.',
  tags: ['GRPO', 'VERL', 'Self-Consistency', 'Korean QA'],
  repository: '',
  resources: [
    { label: '공식 대회·과제 안내', href: competition.overview },
    { label: '공식 리더보드 · 가 유형', href: competition.leaderboard },
    { label: '모델 기술서 PDF', href: '/projects/korean-culture-qa/model-report.pdf' },
    { label: 'huggingface.co/GYJeong/Midm-2.0-Base-Instruct-KorQA', href: 'https://huggingface.co/GYJeong/Midm-2.0-Base-Instruct-KorQA' },
  ],
  draft: false,
  sections: [
    {
      id: 'competition-results',
      title: '공식 리더보드 1위, 최종 대상',
      blocks: [
        {
          type: 'text',
          text: '국립국어원이 공개한 한국문화 질의응답 가 유형 리더보드에서 KUNLP는 49개 팀 중 1위를 기록했습니다. 종합 평가점수는 75.51점으로, 2위 ISNLP보다 약 0.69점 높았습니다.',
        },
        {
          type: 'table',
          table: {
            caption: '공식 리더보드 상위 5개 팀 · 가 유형',
            variant: 'leaderboard',
            columns: ['순위', '팀', '종합 점수'],
            rows: [
              ['1', 'KUNLP', '75.51'],
              ['2', 'ISNLP', '74.82'],
              ['3', 'HCNLP', '74.49'],
              ['4', '다마고치', '74.03'],
              ['5', 'cocacola', '73.87'],
            ],
            highlightedRows: [0],
            note: '국립국어원 리더보드의 팀별 대표 제출 결과. 마지막 평가 시각은 2025.08.01 00:11이며, 점수는 소수 둘째 자리로 반올림했습니다. 2026.12.14 확인.',
          },
        },
        {
          type: 'text',
          text: '최종 수상은 리더보드 점수만으로 결정되지 않았습니다. 대회는 상위 팀을 대상으로 정성 평가와 발표 평가를 진행했으며, 정량·정성·발표 평가를 종합해 수상자를 선정했습니다. 2025년 10월 15일 공식 결과 공지에서 KUNLP의 대상(문화체육관광부 장관상)과 KT 특별상 수상을 확인할 수 있습니다.',
        },
      ],
      sources: [
        { label: '가 유형 공식 리더보드', href: competition.leaderboard },
        { label: '공식 수상 결과', href: competition.awards },
        { label: '대회 평가 규정', href: competition.overview },
      ],
    },
    {
      id: 'model-and-constraints',
      title: '한국문화 지식, 응답 형식, 추론 제약',
      blocks: [
        {
          type: 'text',
          text: '한국문화 질의응답은 전통문화·역사·사회·과학기술 등 10개 영역의 지식을 평가하는 과제입니다. 답안 제출 기간은 2025년 6월 11일부터 7월 31일까지였고, 데이터는 학습 491문항, 검증 98문항, 시험 394문항으로 구성됐습니다.',
        },
        {
          type: 'text',
          text: '선다형은 보기의 정답 번호를 출력하고 Accuracy로 평가합니다. 단답형은 5어절 이하의 답을 생성하며, 띄어쓰기·약어 등 허용된 정답 표현과의 Exact Match로 평가합니다. 서술형은 300–500자의 설명을 생성하고 ROUGE-1·BERTScore·BLEURT의 평균으로 평가합니다. 같은 한국문화 지식이라도 응답 형식에 따라 별도의 추론과 후처리가 필요했습니다.',
        },
        {
          type: 'text',
          text: '가 유형은 외부 데이터 사용과 과제 데이터의 변형·증강을 금지했습니다. 외부 API 모델도 사용할 수 없고, RTX 4090 24GB 한 장에서 추론해야 했습니다. 입력 형식을 바꾸는 것은 허용돼, 보유 지식을 활용하는 학습과 유형별 프롬프트·추론 절차에 집중했습니다.',
        },
        {
          type: 'text',
          text: '11개 후보 모델을 비교한 뒤 Midm-2.0-Base-Instruct(11.5B)를 선택하고 추론에는 8bit 양자화를 적용했습니다. 제공 데이터 전체에 대한 기본 모델 비교에서 Midm의 종합 점수는 66.10, HyperCLOVAX-SEED-Think-14B는 66.21로 비슷했습니다. 같은 비교에서 추론 시간은 각각 16분 19초와 57분 37초여서, 반복 실험과 추론 비용을 고려해 Midm을 선택했습니다.',
        },
      ],
      sources: [
        { label: '공식 과제 설명·데이터·참가 규정', href: competition.overview },
        { label: '모델 선정 실험 · 기술서 5쪽', href: '/projects/korean-culture-qa/model-report.pdf#page=5' },
      ],
    },
    {
      id: 'grpo-rewards',
      title: '서술형: 답변 품질과 길이를 함께 보상하기',
      blocks: [
        {
          type: 'text',
          text: '서술형 학습에는 few-shot 예시 5개를 제외한 105문항을 사용하고, 23문항으로 검증했습니다. VERL 기반 GRPO로 질문당 6개 응답을 비교하며 학습했습니다. 학습률은 5e-6, KL 페널티 계수는 0.001, 학습 기간은 30 epoch로 설정했습니다.',
        },
        {
          type: 'text',
          text: '보상은 ROUGE, BERTScore, BLEURT와 응답 길이로 구성했습니다. 세 품질 지표는 관측된 점수 구간을 0–1로 정규화하고 제곱했습니다. 사용한 구간은 각각 0.30–0.60, 0.65–0.85, 0.45–0.70이며, 범위 밖의 값은 0 또는 1로 제한했습니다. 여기에 응답이 300–500자이면 1점을 더했습니다. 점수가 몰린 구간의 차이를 학습에 반영하면서 요구된 길이도 지키도록 설계한 보상입니다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/descriptive-results.png',
            alt: '서술형 평균 점수: 기본 모델 57.82, 프롬프트 개선 58.84, GRPO 59.54, GRPO와 프롬프트 개선 병행 61.73.',
            caption: '서술형 검증 23문항의 ROUGE-1·BERTScore·BLEURT 평균. GRPO와 프롬프트 개선을 함께 적용해 57.82에서 61.73으로 3.91점 상승했습니다. 최종 발표 8쪽의 원본 그래프이며, 세로축은 57부터 시작합니다.',
            width: 690,
            height: 389,
          },
        },
      ],
    },
    {
      id: 'short-answer-correction',
      title: '단답형: 후보를 걸러낸 뒤 다시 답하기',
      blocks: [
        {
          type: 'text',
          text: '기본형 문항은 beam search로 답변 후보 5개를 생성합니다. 모두 같으면 바로 답을 확정하고, 다르면 시퀀스 점수를 softmax로 정규화해 평균 이상인 후보만 남깁니다. 복수 후보가 남은 경우 원래 질문과 후보를 함께 제시해 하나를 고르게 했습니다. 같은 오답이 여러 번 나왔다는 이유만으로 선택되는 문제를 줄이기 위한 절차입니다.',
        },
        {
          type: 'text',
          text: '배열·나열형 문항은 별도로 처리했습니다. Zero-shot CoT로 항목 사이의 시간·절차·논리 관계를 검토하게 한 뒤, 최종 응답에서는 보기 기호의 순서만 추출했습니다. 기본형의 후보 검증과 나열형의 순서 추론을 구분한 구성입니다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/short-answer-results.png',
            alt: '단답형 Exact Match: 기본 63.75, 프롬프트·다중 후보·재추론 70.46, 점수 필터링 추가 74.49, 나열형 Zero-shot CoT 추가 75.16.',
            caption: '각 단계를 누적 적용한 단답형 비교 실험. Self-Consistency 단계에는 프롬프트 개선과 재추론도 포함되며, 마지막 CoT는 배열·나열형에 적용했습니다. EM은 63.75%에서 75.16%로 11.41%p 상승했습니다. 최종 발표 11쪽. 세로축은 63부터 시작합니다.',
            width: 690,
            height: 388,
          },
        },
      ],
    },
    {
      id: 'multiple-choice-elimination',
      title: '선다형: 후보가 엇갈리면 선택지를 줄여 재추론',
      blocks: [
        {
          type: 'text',
          text: '선택지별 정답·오답 근거를 먼저 생성한 뒤 정답을 선택하도록 했습니다. 동일 질문에 대해 CoT 응답 5개를 생성하고, 답이 모두 일치하면 추론을 종료합니다. 답이 갈리면 한 번도 선택되지 않은 보기를 제거하는 Process of Elimination(PoE)을 적용했습니다.',
        },
        {
          type: 'text',
          text: '남은 보기에는 연속된 번호를 다시 부여해 모델이 없는 번호를 출력하는 문제를 줄이고, 축소한 후보로 재추론합니다. 다시 답이 엇갈리면 한 차례 더 추론한 뒤 다수결로 최종 답을 선택합니다. 선택지 비교, 다중 응답 검토, 후보 소거를 결합한 최대 3단계 구조입니다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/multiple-choice-results.png',
            alt: '선다형 정확도: 기본 78.50, Zero-shot CoT 79.15, Self-Consistency 82.08, PoE 87.29.',
            caption: '최종 발표 15쪽의 선다형 비교 실험. 정확도는 78.50%에서 87.29%로 8.79%p 상승했습니다. 8월 기술서 표 10과 비교 수치가 달라 이 페이지는 최종 발표를 기준으로 정리했습니다. 세로축은 78부터 시작합니다.',
            width: 690,
            height: 389,
          },
        },
      ],
    },
    {
      id: 'results-by-question-type',
      title: '단답형 공동 1위, 서술형 평균 1위',
      blocks: [
        {
          type: 'text',
          text: '공식 리더보드의 세부 점수에서는 단답형 Exact Match가 다마고치 팀과 공동 1위였고, 서술형 세 지표의 평균은 60.54점으로 1위였습니다. 앞의 구성 요소별 실험과 평가 범위가 다른, 대회 시험 데이터에 대한 결과입니다.',
        },
        {
          type: 'table',
          table: {
            caption: 'KUNLP의 유형별 성적 · 가 유형 49개 팀 기준',
            columns: ['평가 항목', '점수', '순위'],
            rows: [
              ['선다형 · Accuracy', '87.56', '3위'],
              ['단답형 · Exact Match', '78.43', '공동 1위'],
              ['서술형 · 세 지표 평균', '60.54', '1위'],
              ['서술형 · ROUGE-1', '49.38', '1위'],
              ['서술형 · BERTScore', '74.98', '1위'],
              ['서술형 · BLEURT', '57.25', '2위'],
            ],
            note: '점수는 공식 리더보드 원값을 소수 둘째 자리로 반올림했습니다. 지표별 순위는 49개 팀의 대표 제출 원점수를 비교해 계산했으며, 동점은 공동 순위로 표기했습니다. 2026.12.14 확인.',
          },
        },
        {
          type: 'text',
          text: '선다형 정확도는 cocacola(89.12), bugcore(88.08)에 이어 3위였고, BLEURT는 다마고치(57.29)보다 낮았습니다. 단답형과 서술형 평균에서 높은 점수를 확보한 것이 종합 1위로 이어졌습니다.',
        },
      ],
      sources: [{ label: '49개 팀의 세부 점수 확인', href: competition.leaderboard }],
    },
  ],
};
