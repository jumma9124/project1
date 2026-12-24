const STORAGE_KEY = 'viewed-terms';

/** 본 용어 번호 목록. 마지막에 본 용어가 맨 뒤에 있다 */
export function getViewedTerms() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function markTermViewed(id) {
  try {
    const others = getViewedTerms().filter((viewedId) => viewedId !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...others, id]));
  } catch {
    // 저장 공간을 쓸 수 없는 브라우저에서는 기록하지 않는다
  }
}
