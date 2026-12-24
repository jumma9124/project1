// 은행과 저축 (돈 모으기)
const bankingData = {
  6: {
    name: '예금',
    eng: 'Time Deposit',
    category: 'banking',
    title: '예금',
    description: '목돈을 한 번에 맡기고 만기에 이자를 받는 상품이에요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/time-deposit.mp4`,
    bullets: [
      '목돈을 한꺼번에 넣고 정해진 기간 동안 맡겨요.',
      '만기까지 기다리면 약속한 이자를 받을 수 있어요.',
      '중간에 빼면 이자가 줄어드니 주의하세요!',
    ],
  },
  7: {
    name: '적금',
    eng: 'Installment Savings',
    category: 'banking',
    title: '적금',
    description: '매달 조금씩 모아서 목돈을 만드는 상품이에요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/installment-savings.mp4`,
    bullets: [
      '매달 정해진 금액을 꼬박꼬박 저축해요.',
      '만기가 되면 원금 + 이자를 한꺼번에 받아요.',
      '첫 월급부터 시작하면 좋은 저축 습관이 돼요!',
    ],
  },
  8: {
    name: '단리 vs 복리',
    eng: 'Simple vs Compound Interest',
    category: 'banking',
    title: '단리 vs 복리',
    description: '이자를 계산하는 두 가지 방법이에요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/simple-compound.mp4`,
    bullets: [
      '단리: 처음 넣은 돈에만 이자가 붙어요.',
      '복리: 이자에도 이자가 붙어서 눈덩이처럼 불어나요.',
      '오래 맡길수록 복리의 힘이 커져요!',
    ],
  },
  9: {
    name: '비과세',
    eng: 'Tax-exempt',
    category: 'banking',
    title: '비과세',
    description: '이자에 붙는 세금을 면제받는 혜택이에요.',
    videoUrl: `${import.meta.env.BASE_URL}videos/tax-exempt.mp4`,
    bullets: [
      '보통 이자의 15.4%가 세금으로 빠져나가요.',
      '비과세 상품은 이 세금을 안 내도 돼요.',
      '가입 조건이 있으니 꼭 확인해 보세요!',
    ],
  },
  10: {
    name: 'ISA',
    eng: '마법 바구니',
    category: 'banking',
    title: 'ISA (마법 바구니)',
    description: '여러 금융 상품을 하나의 바구니에 담아 세금 혜택까지 받는 마법의 바구니예요!',
    videoUrl: `${import.meta.env.BASE_URL}videos/isa-basket.mp4`,
    bullets: [
      '예금, 적금, 펀드, ETF를 하나의 계좌에 담을 수 있어요.',
      '일정 기간 유지하면 수익에 대한 세금을 줄여줘요.',
      '매년 최대 2,000만 원까지 넣을 수 있어요.',
    ],
  },
  11: {
    name: 'CMA/파킹통장',
    eng: '주차장',
    category: 'banking',
    title: 'CMA/파킹통장 (Parking Account)',
    description: '잠깐만 주차해도 이자가 쌓이는 마법의 주차장이에요!',
    videoUrl: `${import.meta.env.BASE_URL}videos/cma-parking.mp4`,
    bullets: [
      '하루만 맡겨도 이자가 붙어요.',
      '언제든지 넣고 뺄 수 있어 편리해요.',
      '비상금을 모아두기에 딱 좋아요!',
    ],
  },
};

export default bankingData;
