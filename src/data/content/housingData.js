// 주거와 부동산 (독립 준비)
const housingData = {
  22: {
    name: '전세 vs 월세',
    eng: 'Jeonse vs Rent',
    category: 'housing',
    title: '전세 vs 월세',
    description: '집을 빌리는 두 가지 대표적인 방법이에요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/jeonse-rent.mp4`,
    bullets: [
      '전세: 큰 보증금을 맡기고 월세 없이 사는 방식이에요.',
      '월세: 적은 보증금 + 매달 월세를 내는 방식이에요.',
      '나의 자금 상황에 맞는 방법을 선택하세요!',
    ],
  },
  23: {
    name: '등기부등본',
    eng: 'Property Register',
    category: 'housing',
    title: '등기부등본',
    description: '집의 주민등록증 같은 서류예요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/property-register.mp4`,
    bullets: [
      '집의 주인이 누구인지, 빚이 있는지 알 수 있어요.',
      '계약 전에 반드시 확인해야 하는 서류예요.',
      '인터넷등기소에서 누구나 발급받을 수 있어요.',
    ],
  },
  24: {
    name: '확정일자',
    eng: 'Fixed Date',
    category: 'housing',
    title: '확정일자',
    description: '전입신고 + 확정일자로 내 보증금을 지켜주는 안전장치예요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/fixed-date.mp4`,
    bullets: [
      '이사 후 전입신고와 함께 받으면 보증금이 보호돼요.',
      '집주인이 바뀌어도 내 보증금을 먼저 받을 수 있어요.',
      '주민센터나 온라인에서 간단하게 받을 수 있어요.',
    ],
  },
  25: {
    name: '주택청약',
    eng: '번호표',
    category: 'housing',
    title: '주택청약 (번호표)',
    description: '내 집 마련을 위한 대기 번호표! 미리 줄을 서두면 유리해요!',
    videoUrl: `${import.meta.env.BASE_URL}videos/housing-subscription.mp4`,
    bullets: [
      '내 집 마련의 첫걸음! 청약통장을 먼저 만들어야 해요.',
      '납입 횟수와 금액이 많을수록 당첨에 유리해요.',
      '나이 제한 없이 누구나 가입할 수 있어요.',
    ],
  },
  26: {
    name: '임대차계약서',
    eng: 'Lease Agreement',
    category: 'housing',
    title: '임대차계약서',
    description: '집을 빌릴 때 꼭 작성해야 하는 약속 문서예요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/lease-agreement.mp4`,
    bullets: [
      '보증금, 월세, 계약 기간 등 조건을 적어요.',
      '특약사항도 꼼꼼히 확인하고 서명하세요.',
      '계약서는 반드시 원본을 보관하세요!',
    ],
  },
};

export default housingData;
