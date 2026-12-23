import { useState, useEffect } from 'react';

/**
 * 하루 한 번 자동으로 저장되는 데이터(public/data/{name}.json)를 읽는 훅
 * 데이터는 scripts/fetch-public-data.mjs 가 만든다.
 */
const usePublicData = (name) => {
  const [state, setState] = useState({ data: null, updatedAt: null, loading: true });

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/${name}.json`, { cache: 'no-cache' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const { data, updatedAt } = await response.json();
        if (!ignore) setState({ data, updatedAt, loading: false });
      } catch (error) {
        console.error(`${name} 데이터를 읽지 못함:`, error);
        if (!ignore) setState({ data: null, updatedAt: null, loading: false });
      }
    };
    load();

    return () => {
      ignore = true;
    };
  }, [name]);

  return state;
};

export default usePublicData;
