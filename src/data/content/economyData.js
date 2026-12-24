// 경제 환경 (세상 흐름)
const economyData = {
  27: {
    name: '인플레이션',
    eng: 'Inflation',
    category: 'economy',
    title: '인플레이션',
    description: '물가가 계속 오르는 현상이에요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/inflation.mp4`,
    bullets: [
      '같은 돈으로 살 수 있는 것이 점점 줄어들어요.',
      '저축만 하면 돈의 가치가 줄어들 수 있어요.',
      '그래서 투자도 함께 고민해야 해요!',
    ],
  },
  28: {
    name: '공공요금',
    eng: 'Public Utilities',
    category: 'economy',
    title: '공공요금',
    description: '전기, 수도, 가스 등 생활에 필요한 기본 요금이에요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/public-utilities.mp4`,
    bullets: [
      '전기, 수도, 가스, 통신비 등이 해당돼요.',
      '자동이체를 설정하면 연체 걱정이 없어요.',
      '1인 가구 평균 공공요금을 미리 알아두면 좋아요.',
    ],
  },
};

export default economyData;
