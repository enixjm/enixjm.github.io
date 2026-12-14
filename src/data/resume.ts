// 제공된 이력서 기준입니다. 예정 일정과 수상 내역은 원문의 표기를 유지했습니다.
export const resume = {
  introduction: 'LLM post-training과 Agentic RAG를 연구하는 NLP 석사 연구원입니다.',
  education: [
    {
      school: '건국대학교',
      degree: '인공지능학과 석사과정 · NLP Lab',
      period: '2025.02–2027.02 (졸업 예정)',
      grade: '4.25 / 4.5',
    },
    {
      school: '동서울대학교',
      degree: '컴퓨터소프트웨어학과 학사',
      period: '2021.02–2025.02',
      grade: '3.68 / 4.5',
    },
  ],
  experience: [
    {
      organization: '건국대학교 Natural Language Processing Lab',
      role: 'Graduate Researcher · LLM Agent / RAG / Post-training',
      period: '2025.02–2027.02 (예정)',
      points: [
        '학생의 감정 상태에 따른 LLM 튜터의 교수 행동 분석 — EACL 2027 Main Conference, 공동 1저자',
        '긴 시각 문서 QA를 위한 계층적 이종 문서 그래프 및 에이전트 기반 근거 탐색 — HCLT 2026 최우수논문, 1저자',
        'GRPO 다중 보상 강화학습을 통한 텍스트 단순화의 가독성·사실성 상충관계 완화 — HCLT & KCL 2025, 1저자',
        '질문 기반 Scene Subgraph 구성을 통한 VQA 성능 향상 — KCC 2025 우수논문',
      ],
    },
    {
      organization: 'Software Maestro (SW 마에스트로)',
      role: 'Trainee · ML / Backend',
      period: '2021.06–2021.12',
      points: [
        '악보 이미지의 MusicXML 변환 모델과 온디바이스 피아노 transcription 모델 개발',
        '모바일 앱 탑재를 위한 모델 경량화 및 추론 최적화',
        'Serverless 기반 백엔드와 자동 배포 파이프라인 구축',
        '연구 결과 KIISS 논문 게재 · Trainee Award 수상',
      ],
    },
  ],
  awards: [
    { date: '2026', title: '최우수논문상', context: '한글 및 한국어 정보처리 학술대회 (HCLT)' },
    { date: '2026', title: 'KU명예대상', context: '학교법인 건국대학교 · 팀 KUNLP' },
    { date: '2025.10', title: '대상 · 문화체육관광부 장관상', context: '국립국어원 AI 말평 경진대회 · 팀 KUNLP' },
    { date: '2025.10', title: 'KT 특별상', context: '국립국어원 AI 말평 경진대회 · 팀 KUNLP' },
    { date: '2025.07', title: '우수논문상', context: '한국컴퓨터종합학술대회 (KCC)' },
    { date: '2020.12', title: '특별상', context: '제3회 KB국민은행 소프트웨어 경진대회' },
    { date: '2019.08', title: '금상', context: '제30회 전국 ICT창의성대회 · 웹프로그래밍 부문' },
    { date: '2019.08', title: '장려상', context: '제30회 전국 ICT창의성대회 · 컴퓨터공학 전문가 부문' },
    { date: '2019.06', title: '장려상', context: '제25회 서울시 IT창의성대회 · 프로그래밍 전문가(알고리즘) 부문' },
  ],
  skills: [
    { category: '언어', items: ['Python', 'C/C++', 'SQL', 'Bash'] },
    { category: '프레임워크', items: ['PyTorch', 'Hugging Face Transformers', 'verl', 'TRL', 'PEFT'] },
    { category: 'LLM 학습', items: ['SFT', 'DPO', 'GRPO', 'RLVR', 'LoRA/QLoRA'] },
    { category: '추론·최적화', items: ['vLLM', 'Quantization'] },
    { category: '인프라·도구', items: ['Linux', 'Docker', 'AWS', 'Git'] },
  ],
  certifications: [
    { name: '데이터분석준전문가 (ADsP)', issuer: '한국데이터산업진흥원' },
    { name: '코딩전문가자격시험 1급 (COS Pro)', issuer: 'YBM' },
    { name: '정보처리기능사', issuer: '한국산업인력공단' },
  ],
};
