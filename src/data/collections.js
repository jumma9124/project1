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
