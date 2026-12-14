import type { Project } from './portfolio';

// 사용자가 교정할 예시 초안입니다. 제목·발표 정보는 portfolio.ts의 이력서 정보를 유지합니다.
// 아래 설명과 방법은 원문으로 검증되지 않은 가상 내용이 포함되어 있습니다.
// 실제 내용으로 교정한 프로젝트만 draft: false로 변경하세요.
export const projectNotes: Record<string, Partial<Project>> = {
  'grpo-text-simplification': {
    shortTitle: '쉽게 읽히면서 의미를 보존하는 텍스트 단순화',
    draft: true,
    description: '가독성과 사실성을 함께 고려하는 다중 보상으로 텍스트 단순화 모델을 학습하는 연구.',
    tags: ['GRPO', 'Text Simplification', 'Multi-objective Learning'],
    sections: [
      { id: 'simplicity-and-meaning', title: '문장을 쉽게 만들수록 빠질 수 있는 정보', blocks: [{ type: 'text', text: '긴 문장을 짧게 바꾸고 어려운 표현을 대체하면 읽기는 쉬워집니다. 하지만 조건이나 인과관계를 함께 지우면 원문의 의미가 달라질 수 있습니다. 가독성만 높이는 학습에서 발생하는 정보 손실을 문제로 삼았습니다.' }] },
      { id: 'multiple-rewards', title: '가독성과 사실성을 함께 보상하기', blocks: [{ type: 'text', text: '한 입력에 대해 생성한 여러 단순화 결과를 가독성과 의미 보존의 관점에서 평가하고, 그 점수를 GRPO 학습에 활용하는 흐름으로 구성했습니다. 보상 비중에 따라 문장이 어떻게 달라지는지 비교하고, 숫자·주체·조건이 바뀌는 사례를 별도로 분석했습니다.' }] },
    ],
  },
  'scene-graph-vqa': {
    shortTitle: '질문에 필요한 관계만 남기는 Scene Graph VQA',
    draft: true,
    description: '이미지의 객체와 관계 중 질문과 관련된 부분을 선별해 시각 질의응답에 활용하는 연구.',
    tags: ['Scene Graph', 'Visual Question Answering'],
    sections: [
      { id: 'question-specific-relations', title: '같은 이미지에서도 질문마다 필요한 관계는 다르다', blocks: [{ type: 'text', text: '이미지에 많은 객체가 있어도 특정 질문에 답하는 데 필요한 것은 일부 객체와 그 관계일 수 있습니다. 장면 전체의 관계를 모두 전달하는 대신 질문에서 언급한 대상과 연결된 서브그래프를 구성하는 방식을 탐색했습니다.' }] },
      { id: 'selecting-subgraphs', title: '객체 인식과 관계 추론을 나눠 살펴보기', blocks: [{ type: 'text', text: '질문 관련 객체를 찾은 뒤 주변 관계를 확장하고, 선별한 그래프를 시각 정보와 함께 모델에 제공하는 실험 흐름입니다. 객체를 잘못 찾은 경우와 객체는 맞지만 관계를 해석하지 못한 경우를 구분해 오류를 분석하는 내용으로 구성했습니다.' }] },
    ],
  },
  'locca-frame': {
    shortTitle: 'LoCCA-Frame: 상담 전략을 구성하는 프롬프트 프레임워크',
    draft: true,
    description: '대화 맥락을 바탕으로 상담 응답의 전략을 구성하고 비교하는 프롬프트 기반 연구.',
    tags: ['Prompting', 'Dialogue Evaluation'],
    sections: [
      { id: 'response-strategies', title: '대화 맥락에 따라 응답 전략을 바꾸기', blocks: [{ type: 'text', text: '같은 공감 표현을 반복하는 응답을 넘어, 대화의 맥락에 맞는 질문과 응답 전략을 선택하는 구조를 가정했습니다. 맥락 분석과 응답 생성을 나누고 중간 전략을 프롬프트에 반영하는 방식으로 설명 초안을 구성했습니다.' }] },
      { id: 'comparing-prompts', title: '전략별 응답을 같은 대화에서 비교하기', blocks: [{ type: 'text', text: '동일한 대화에 여러 전략 프롬프트를 적용해 응답의 관련성, 일관성, 반복성을 비교하는 실험 흐름입니다. 이 설명은 논문의 실제 방법과 평가 내용을 확인하기 전의 예시이며, 임상적 효과를 나타내는 결과는 포함하지 않았습니다.' }] },
    ],
  },
  'music-transcription': {
    shortTitle: '악보와 피아노 연주를 디지털 악보로',
    draft: true,
    description: '악보 이미지의 MusicXML 변환과 모바일에서 실행되는 피아노 전사 모델을 개발했습니다.',
    tags: ['Optical Music Recognition', 'On-device ML', 'Backend'],
    sections: [
      { id: 'two-inputs-one-score', title: '악보 사진과 연주 소리를 하나의 악보 형식으로', blocks: [{ type: 'text', text: '악보 이미지에서는 음표와 음악 기호를 인식해 MusicXML로 변환하고, 피아노 연주에서는 음의 시작과 길이를 추정하는 흐름입니다. 입력 방식은 다르지만 사용자가 편집할 수 있는 디지털 악보로 연결하는 경험을 목표로 구성했습니다.' }] },
      { id: 'running-on-mobile', title: '모바일 환경에서의 추론과 서비스 연결', blocks: [{ type: 'text', text: '모바일 앱에 모델을 탑재하기 위해 모델 크기와 추론 시간을 함께 고려했습니다. 백엔드는 변환 작업과 결과를 연결하는 역할을 맡고, 반복적으로 모델과 서비스를 갱신할 수 있도록 배포 과정을 구성하는 설명 초안입니다.' }] },
    ],
  },
  'vision-object-warning': {
    shortTitle: '카메라로 접근 물체를 감지하는 경고 시스템',
    draft: true,
    description: '영상에서 주변 물체를 탐지하고 접근 상황을 판단해 사용자에게 알리는 시스템.',
    tags: ['Computer Vision', 'Object Detection', 'Real-time Inference'],
    sections: [
      { id: 'from-detection-to-warning', title: '물체를 찾은 다음, 언제 알려줄 것인가', blocks: [{ type: 'text', text: '카메라에 잡힌 모든 물체를 알리면 경고가 지나치게 많아질 수 있습니다. 물체 탐지 결과의 시간적 변화를 활용해 접근 상황을 구분하고, 알림 조건을 정하는 흐름을 가정했습니다.' }] },
      { id: 'latency-and-stability', title: '반응 속도와 알림의 안정성', blocks: [{ type: 'text', text: '프레임별 탐지 결과를 그대로 사용했을 때 발생하는 알림의 흔들림을 줄이고, 영상 입력부터 경고 출력까지의 지연을 확인하는 형태로 구성했습니다. 다양한 조도와 배경에서 동작을 비교하는 시연 내용을 추가할 수 있는 초안입니다.' }] },
    ],
  },
};
