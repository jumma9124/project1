import contentData from './contentData';

/** 메인 화면 메뉴에서 여는 모음. items는 용어 번호와 메뉴에서 보여줄 이름 */
export const collections = {
  calculators: {
    title: '계산기',
    description: '내 숫자를 넣고 바로 확인해 보세요.',
    items: [
      { id: 2, label: '월급 실수령액' },
      { id: 11, label: '파킹통장 하루 이자' },
      { id: 8, label: '단리와 복리 비교' },
      { id: 14, label: '대출 원리금' },
      { id: 17, label: '대출 가능 여부 (DSR)' },
      { id: 22, label: '전세와 월세 비교' },
      { id: 25, label: '청약 가점' },
      { id: 21, label: '배당금' },
      { id: 27, label: '물가와 돈의 가치' },
    ],
  },
  videos: {
    title: '영상',
    description: '소리 없이 봐도 이해할 수 있어요.',
    items: Object.entries(contentData)
      .filter(([, item]) => item.videoUrl)
      .map(([id, item]) => ({ id: Number(id), label: item.name })),
  },
  housing: {
    title: '집 계약',
    description: '집을 구할 때 순서대로 확인하세요.',
    numbered: true,
    items: [
      { id: 22, label: '전세와 월세 중에 고르기' },
      { id: 23, label: '등기부등본에서 위험 찾기' },
      { id: 26, label: '임대차계약서 살펴보기' },
      { id: 24, label: '확정일자로 보증금 지키기' },
    ],
  },
  latest: {
    title: '최신 숫자',
    description: '매일 저녁 새 데이터를 확인해서 보여줘요.',
    items: [
      { id: 18, label: '코스피와 코스닥 지수' },
      { id: 11, label: '저축은행 예금 금리 TOP 5' },
      { id: 10, label: 'ISA 수익률 TOP 5' },
      { id: 25, label: '지역별 청약통장 현황' },
    ],
  },
  'first-salary': {
    title: '첫 월급을 받았어요',
    description: '월급이 들어오면 이 순서로 살펴보세요.',
    numbered: true,
    items: [
      { id: 1, label: '월급 명세서 읽기' },
      { id: 2, label: '실제로 받는 돈 계산하기' },
      { id: 5, label: '나가는 돈 나누기' },
      { id: 11, label: '남는 돈 잠시 넣어두기' },
      { id: 7, label: '매달 조금씩 모으기' },
    ],
  },
  'save-money': {
    title: '목돈을 모으고 싶어요',
    description: '안전하게 모으는 방법부터 알아보세요.',
    numbered: true,
    items: [
      { id: 7, label: '매달 모으기' },
      { id: 6, label: '한 번에 맡기기' },
      { id: 8, label: '이자가 붙는 방식 비교하기' },
      { id: 9, label: '이자에 붙는 세금 줄이기' },
      { id: 10, label: '여러 상품을 한 계좌에 담기' },
    ],
  },
  borrow: {
    title: '돈을 빌려야 해요',
    description: '빌리기 전에 꼭 확인하세요.',
    numbered: true,
    items: [
      { id: 12, label: '내 신용점수 알기' },
      { id: 15, label: '대출 종류 비교하기' },
      { id: 17, label: '얼마나 빌릴 수 있는지 보기' },
      { id: 14, label: '매달 갚을 돈 계산하기' },
      { id: 16, label: '마이너스통장 이자 알기' },
    ],
  },
  'start-investing': {
    title: '투자를 시작하고 싶어요',
    description: '원금을 잃을 수 있으니 차근차근 알아보세요.',
    numbered: true,
    items: [
      { id: 18, label: '주식이 무엇인지 알기' },
      { id: 19, label: '채권과 비교하기' },
      { id: 20, label: '여러 종목에 나눠 투자하기' },
      { id: 21, label: '배당금 받기' },
    ],
  },
};

const normalize = (text) => text.toLowerCase().replace(/\s+/g, '');

/** 이름, 제목, 설명 순서로 가까운 용어를 찾는다 */
export function searchTerms(query) {
  const keyword = normalize(query);
  if (!keyword) return [];

  return Object.entries(contentData)
    .map(([id, item]) => {
      const fields = [item.name, `${item.title} ${item.eng}`, item.description, item.bullets.join(' ')];
      return { id: Number(id), item, rank: fields.findIndex((field) => normalize(field).includes(keyword)) };
    })
    .filter(({ rank }) => rank !== -1)
    .sort((a, b) => a.rank - b.rank || a.id - b.id);
}

/** 날짜마다 하나씩 돌아가며 보여주는 용어 */
export function termOfTheDay(date = new Date()) {
  const ids = Object.keys(contentData).map(Number);
  const day = Math.floor((date.getTime() - date.getTimezoneOffset() * 60_000) / 86_400_000);
  const id = ids[day % ids.length];
  return { id, item: contentData[id] };
}
