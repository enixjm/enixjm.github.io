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
  featured: {
    order: 2,
    venue: '국립국어원 AI 말평 경진대회',
    award: '대상',
    title: '한국문화 질의응답을 위한 GRPO 학습',
    caption: '국립국어원 공식 수상 결과 · 팀 KUNLP · KT 특별상',
    code: { venue: 'AI 말평 2025', topic: '한국문화 질의응답의 문항 유형별 추론' },
  },
  description: 'Midm에 GRPO와 문항 유형별 답변 교정 적용. 한국문화 질의응답 가 유형에서 75.51점으로 1위.',
  abstract: '한국문화 질의응답 과제에서 KUNLP는 종합 75.51점으로 가 유형 49개 팀 중 1위를 기록하였다. 서술형은 답변의 내용과 길이를 보상에 반영하여 Midm을 GRPO로 학습하였다. 단답형과 선다형에는 여러 후보 중 가능성이 높은 답을 추려 다시 추론하는 방식을 적용하였다.',
  tags: ['GRPO', 'VERL', 'Self-Consistency', 'Korean QA'],
  repository: 'https://github.com/enixjm/AI_Mal-Pyeong',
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
      title: '가 유형 종합 순위',
      blocks: [
        {
          type: 'text',
          text: '가 유형은 참가 팀이 제출한 모델을 동일한 환경에서 평가하였다. 공식 리더보드의 팀별 대표 점수를 기준으로 KUNLP는 2위 ISNLP에 0.69점 앞섰다.',
        },
        {
          type: 'table',
          table: {
            caption: '공식 리더보드 상위 5개 팀',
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
            note: '국립국어원 공식 리더보드. 점수는 소수 둘째 자리까지 표시하였다. 최종 평가 2025.08.01 · 확인 2026.12.14.',
          },
        },
        {
          type: 'text',
          text: '국립국어원은 정량 평가와 정성·발표 평가를 거쳐 2025년 10월 15일 수상 팀을 발표하였다. KUNLP는 대상(문화체육관광부 장관상)과 KT 특별상을 수상하였다.',
        },
      ],
      sources: [
        { label: '공식 수상 결과', href: competition.awards },
      ],
    },
    {
      id: 'results-by-question-type',
      title: '문항 유형별 평가 결과',
      blocks: [
        {
          type: 'text',
          text: '최종 시험 394문항에서 KUNLP는 서술형 1위, 단답형 공동 1위, 선다형 3위를 기록하였다. 대회 공식 점수와 이후 제시하는 유형별 비교 실험의 점수는 서로 다른 평가 데이터에서 산출하였다.',
        },
        {
          type: 'table',
          table: {
            caption: 'KUNLP의 문항 유형별 점수 및 순위',
            columns: ['평가 항목', '점수', '순위'],
            rows: [
              ['선다형 · Accuracy', '87.56', '3위'],
              ['단답형 · Exact Match', '78.43', '공동 1위'],
              ['서술형 · 세 지표 평균', '60.54', '1위'],
              ['서술형 · ROUGE-1', '49.38', '1위'],
              ['서술형 · BERTScore', '74.98', '1위'],
              ['서술형 · BLEURT', '57.25', '2위'],
            ],
            note: '49개 팀의 대표 점수를 반올림하기 전에 순위를 산출하였다. 동점은 공동 순위로 처리하였다. 2026.12.14 확인.',
          },
        },
        {
          type: 'text',
          text: '단답형에서는 KUNLP와 다마고치가 모두 78.43%의 완전 일치율을 기록하였다. 서술형에서는 KUNLP가 BLEURT에서 다마고치에 0.04점 뒤졌으나 ROUGE-1과 BERTScore에서 각각 1위를 기록하여 세 지표의 평균이 가장 높았다.',
        },
      ],
      sources: [{ label: '팀별 세부 점수', href: competition.leaderboard }],
    },
    {
      id: 'model-and-constraints',
      title: '제출 환경과 기반 모델 선정',
      blocks: [
        {
          type: 'text',
          text: '과제는 전통문화, 역사, 사회, 과학기술 등 10개 영역의 한국문화 지식을 평가한다. 제공된 학습 491문항과 검증 98문항 외에 외부 데이터나 API 기반 모델을 사용할 수 없었으며, 데이터 변형과 증강도 허용되지 않았다.',
        },
        {
          type: 'text',
          text: '추론 환경이 RTX 4090 24GB GPU 1개로 제한되어 후보 모델 11종의 점수와 추론 시간을 함께 비교하였다.',
        },
        {
          type: 'table',
          table: {
            caption: '기반 모델 선정 실험',
            columns: ['모델', '점수', '추론 시간'],
            rows: [
              ['Midm 11.5B', '66.10', '16분 19초'],
              ['HyperCLOVAX 14B', '66.21', '57분 37초'],
            ],
            highlightedRows: [0],
            note: '후보 11종 중 Midm-2.0-Base-Instruct와 HyperCLOVAX-SEED-Think-14B의 결과를 발췌하였다.',
          },
        },
        {
          type: 'text',
          text: 'Midm의 점수는 HyperCLOVAX보다 0.11점 낮았으나 추론 시간은 41분 18초 짧았다. 반복 실험과 제출 환경을 고려하여 Midm을 선택하고 8비트 양자화를 적용하였다.',
        },
      ],
      sources: [
        { label: '모델 선정 실험 · 기술서 5쪽', href: '/projects/korean-culture-qa/model-report.pdf#page=5' },
      ],
    },
    {
      id: 'grpo-rewards',
      title: '서술형 답변의 내용과 길이에 대한 보상',
      blocks: [
        {
          type: 'text',
          text: '서술형은 300–500자 분량의 답변을 요구하며, ROUGE-1·BERTScore·BLEURT의 평균으로 평가한다. 답변의 내용과 길이를 동시에 반영하기 위해 문항당 6개 응답을 생성하고 GRPO로 학습하였다.',
        },
        {
          type: 'text',
          text: 'ROUGE-1, BERTScore, BLEURT의 정규화 구간을 각각 0.30–0.60, 0.65–0.85, 0.45–0.70으로 설정하였다. 구간 밖의 값을 경계값으로 제한한 뒤 각 점수를 0–1로 정규화하여 제곱하였다. 답변 길이가 허용 범위에 들면 보상에 1점을 추가하였다.',
        },
        {
          type: 'text',
          text: '서술형 학습 문항 중 5개는 프롬프트 예시로 사용하고 나머지 105개로 모델을 학습하였다. VERL에서 학습률 5e-6, KL 계수 0.001로 30에포크 동안 학습한 뒤 23문항으로 검증하였다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/descriptive-results.png',
            alt: '서술형 평균 점수는 기본 모델 57.82, 프롬프트 개선 58.84, GRPO 59.54, 두 방법의 병행 적용 61.73이다.',
            caption: 'GRPO와 프롬프트 개선을 함께 적용한 모델은 61.73점으로 기본 모델(57.82점)보다 3.91점 높았다. 최종 발표 8쪽 · 세로축 시작값 57.',
            width: 690,
            height: 389,
          },
        },
      ],
    },
    {
      id: 'short-answer-correction',
      title: '단답형 후보 선별과 순서 추론',
      blocks: [
        {
          type: 'text',
          text: '단답형에서는 5어절 이내의 답변이 정답과 완전히 일치해야 한다. 일반 문항은 빔 탐색으로 답변 후보 5개를 생성한 뒤 모두 일치하면 해당 답을 채택하였다. 후보가 서로 다르면 시퀀스 점수에 소프트맥스를 적용해 평균 이상인 후보만 남겼다. 두 개 이상 남은 경우에는 질문과 후보를 함께 입력하여 최종 답을 선택하였다.',
        },
        {
          type: 'text',
          text: '배열·나열형 문항에서는 보기의 순서가 정답을 결정한다. Zero-shot CoT로 항목 간 시간적·절차적·논리적 관계를 추론한 후 응답에서 보기 기호의 순서만 추출하였다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/short-answer-results.png',
            alt: '단답형 완전 일치율은 기본 모델 63.75%, 프롬프트·다중 후보·재추론 적용 시 70.46%, 후보 선별 추가 시 74.49%, 나열형 Zero-shot CoT 추가 시 75.16%이다.',
            caption: '단답형 완전 일치율(EM)은 63.75%에서 75.16%로 11.41%p 상승하였다. Self-Consistency 조건에는 프롬프트 개선 및 재추론을 포함하였다. 최종 발표 11쪽 · 세로축 시작값 63.',
            width: 690,
            height: 388,
          },
        },
      ],
    },
    {
      id: 'multiple-choice-elimination',
      title: '선다형 선택지 소거와 재추론',
      blocks: [
        {
          type: 'text',
          text: '선다형은 선택한 보기 번호의 정확도로 평가한다. 각 보기의 정오 판단 근거와 최종 선택을 포함하는 CoT 응답을 문항당 5개씩 생성하였다. 5개 응답이 모두 같은 보기를 선택하면 추론을 종료하였다.',
        },
        {
          type: 'text',
          text: '응답이 일치하지 않으면 한 번도 선택되지 않은 보기를 소거하고 남은 보기에 새 번호를 부여하였다. 남은 보기로 재추론한 결과가 여전히 일치하지 않으면 한 차례 더 추론하여 다수결로 답을 결정하였다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/multiple-choice-results.png',
            alt: '선다형 정확도는 기본 모델 78.50%, Zero-shot CoT 79.15%, Self-Consistency 82.08%, PoE 87.29%이다.',
            caption: '선택지 소거법(PoE)을 적용한 조건의 정확도는 87.29%로 기본 모델보다 8.79%p 높았다. 최종 발표 15쪽 · 세로축 시작값 78.',
            width: 690,
            height: 389,
          },
        },
      ],
    },
  ],
};
