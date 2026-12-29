import type { Project } from './portfolio';

export const visionObjectWarningProject: Project = {
  slug: 'vision-object-warning',
  title: '실시간 접근 물체 감지·경고 시스템',
  context: '2020 · 제3회 KB국민은행 소프트웨어 경진대회 · 특별상 · 팀장',
  description: 'YOLOv3 기반 접근 물체 감지 및 경고. 실시간 카메라 연동 시 지연 시간 400ms 미만.',
  abstract: '카메라에 포착된 물체가 가까워지면 사용자에게 경고하는 시스템을 개발하였다. 실시간 객체 검출에는 Darknet 기반의 YOLOv3를 사용하였다.',
  tags: ['Object Detection', 'YOLOv3', 'Darknet'],
  repository: '',
  sections: [
    {
      id: 'performance',
      title: '객체 검출 성능과 처리 지연',
      blocks: [
        {
          type: 'definitions',
          items: [
            { term: 'mAP@[0.5:0.95]', detail: '31' },
            { term: '지연 시간', detail: '400ms 미만 (실시간 카메라 연동 시)' },
          ],
        },
      ],
    },
  ],
};
