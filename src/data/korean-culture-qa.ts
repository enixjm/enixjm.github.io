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
  description: 'Midm에 GRPO와 문항 유형별 답변 교정 적용. 한국문화 질의응답 가 유형에서 75.51점으로 1위.',
  takeaway: '가 유형 49개 팀 중 서술형 1위, 단답형 공동 1위, 선다형 3위.',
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
      title: '공식 리더보드 및 수상 결과',
      blocks: [
        {
          type: 'text',
          text: '한국문화 질의응답 가 유형에서 KUNLP는 종합 75.51점으로 49개 팀 중 1위를 기록하였다. 2위 ISNLP와의 점수 차이는 약 0.69점이었다.',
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
            note: '국립국어원 공식 리더보드의 팀별 대표 점수를 소수 둘째 자리까지 표시하였다. 최종 평가 2025.08.01 · 확인 2026.12.14.',
          },
        },
        {
          type: 'text',
          text: '정량 평가와 후속 정성·발표 평가를 거쳐 KUNLP가 대상(문화체육관광부 장관상)과 KT 특별상을 수상하였다. 최종 수상 결과는 2025년 10월 15일 발표되었다.',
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
      title: '과제 구성 및 기반 모델 선정',
      blocks: [
        {
          type: 'text',
          text: '한국문화 질의응답 과제는 전통문화, 역사, 사회, 과학기술 등 10개 영역으로 구성되었다. 주최 측이 제공한 데이터는 학습 491문항, 검증 98문항, 시험 394문항이다.',
        },
        {
          type: 'text',
          text: '선다형은 정답 번호의 정확도(Accuracy), 단답형은 5어절 이하 응답의 완전 일치율(EM)로 평가하였다. 서술형은 300–500자 응답에 대한 ROUGE-1, BERTScore, BLEURT의 평균을 사용하였다. 출력 형식과 평가 지표의 차이를 고려하여 문항 유형별로 학습 및 추론 방법을 달리하였다.',
        },
        {
          type: 'text',
          text: '대회 규정상 외부 데이터와 API 기반 모델의 사용, 제공 데이터의 변형 및 증강이 금지되었다. 추론 환경은 RTX 4090 24GB GPU 1개로 제한되었다.',
        },
        {
          type: 'text',
          text: '후보 모델 11종을 비교한 결과, Midm-2.0-Base-Instruct(11.5B)와 HyperCLOVAX-SEED-Think-14B의 점수는 각각 66.10점과 66.21점으로 유사하였다. 추론 시간은 각각 16분 19초와 57분 37초로 차이가 커 Midm을 기반 모델로 선정하고 8비트 양자화를 적용하였다.',
        },
      ],
      sources: [
        { label: '공식 과제 설명·데이터·참가 규정', href: competition.overview },
        { label: '모델 선정 실험 · 기술서 5쪽', href: '/projects/korean-culture-qa/model-report.pdf#page=5' },
      ],
    },
    {
      id: 'grpo-rewards',
      title: '서술형 응답의 품질 및 길이를 고려한 GRPO 학습',
      blocks: [
        {
          type: 'text',
          text: '서술형 문항 중 프롬프트에 포함한 예시 5건을 제외하고 학습에 105건, 검증에 23건을 사용하였다. VERL의 GRPO 구현을 이용하여 문항당 응답 6개를 생성하였다. 학습률은 5e-6, KL 계수는 0.001로 설정하고 30에포크 동안 학습하였다.',
        },
        {
          type: 'text',
          text: 'ROUGE, BERTScore, BLEURT의 정규화 구간은 각각 0.30–0.60, 0.65–0.85, 0.45–0.70으로 설정하였다. 각 지표를 0–1 범위로 정규화하고 구간을 벗어난 값은 양 끝값으로 제한한 뒤 제곱하여 보상에 반영하였다. 응답 길이가 300–500자이면 1점을 추가하였다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/descriptive-results.png',
            alt: '서술형 평균 점수는 기본 모델 57.82, 프롬프트 개선 58.84, GRPO 59.54, 두 방법의 병행 적용 61.73이다.',
            caption: '서술형 검증 23문항에서 GRPO와 프롬프트 개선을 병행한 결과 평균 점수가 57.82에서 61.73으로 상승하였다. 최종 발표 8쪽 · 세로축 시작값 57.',
            width: 690,
            height: 389,
          },
        },
      ],
    },
    {
      id: 'short-answer-correction',
      title: '단답형 응답의 후보 선별 및 재추론',
      blocks: [
        {
          type: 'text',
          text: '기본형 문항에서는 빔 탐색으로 후보 5개를 생성하고 모든 후보가 일치하면 해당 응답을 채택하였다. 후보가 서로 다른 경우에는 동일한 오답의 반복에 따른 영향을 줄이기 위해 시퀀스 점수에 소프트맥스를 적용하고 평균 이상인 후보만 선별하였다. 복수의 후보가 남으면 질문과 후보를 모델에 다시 입력하여 최종 응답을 결정하였다.',
        },
        {
          type: 'text',
          text: '배열·나열형 문항에서는 Zero-shot CoT를 적용하여 항목 간 시간적·절차적·논리적 관계를 추론하고, 최종 응답에서 보기 기호의 순서만 추출하였다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/short-answer-results.png',
            alt: '단답형 완전 일치율은 기본 모델 63.75%, 프롬프트·다중 후보·재추론 적용 시 70.46%, 후보 선별 추가 시 74.49%, 나열형 Zero-shot CoT 추가 시 75.16%이다.',
            caption: '단답형 EM은 63.75%에서 75.16%로 11.41%p 상승하였다. Self-Consistency 조건은 프롬프트 개선과 재추론을 포함하며, CoT는 배열·나열형에 적용하였다. 최종 발표 11쪽 · 세로축 시작값 63.',
            width: 690,
            height: 388,
          },
        },
      ],
    },
    {
      id: 'multiple-choice-elimination',
      title: '선다형 문항의 선택지 소거 및 재추론',
      blocks: [
        {
          type: 'text',
          text: '문항당 CoT 응답을 5개씩 생성하였다. 각 응답에는 선택지별 정오 판단의 근거와 최종 선택을 포함하였다. 선택이 모두 일치하면 추론을 종료하고, 불일치하면 한 번도 선택되지 않은 보기를 제거하는 선택지 소거법(Process of Elimination, PoE)을 적용하였다.',
        },
        {
          type: 'text',
          text: '남은 선택지에 연속된 번호를 부여한 뒤 재추론을 수행하였다. 두 번째 단계에서도 선택이 일치하지 않으면 마지막으로 한 차례 더 추론한 후 다수결로 정답을 결정하였다. 문항당 추론 단계는 최대 3회로 제한하였다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/korean-culture-qa/multiple-choice-results.png',
            alt: '선다형 정확도는 기본 모델 78.50%, Zero-shot CoT 79.15%, Self-Consistency 82.08%, PoE 87.29%이다.',
            caption: '선다형 정확도는 78.50%에서 87.29%로 8.79%p 상승하였다. 최종 발표 15쪽의 비교 실험 기준 · 세로축 시작값 78.',
            width: 690,
            height: 389,
          },
        },
      ],
    },
    {
      id: 'results-by-question-type',
      title: '시험 데이터의 문항 유형별 평가 결과',
      blocks: [
        {
          type: 'text',
          text: '문항 유형별 순위는 앞선 구성 요소별 비교 실험과 별개로 최종 시험 데이터 394문항에서 산출하였다. 단답형 EM은 다마고치 팀과 공동 1위였으며, 서술형은 세 지표 평균 60.54점으로 1위를 기록하였다.',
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
            note: '공식 리더보드에 등록된 49개 팀의 대표 제출 원점수로 순위를 산출하였으며, 동점은 공동 순위로 처리하였다. 점수는 소수 둘째 자리까지 표시하였다. 2026.12.14 확인.',
          },
        },
        {
          type: 'text',
          text: '선다형 정확도는 87.56%로 cocacola(89.12%)와 bugcore(88.08%)에 이어 3위였다. 서술형 세부 지표 중 ROUGE-1과 BERTScore는 각각 1위였으며, BLEURT는 57.25점으로 다마고치(57.29점)에 이어 2위였다.',
        },
      ],
      sources: [{ label: '49개 팀의 세부 점수 확인', href: competition.leaderboard }],
    },
  ],
};
