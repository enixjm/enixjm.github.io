import type { Project } from './portfolio';

// KIISS 2021 추계 발표자료 6·8·13·14쪽의 그림과 12쪽의 인식 건수.
// 제품 정보는 제공된 App Store 1.0.8 화면, 온디바이스 전사 및 배포 이력은 이력서 기준.
export const musicTranscriptionProject: Project = {
  slug: 'music-transcription',
  shortTitle: 'Cantabile 피아노 연습 앱',
  title: '피아노 콘텐츠 자동 생성을 위한 이미지 악보의 MusicXML 변환에 관한 연구',
  context: '2021.06–2021.12 · SW 마에스트로 · Trainee Award',
  description: '악보 이미지의 MusicXML 변환과 온디바이스 피아노 전사. 난이도별 악보와 연주 피드백을 제공하는 iOS 앱 출시.',
  abstract: 'Cantabile은 같은 곡을 초급·중급·고급 악보로 연습하고 자신의 연주를 악보와 비교할 수 있는 피아노 학습 앱이다. 인쇄 악보에서 음표와 기호를 인식하여 MusicXML로 변환하고, 사용자가 연주한 음은 모바일 기기에서 직접 추정하였다.',
  tags: ['Optical Music Recognition', 'YOLOv5', 'MusicXML', 'On-device ML', 'Flutter'],
  repository: '',
  resources: [
    { label: 'App Store 등록 화면 · 버전 1.0.8', href: '/projects/music-transcription/app-store-1.0.8.png' },
  ],
  cover: {
    src: '/projects/music-transcription/piano-feedback.png',
    alt: 'Cantabile의 피드백 모드에서 가로로 이어지는 피아노 악보 위에 현재 연주 위치가 붉은 세로선으로 표시된 화면',
    caption: 'Cantabile의 연주 피드백 화면. 붉은 선은 악보에서 현재 연주할 위치를 나타낸다.',
    width: 2016,
    height: 549,
  },
  sections: [
    {
      id: 'two-inputs-one-score',
      title: '촬영한 악보의 기울기 보정과 마디 검출',
      blocks: [
        {
          type: 'text',
          text: '음표의 높이는 오선에서 음표 머리가 놓인 줄과 칸에 따라 달라진다. 악보를 비스듬히 촬영하면 같은 높이의 음도 이미지에서 세로 좌표가 달라진다. 이를 보정하기 위해 페이지 전체와 개별 마디의 기울기를 두 단계로 나누어 추정하였다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/music-transcription/measure-stages.png',
            alt: '기울어진 악보 사진과 수평을 맞춘 사진, 양손의 보표에서 마디별 경계를 검출한 결과',
            caption: '촬영한 악보의 수평 보정과 마디 검출 결과. 오른쪽의 사각형은 각 보표에서 검출한 마디이다.',
            width: 2010,
            height: 459,
          },
        },
        {
          type: 'text',
          text: '먼저 페이지의 기울기를 보정하고 YOLOv5로 마디를 검출한 뒤 오른손과 왼손 보표별로 정렬하였다. 각 마디에 Canny 에지 검출과 허프 변환을 적용하여 가장 긴 직선을 기준으로 수평을 다시 맞추었다. 이후 오선의 가운데 줄 위치와 줄 간격을 조정하여 음높이를 판별할 기준을 정하였다.',
        },
      ],
    },
    {
      id: 'symbol-recognition',
      title: '기호 인식과 MusicXML 변환',
      blocks: [
        {
          type: 'text',
          text: '악보 인식에는 DeepScores의 음악 기호 데이터와 Roboflow로 마디 영역을 표시한 이미지를 사용하였다. 사전 학습한 YOLOv5를 미세조정하여 음표의 머리와 기둥, 꼬리와 연결선, 쉼표, 음자리표, 임시표를 검출하였다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/music-transcription/symbol-detection.png',
            alt: '음표 머리, 기둥과 연결선, 쉼표, 음자리표, 임시표를 구분해 검출한 마디별 예시',
            caption: '악보 기호의 종류별 검출 결과. 하나의 음표를 구성하는 머리와 기둥도 각각 검출하였다.',
            width: 1530,
            height: 393,
          },
        },
        {
          type: 'text',
          text: '음표 머리와 오선의 상대 위치로 음높이를 판별하고, 머리의 형태와 기둥·꼬리의 조합으로 음의 길이를 복원하였다. 보표별로 마디를 연결한 뒤 음높이와 길이, 성부 등의 정보를 MusicXML에 기록하였다.',
        },
        {
          type: 'table',
          table: {
            caption: '보표별 인식 결과 · 정답과 일치한 수 / 전체 수',
            columns: ['항목', 'Menuet\n보표 1', 'Menuet\n보표 2', 'Sarabande\n보표 1'],
            rows: [
              ['마디', '32/33', '32/33', '23/24'],
              ['음높이', '125/128', '71/75', '135/156'],
              ['음표', '122/128', '71/75', '134/156'],
              ['화음', '1/1', '1/1', '29/37'],
              ['쉼표', '—', '2/5', '16/25'],
              ['임시표', '3/3', '1/2', '10/14'],
            ],
            note: '한국지능정보시스템학회 추계학술대회 발표자료 12쪽. Sarabande는 기울어진 사진을 사용하였다. 대시는 해당 보표에 평가할 기호가 없는 경우이다.',
          },
        },
        {
          type: 'text',
          text: 'Menuet의 첫 번째 보표에서 음표 128개 중 122개를 정확히 인식하였다. Sarabande에서는 마디 24개 중 23개를 검출하였으나, 쉼표는 25개 중 16개만 인식하였다. 마디 경계를 정확히 찾아도 마디 안의 기호를 복원하는 과정에서 오차가 발생하였다.',
        },
      ],
    },
    {
      id: 'difficulty-levels',
      title: '화음과 왼손 반주에 따른 난이도 조절',
      blocks: [
        {
          type: 'text',
          text: '원곡의 선율을 유지하면서 한 번에 눌러야 하는 건반의 수와 왼손 반주의 복잡도를 조절하였다. 고급 악보는 원곡을 유지하고, 중급에서는 화음을 단음으로 바꾸었다. 초급에서는 왼손 반주도 곡에서 자주 반복되는 패턴으로 단순화하였다.',
        },
        {
          type: 'figure',
          figure: {
            src: '/projects/music-transcription/practice-levels.png',
            alt: '앱의 난이도 선택 메뉴와 같은 구간의 고급 원곡, 화음을 줄인 중급 악보, 왼손 반주까지 단순화한 초급 악보',
            caption: '동일한 구간의 난이도별 악보. 오른쪽 위부터 고급, 중급, 초급 순이다.',
            width: 1869,
            height: 675,
          },
        },
      ],
    },
    {
      id: 'running-on-mobile',
      title: '온디바이스 피아노 전사와 연주 피드백',
      blocks: [
        {
          type: 'text',
          text: 'Flutter 앱에서 MusicXML을 악보로 표시하고, 피아노 전사 모델이 연주 음원에서 추정한 음을 악보와 대조하여 피드백을 제공하였다. 모바일 기기에서 추론할 수 있도록 전사 모델을 경량화하였다. 앱과 연동하는 서버리스 백엔드를 구축하고 서비스 배포를 자동화하였다.',
        },
        {
          type: 'text',
          text: 'Cantabile을 iPhone과 iPad용으로 출시하였다. App Store의 버전 1.0.8 등록 화면 기준 평점은 5점 만점에 4.7점이었다(평가 14건). 악보 인식과 MusicXML 변환 과정은 2021년 한국지능정보시스템학회 추계학술대회에서 발표하였다.',
        },
      ],
    },
  ],
};
