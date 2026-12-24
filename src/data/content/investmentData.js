// 투자 기초 (재테크)
const investmentData = {
  18: {
    name: '주식',
    eng: 'Stocks',
    category: 'investment',
    title: '주식',
    description: '회사의 소유권을 나눈 조각이에요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/stocks.mp4`,
    bullets: [
      '회사를 작은 조각으로 나눈 것 중 하나를 사는 거예요.',
      '주가가 오르면 이익, 내리면 손해를 봐요.',
      '배당금이라는 보너스를 받을 수도 있어요.',
    ],
  },
  19: {
    name: '채권',
    eng: 'Bonds',
    category: 'investment',
    title: '채권',
    description: '정기 예금 같은 차용증. 나라나 회사에 돈을 빌려주고 이자를 받는 거예요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/bonds.mp4`,
    bullets: [
      '정부나 기업이 "나에게 돈 빌려줘!" 하는 차용증이에요.',
      '주식보다 안정적이지만 수익은 조금 낮아요.',
      '안전한 투자를 원할 때 좋은 선택이에요.',
    ],
  },
  20: {
    name: 'ETF',
    eng: 'Exchange Traded Fund',
    category: 'investment',
    title: 'ETF (상장지수펀드)',
    description: '여러 주식을 한꺼번에 살 수 있는 묶음 상품이에요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/etf.mp4`,
    bullets: [
      '주식처럼 사고팔 수 있는 펀드예요.',
      '한 번에 여러 회사에 투자하는 효과가 있어요.',
      '수수료가 저렴해서 초보자에게 인기 있어요!',
    ],
  },
  21: {
    name: '배당금',
    eng: 'Dividends',
    category: 'investment',
    title: '배당금',
    description: '회사가 돈을 벌면 주주에게 나눠주는 선물이에요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/dividends.mp4`,
    bullets: [
      '회사가 벌어들인 이익 중 일부를 주주에게 줘요.',
      '주식을 갖고 있기만 하면 정기적으로 받을 수 있어요.',
      '배당금을 다시 투자하면 복리 효과가 생겨요!',
    ],
  },
};

export default investmentData;
