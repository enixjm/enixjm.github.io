import type { Project } from './portfolio';

// 사용자가 교정할 예시 초안입니다. 제목·발표 정보는 portfolio.ts의 이력서 정보를 유지합니다.
// 아래 설명과 방법은 원문으로 검증되지 않은 가상 내용이 포함되어 있습니다.
// 실제 내용으로 교정한 프로젝트만 draft: false로 변경하세요.
export const projectNotes: Record<string, Partial<Project>> = {
  'scene-graph-vqa': {
    shortTitle: '질문에 맞춘 Scene Graph 기반 VQA',
    draft: true,
    description: '이미지에서 질문과 관련된 객체와 관계를 골라 서브그래프 구성. 객체 선택 오류와 관계 추론 오류를 구분해 분석.',
    tags: ['Scene Graph', 'Visual Question Answering'],
    sections: [
      { id: 'question-specific-relations', title: '질문별 서브그래프 구성', blocks: [{ type: 'text', text: '동일한 이미지에서도 질의에 따라 답변에 필요한 객체와 관계가 달라진다. 질의에서 언급한 객체를 시작점으로 인접 관계를 탐색하여 질의별 서브그래프를 구성한다.' }] },
      { id: 'selecting-subgraphs', title: '객체 선택과 관계 추론의 오류 분석', blocks: [{ type: 'text', text: '선별한 서브그래프를 원본 이미지와 함께 모델에 입력한다. 오류 유형은 질의와 무관한 객체를 선택한 경우와 대상 객체를 올바르게 선택하였으나 관계를 잘못 추론한 경우로 구분한다.' }] },
    ],
  },
  'music-transcription': {
    shortTitle: '악보 이미지 변환과 온디바이스 피아노 전사',
    draft: true,
    description: '악보 이미지에서 음표와 기호를 인식해 MusicXML로 변환. 모바일에서 피아노 연주를 음표 단위로 전사.',
    tags: ['Optical Music Recognition', 'On-device ML', 'Backend'],
    sections: [
      { id: 'two-inputs-one-score', title: '악보 이미지 인식과 피아노 음 추정', blocks: [{ type: 'text', text: '악보 이미지에서 음표와 기호를 인식하여 MusicXML 형식으로 변환한다. 피아노 연주 음원에서는 각 음의 시작 시점과 지속 시간을 추정하여 편집 가능한 악보를 생성한다.' }] },
      { id: 'running-on-mobile', title: '모바일 추론과 백엔드 연동', blocks: [{ type: 'text', text: '모바일 환경의 연산 제약을 고려하여 모델 크기와 추론 시간을 줄이는 것을 목표로 한다. 백엔드에서는 악보 변환 요청과 처리 결과를 관리하고 모델 및 서비스의 배포를 담당한다.' }] },
    ],
  },
  'vision-object-warning': {
    shortTitle: '실시간 접근 물체 감지·경고 시스템',
    draft: true,
    description: '카메라 영상에서 접근하는 물체를 실시간으로 감지해 경고. 조도와 배경에 따른 경고 지연과 반복 여부 점검.',
    tags: ['Computer Vision', 'Object Detection', 'Real-time Inference'],
    sections: [
      { id: 'from-detection-to-warning', title: '접근 여부에 따른 경고 조건', blocks: [{ type: 'text', text: '불필요한 경고를 줄이기 위해 연속 프레임에서 물체의 탐지 결과가 변하는 양상을 분석한다. 이를 바탕으로 물체의 접근 여부를 판별하고 경고 조건을 설정한다.' }] },
      { id: 'latency-and-stability', title: '경고 안정성과 처리 지연', blocks: [{ type: 'text', text: '프레임 간 탐지 결과의 변동으로 발생하는 경고의 반복 및 중단을 분석한다. 영상 입력부터 경고 출력까지의 지연 시간을 측정하고 조도와 배경에 따른 동작 차이를 비교한다.' }] },
    ],
  },
};
