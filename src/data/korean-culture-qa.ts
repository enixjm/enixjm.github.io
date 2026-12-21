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
  shortTitle: '국립국어원 AI 말평 경진대회 대상',
  title: '2025 국립국어원 AI 말평 경진대회 · 한국문화 질의응답',
  context: '2025 · 팀 KUNLP · 문화체육관광부 장관상 · KT 특별상',
  featured: 2,
  thumbnail: {
    src: '/projects/korean-culture-qa/multiple-choice-results.png',
    alt: '선다형 정확도 개선: 기본 모델 78.50%, CoT 79.15%, Self-Consistency 82.08%, PoE 87.29%. 최종 발표자료의 비교 실험.',
    caption: '최종 발표자료 · 선다형 정확도 비교 (세로축 78부터)',
    width: 690,
    height: 389,
  },
  description: 'Midm 모델에 GRPO와 응답 유형별 자기 교정을 적용해 한국문화 질의응답 성능을 개선했습니다.',
  takeaway: '가 유형 49개 팀 중 정량 평가 1위를 기록하고, 최종 평가에서 대상과 KT 특별상을 수상했습니다.',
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
      title: '리더보드 1위와 대회 대상 수상',
      blocks: [
        {
          type: 'text',
          text: '팀 KUNLP로 참가해 한국문화 질의응답 가 유형에서 49개 팀 중 1위를 기록했습니다. 종합 점수는 75.51점으로, 2위 ISNLP보다 약 0.69점 높았습니다.',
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
            note: '국립국어원 공식 리더보드의 팀별 대표 점수입니다. 소수 둘째 자리로 반올림했습니다. 최종 평가 2025.08.01 · 확인 2026.12.14.',
          },
        },
        {
          type: 'text',
          text: '리더보드 평가 이후 정성·발표 평가를 거쳐 대상인 문화체육관광부 장관상과 KT 특별상을 수상했습니다. 최종 수상 결과는 2025년 10월 15일 발표됐습니다.',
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
      title: '데이터·추론 제약에 맞춘 모델 선정',
      blocks: [
        {
          type: 'text',
          text: '과제는 전통문화·역사·사회·과학기술 등 10개 영역의 질문에 답하는 것이었습니다. 제공 데이터는 학습 491문항, 검증 98문항, 시험 394문항이었습니다.',
        },
        {
          type: 'text',
          text: '선다형은 정답 번호, 단답형은 5어절 이하의 답, 서술형은 300–500자의 설명을 출력해야 했습니다. 각각 Accuracy, Exact Match, ROUGE-1·BERTScore·BLEURT 평균으로 평가해 응답 유형별로 학습과 추론 방법을 나눴습니다.',
        },
        {
          type: 'text',
          text: '외부 데이터나 API 모델을 사용할 수 없고, 제공 데이터의 변형·증강도 금지된 조건이었습니다. 추론은 RTX 4090 24GB 한 장에서 실행해야 했습니다. 기존 모델의 한국문화 지식을 활용하면서 허용된 범위의 학습과 프롬프트 개선에 집중했습니다.',
        },
        {
          type: 'text',
          text: '11개 후보를 비교해 Midm-2.0-Base-Instruct(11.5B)를 선택하고 8bit로 양자화했습니다. 기본 모델 비교에서 Midm은 66.10점, HyperCLOVAX-SEED-Think-14B는 66.21점으로 비슷했습니다. 추론 시간은 각각 16분 19초와 57분 37초여서 반복 실험과 제출 환경에 더 적합한 Midm을 선택했습니다.',
        },
      ],
      sources: [
        { label: '공식 과제 설명·데이터·참가 규정', href: competition.overview },
        { label: '모델 선정 실험 · 기술서 5쪽', href: '/projects/korean-culture-qa/model-report.pdf#page=5' },
      ],
    },
    {
      id: 'grpo-rewards',
      title: '서술형: 품질과 답변 길이를 반영한 GRPO',
      blocks: [
        {
          type: 'text',
          text: '서술형은 few-shot 예시 5개를 제외한 105문항으로 학습하고, 23문항으로 검증했습니다. VERL의 GRPO로 질문당 응답 6개를 비교했습니다. 학습률 5e-6, KL 계수 0.001로 30 epoch 학습했습니다.',
        },
        {
          type: 'text',
          text: 'ROUGE·BERTScore·BLEURT 점수를 각각 0–1로 정규화한 뒤 제곱해 보상에 반영했습니다. 정규화 구간은 순서대로 0.30–0.60, 0.65–0.85, 0.45–0.70이며 범위를 벗어난 값은 0과 1로 제한했습니다. 답변이 요구 길이인 300–500자를 충족하면 1점을 더해 품질과 형식을 함께 학습했습니다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/descriptive-results.png',
            alt: '서술형 평균 점수: 기본 모델 57.82, 프롬프트 개선 58.84, GRPO 59.54, GRPO와 프롬프트 개선 병행 61.73.',
            caption: '서술형 검증 23문항에서 GRPO와 프롬프트 개선을 함께 적용해 평균 점수가 57.82에서 61.73으로 상승했습니다. 최종 발표 8쪽 · 세로축 시작값 57.',
            width: 690,
            height: 389,
          },
        },
      ],
    },
    {
      id: 'short-answer-correction',
      title: '단답형: 후보 점수 필터링과 재추론',
      blocks: [
        {
          type: 'text',
          text: '기본형 문항은 beam search로 후보 5개를 생성했습니다. 답이 일치하면 확정하고, 다르면 시퀀스 점수를 softmax로 정규화해 평균 이상인 후보만 남겼습니다. 여러 후보가 남으면 질문과 후보를 다시 입력해 하나를 고르게 했습니다. 같은 오답이 반복됐다는 이유만으로 선택되는 경우를 줄이기 위한 방법입니다.',
        },
        {
          type: 'text',
          text: '배열·나열형에는 별도의 프롬프트를 적용했습니다. Zero-shot CoT로 항목의 시간·절차·논리 관계를 검토한 뒤, 최종 답에서 보기 기호의 순서만 추출했습니다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/short-answer-results.png',
            alt: '단답형 Exact Match: 기본 63.75, 프롬프트·다중 후보·재추론 70.46, 점수 필터링 추가 74.49, 나열형 Zero-shot CoT 추가 75.16.',
            caption: '단답형 EM은 63.75%에서 75.16%로 11.41%p 상승했습니다. Self-Consistency에는 프롬프트 개선·재추론이 포함되며, CoT는 배열·나열형에 적용했습니다. 최종 발표 11쪽 · 세로축 시작값 63.',
            width: 690,
            height: 388,
          },
        },
      ],
    },
    {
      id: 'multiple-choice-elimination',
      title: '선다형: 선택지 소거 후 재추론',
      blocks: [
        {
          type: 'text',
          text: '각 보기의 정답·오답 근거를 생성한 뒤 답을 고르게 했습니다. 질문마다 CoT 응답 5개를 만들고, 답이 모두 같으면 종료했습니다. 답이 갈릴 때는 한 번도 선택되지 않은 보기를 제거하는 Process of Elimination(PoE)을 적용했습니다.',
        },
        {
          type: 'text',
          text: '남은 보기의 번호를 연속되게 다시 매긴 뒤 재추론했습니다. 그래도 답이 갈리면 한 번 더 추론하고 다수결로 결정했습니다. 이 과정을 최대 3단계로 제한해 추론 횟수가 계속 늘어나지 않도록 했습니다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/multiple-choice-results.png',
            alt: '선다형 정확도: 기본 78.50, Zero-shot CoT 79.15, Self-Consistency 82.08, PoE 87.29.',
            caption: '선다형 정확도는 78.50%에서 87.29%로 8.79%p 상승했습니다. 최종 발표 15쪽의 비교 실험 기준 · 세로축 시작값 78.',
            width: 690,
            height: 389,
          },
        },
      ],
    },
    {
      id: 'results-by-question-type',
      title: '최종 시험 데이터의 유형별 성적',
      blocks: [
        {
          type: 'text',
          text: '최종 시험 데이터에서는 단답형 EM이 다마고치 팀과 공동 1위, 서술형 세 지표 평균이 60.54점으로 1위였습니다. 앞선 구성 요소별 비교 실험과는 평가 데이터가 다릅니다.',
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
            note: '공식 리더보드 점수를 소수 둘째 자리로 반올림했습니다. 순위는 49개 팀 대표 제출의 원점수로 계산했으며 동점은 공동 순위입니다. 2026.12.14 확인.',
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
