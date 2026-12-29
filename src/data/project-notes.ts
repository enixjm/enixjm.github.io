import type { Project } from './portfolio';

// 제목과 발표 정보는 portfolio.ts, 수상 및 개발 이력은 resume.ts 기준입니다.
// 설명용 예시와 세부 구현을 확인한 프로젝트만 draft: false로 변경하세요.
export const projectNotes: Record<string, Partial<Project>> = {
  'scene-graph-vqa': {
    shortTitle: '질문별 서브그래프를 이용한 시각 질의응답',
    draft: true,
    description: '이미지의 장면 그래프에서 질문에 필요한 객체와 관계를 선별하는 시각 질의응답 연구.',
    abstract: '한 장면에 같은 종류의 객체가 여러 개 있으면 객체명만으로 질문의 대상을 특정하기 어렵다. 시각 질의응답(VQA)에서 질문에 따라 필요한 객체와 그 사이의 관계를 선별하여 서브그래프를 구성하는 방법을 연구하였다.',
    tags: ['Scene Graph', 'Visual Question Answering'],
    sections: [
      {
        id: 'question-specific-relations',
        title: '공간 관계에 따른 대상 식별',
        blocks: [
          {
            type: 'text',
            text: '장면 그래프는 이미지 속 객체를 노드로, 객체 간 관계를 간선으로 표현한다. 예를 들어 한 장면에 책상 위의 흰색 컵과 선반 위의 파란색 컵이 함께 있다고 가정한다. 두 질문 모두 컵의 색을 묻지만, 답을 결정하는 간선은 서로 다르다.',
          },
          {
            type: 'table',
            table: {
              caption: '동일한 장면에서 질문에 따라 달라지는 근거',
              columns: ['질문', '선택한 관계', '답변'],
              rows: [
                ['책상 위 컵은 무슨 색인가?', '컵 A → 책상 위', '흰색'],
                ['선반 위 컵은 무슨 색인가?', '컵 B → 선반 위', '파란색'],
              ],
              note: '서브그래프 구성을 설명하기 위한 가상 사례이다.',
            },
          },
        ],
      },
      {
        id: 'selecting-subgraphs',
        title: '근거 선택과 속성 판별의 오류 구분',
        blocks: [
          {
            type: 'text',
            text: '모델이 첫 번째 질문에 ‘파란색’이라고 답했다면 두 가지 원인을 생각할 수 있다. 선반 위의 컵을 선택했거나, 책상 위의 컵을 선택하고도 색을 잘못 판별한 경우이다. 최종 답변만으로는 두 오류를 구분할 수 없다.',
          },
          {
            type: 'text',
            text: '선택한 서브그래프에 책상과 컵 A를 잇는 간선이 포함되었는지 확인하면, 질문의 대상을 좁히는 단계와 해당 객체의 속성을 읽는 단계를 나누어 분석할 수 있다.',
          },
        ],
      },
    ],
  },
  'music-transcription': {
    shortTitle: '악보 인식과 온디바이스 피아노 전사',
    draft: true,
    description: '악보 이미지를 MusicXML로 변환하는 모델과 모바일 기기에서 피아노 연주를 전사하는 모델 개발.',
    abstract: '인쇄 악보의 기보 정보를 복원하는 모델과 피아노 연주에서 개별 음을 추정하는 모델을 개발하였다. 모바일 앱에서 연주를 전사할 수 있도록 모델을 경량화하고 추론 과정을 최적화하였다.',
    tags: ['Optical Music Recognition', 'On-device ML', 'Serverless'],
    sections: [
      {
        id: 'two-inputs-one-score',
        title: '악보의 기보 정보와 연주 시점의 차이',
        blocks: [
          {
            type: 'text',
            text: '4분의 4박자에서 4분음표는 한 박을 나타내지만, 실제 연주에서 한 박이 차지하는 시간은 빠르기에 따라 달라진다. 따라서 악보 이미지와 연주 음원에서 음의 길이를 다루는 방식도 달라진다.',
          },
          {
            type: 'definitions',
            items: [
              { term: '악보 인식', detail: '오선 위의 위치와 음표의 형태, 주변 기호를 바탕으로 음높이와 음가를 판별한다. 마디 안에서의 순서와 기호 간 관계를 MusicXML로 표현한다.' },
              { term: '피아노 전사', detail: '연주 음원에서 각 음의 높이와 시작·종료 시점을 추정한다. 화음에서는 여러 음의 시작 시점이 겹치더라도 음마다 지속 시간이 다를 수 있다.' },
            ],
          },
        ],
      },
      {
        id: 'running-on-mobile',
        title: '모바일 추론과 서비스 배포',
        blocks: [
          {
            type: 'text',
            text: '피아노 전사 모델은 사용자 기기에서 직접 실행되므로 모델 크기와 추론 시간이 앱의 동작에 영향을 미친다. 모델 경량화의 효과를 평가하려면 같은 기기에서 동일한 연주를 처리할 때의 소요 시간과 음 단위 인식 성능을 함께 비교해야 한다.',
          },
          {
            type: 'text',
            text: '앱과 연동하는 서버리스 백엔드를 구축하고 서비스 배포를 자동화하였다. 연구 결과를 KIISS에 논문으로 게재하였으며, SW 마에스트로 과정에서 Trainee Award를 수상하였다.',
          },
        ],
      },
    ],
  },
  'vision-object-warning': {
    shortTitle: '실시간 접근 물체 감지·경고 시스템',
    draft: true,
    description: '카메라 영상에서 물체의 접근을 감지하고 실시간으로 경고하는 시스템 개발.',
    abstract: '카메라 영상에서 관찰자에게 접근하는 물체를 감지하고 실시간으로 경고하는 시스템을 개발하였다. 접근을 감지하는 시점과 경고를 유지하는 조건에 따라 사용자가 받는 알림의 시점과 빈도가 달라진다.',
    tags: ['Computer Vision', 'Object Detection', 'Real-time Inference'],
    sections: [
      {
        id: 'from-detection-to-warning',
        title: '연속 프레임을 이용한 접근 판별',
        blocks: [
          {
            type: 'text',
            text: '한 프레임에서 물체가 크게 보인다는 사실만으로는 접근 여부를 알 수 없다. 예를 들어 카메라 앞에 정지한 물체와 카메라 쪽으로 이동하는 물체가 특정 시점에는 화면에서 같은 면적을 차지할 수 있다.',
          },
          {
            type: 'text',
            text: '연속 프레임에서 동일한 물체의 위치와 크기 변화를 관찰하면 두 상황을 구분할 단서를 얻을 수 있다. 다만 접근을 확인하는 데 사용하는 프레임이 많아질수록 최초 경고 시점이 늦어질 수 있다.',
          },
        ],
      },
      {
        id: 'latency-and-stability',
        title: '경고 지연과 반복의 평가 기준',
        blocks: [
          {
            type: 'text',
            text: '프레임 단위의 탐지 정확도가 같더라도 접근 초기의 누락은 경고를 늦추고, 접근 도중의 누락은 이미 발생한 경고를 끊을 수 있다. 따라서 하나의 물체가 접근하는 구간을 단위로 두 현상을 구분할 필요가 있다.',
          },
          {
            type: 'definitions',
            items: [
              { term: '경고 지연', detail: '영상에 표시한 접근 시작 시점부터 최초 경고까지의 시간이다. 접근이 끝날 때까지 경고가 없으면 미탐지로 분류한다.' },
              { term: '경고 반복', detail: '같은 물체가 계속 접근하는 동안 경고가 중단되었다가 다시 발생한 횟수이다. 조도와 배경이 달라질 때 경고가 얼마나 안정적으로 유지되는지 비교하는 데 사용한다.' },
            ],
          },
        ],
      },
    ],
  },
};
