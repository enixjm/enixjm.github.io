import type { Project } from './portfolio';

// 제목과 발표 정보는 portfolio.ts, 수상 및 개발 이력은 resume.ts 기준입니다.
// 설명용 예시와 세부 구현을 확인한 프로젝트만 draft: false로 변경하세요.
export const projectNotes: Record<string, Partial<Project>> = {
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
