import type { Project } from './portfolio';

// 사용자가 교정할 예시 초안입니다. 제목·발표 정보는 portfolio.ts의 이력서 정보를 유지합니다.
// 아래 설명과 방법은 원문으로 검증되지 않은 가상 내용이 포함되어 있습니다.
// 실제 내용으로 교정한 프로젝트만 draft: false로 변경하세요.
export const projectNotes: Record<string, Partial<Project>> = {
  'grpo-text-simplification': {
    shortTitle: 'GRPO를 활용한 텍스트 단순화',
    draft: true,
    description: '문장을 쉽게 고치면서 원문의 사실관계를 유지하도록, 가독성과 사실성을 함께 보상하는 학습 방법을 다룹니다.',
    tags: ['GRPO', 'Text Simplification', 'Multi-objective Learning'],
    sections: [
      { id: 'simplicity-and-meaning', title: '문장 단순화 과정의 정보 손실', blocks: [{ type: 'text', text: '긴 문장을 나누고 어려운 표현을 바꾸는 과정에서 조건이나 인과관계까지 빠질 수 있습니다. 읽기 쉬운 문장을 만들면서도 원문의 숫자, 주체, 조건을 유지하는 것이 목표입니다.' }] },
      { id: 'multiple-rewards', title: '가독성과 사실성을 반영한 보상', blocks: [{ type: 'text', text: '같은 원문에서 생성한 여러 결과를 가독성과 사실성으로 평가하고, 점수를 GRPO 보상으로 사용합니다. 두 보상의 비중을 바꿔 결과를 비교하고, 숫자·주체·조건이 달라지는 오류를 따로 살펴봅니다.' }] },
    ],
  },
  'scene-graph-vqa': {
    shortTitle: '질문에 맞춘 Scene Graph 기반 VQA',
    draft: true,
    description: '이미지 속 객체와 관계에서 질문에 필요한 부분을 골라, 시각 질의응답 모델에 제공하는 방법을 다룹니다.',
    tags: ['Scene Graph', 'Visual Question Answering'],
    sections: [
      { id: 'question-specific-relations', title: '질문별 서브그래프 구성', blocks: [{ type: 'text', text: '같은 이미지라도 질문에 따라 필요한 객체와 관계가 달라집니다. 질문에 등장하는 대상을 먼저 찾고, 그 주변 관계를 확장해 답변에 사용할 서브그래프를 구성합니다.' }] },
      { id: 'selecting-subgraphs', title: '객체 선택과 관계 추론의 오류 분석', blocks: [{ type: 'text', text: '선별한 그래프를 이미지와 함께 모델에 전달해 답변을 생성합니다. 잘못된 객체를 선택한 경우와 객체는 맞게 찾았지만 관계를 잘못 해석한 경우를 나눠 오류를 분석합니다.' }] },
    ],
  },
  'locca-frame': {
    shortTitle: 'LoCCA-Frame: 상담 응답을 위한 전략 프롬프트',
    draft: true,
    description: '상담 대화의 맥락에 맞는 응답 전략을 프롬프트에 반영하고, 전략별 응답 품질을 비교합니다.',
    tags: ['Prompting', 'Dialogue Evaluation'],
    sections: [
      { id: 'response-strategies', title: '맥락 분석과 응답 생성 분리', blocks: [{ type: 'text', text: '같은 공감 표현이 반복되는 문제를 줄이기 위해 대화 맥락 분석과 응답 생성을 나눕니다. 먼저 응답 전략을 선택하고, 이를 생성 프롬프트에 반영해 질문과 답변이 대화 흐름에 맞게 이어지도록 합니다.' }] },
      { id: 'comparing-prompts', title: '동일한 대화에서 전략별 응답 비교', blocks: [{ type: 'text', text: '같은 대화에 여러 전략 프롬프트를 적용하고 응답의 관련성, 일관성, 반복성을 비교합니다. 이 초안에서 다루는 범위는 응답 품질이며, 임상적 효과를 검증한 결과는 아닙니다.' }] },
    ],
  },
  'music-transcription': {
    shortTitle: '악보 이미지 변환과 온디바이스 피아노 전사',
    draft: true,
    description: '악보 이미지의 MusicXML 변환과 모바일에서 실행되는 피아노 전사 모델을 개발했습니다.',
    tags: ['Optical Music Recognition', 'On-device ML', 'Backend'],
    sections: [
      { id: 'two-inputs-one-score', title: '악보 이미지 인식과 피아노 음 추정', blocks: [{ type: 'text', text: '악보 이미지의 음표와 기호를 인식해 MusicXML로 변환합니다. 피아노 연주에서는 음의 시작과 길이를 추정합니다. 사진이나 연주를 사용자가 편집할 수 있는 악보로 바꾸는 것이 목표입니다.' }] },
      { id: 'running-on-mobile', title: '모바일 추론과 백엔드 연동', blocks: [{ type: 'text', text: '모바일 앱에서 실행할 수 있도록 모델 크기와 추론 시간을 줄이는 작업을 다룹니다. 백엔드는 변환 요청과 결과를 관리하고, 모델과 서비스를 갱신할 수 있도록 배포 과정을 구성합니다.' }] },
    ],
  },
  'vision-object-warning': {
    shortTitle: '실시간 접근 물체 감지·경고 시스템',
    draft: true,
    description: '카메라 영상에서 물체를 탐지하고, 접근 여부에 따라 사용자에게 경고하는 시스템입니다.',
    tags: ['Computer Vision', 'Object Detection', 'Real-time Inference'],
    sections: [
      { id: 'from-detection-to-warning', title: '접근 여부에 따른 경고 조건', blocks: [{ type: 'text', text: '탐지한 물체를 모두 알리면 불필요한 경고가 많아집니다. 시간에 따른 탐지 결과의 변화를 이용해 접근 여부를 구분하고, 경고가 필요한 조건을 정합니다.' }] },
      { id: 'latency-and-stability', title: '경고 안정성과 처리 지연', blocks: [{ type: 'text', text: '프레임마다 탐지 결과가 달라져 경고가 반복되거나 끊기는 문제를 줄이는 데 초점을 둡니다. 영상 입력부터 경고 출력까지 걸리는 시간과 조도·배경에 따른 동작 차이를 확인합니다.' }] },
    ],
  },
};
