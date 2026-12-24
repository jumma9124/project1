import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collections, searchTerms, termOfTheDay } from '../../data/collections';
import contentData from '../../data/contentData';
import { getViewedTerms } from '../../utils/viewedTerms';

const menus = [
  { label: '경제용어', icon: '📖', path: '/learn', color: 'bg-[#FFF3D6] border-[#FFE4A8] active:bg-[#FFE9B8]' },
  { label: '포트폴리오', icon: '🧺', path: '/portfolio', color: 'bg-[#F3E8FF] border-[#E9D5FF] active:bg-[#EDD5FF]' },
  { label: '계산기', icon: '🧮', path: '/menu/calculators', color: 'bg-[#E8F4FD] border-[#C9E4F5] active:bg-[#D5EBFA]' },
  { label: '영상', icon: '🎬', path: '/menu/videos', color: 'bg-[#FFE8E3] border-[#FFD0C7] active:bg-[#FFDAD2]' },
  { label: '집 계약', icon: '🏠', path: '/menu/housing', color: 'bg-[#E6F5E4] border-[#CBE8C7] active:bg-[#D8EED5]' },
  { label: '최신 숫자', icon: '📊', path: '/menu/latest', color: 'bg-[#FDEFD9] border-[#F7DDB3] active:bg-[#FAE5C4]' },
];

const situations = [
  { name: 'first-salary', icon: '💰' },
  { name: 'save-money', icon: '🐷' },
  { name: 'borrow', icon: '🏦' },
  { name: 'start-investing', icon: '🌱' },
];

const totalTerms = Object.keys(contentData).length;

function MainPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const searching = query.trim() !== '';
  const results = searchTerms(query);
  const today = termOfTheDay();
  const viewed = getViewedTerms().filter((id) => contentData[id]);
  const lastViewed = viewed.at(-1);

  return (
    <div className="min-h-screen bg-[#FFF8F0] flex flex-col max-w-screen-sm mx-auto px-5 pb-10">
      <header className="mt-4 py-4 text-center">
        <h1 className="text-xl text-[#3E2C1C]">보이는 금융</h1>
      </header>

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="용어 검색"
        placeholder="오늘은 무엇을 알아볼까요?"
        className="w-full px-4 py-3 mt-2 rounded-full border border-[#E8DDD3] bg-white text-[#5B4F43] text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FFD89D] focus:border-transparent placeholder-[#3E2C1C99]"
      />

      {searching ? (
        <div className="mt-5" aria-live="polite">
          {results.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {results.map(({ id, item }) => (
                <li key={id}>
                  <button
                    onClick={() => navigate(`/learn/${id}`)}
                    className="w-full text-left px-4 py-3 bg-white rounded-xl border border-[#E8DDD3] active:bg-[#FFF3D6] transition-colors"
                  >
                    <span className="block text-base text-[#3E2C1C]">{item.name}</span>
                    <span className="block mt-1 text-xs text-[#8B7E74]">{item.description}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-10">
              <p className="text-sm text-[#5B4F43]">찾는 용어가 아직 없어요.</p>
              <button onClick={() => navigate('/learn')} className="mt-3 text-sm text-[#B45309] underline underline-offset-4">
                전체 용어 보기
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <button
            onClick={() => navigate(`/learn/${today.id}`)}
            className="mt-6 w-full text-left p-6 bg-white rounded-3xl border border-[#FFE4A8] shadow-sm active:bg-[#FFFBF2] transition-colors"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFD89D] text-xs text-[#3E2C1C]">오늘의 용어</span>
            <span className="block mt-3 text-2xl text-[#3E2C1C]">{today.item.name}</span>
            <span className="block mt-2 text-sm text-[#5B4F43] leading-relaxed">{today.item.description}</span>
          </button>

          <nav className="grid grid-cols-3 gap-3 mt-6">
            {menus.map(({ label, icon, path, color }) => (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`flex flex-col items-center justify-center gap-2 py-6 rounded-2xl shadow-sm border transition-colors ${color}`}
              >
                <span className="text-3xl" aria-hidden="true">{icon}</span>
                <span className="text-sm tracking-tight text-[#3E2C1C]">{label}</span>
              </button>
            ))}
          </nav>

          {lastViewed && (
            <button
              onClick={() => navigate(`/learn/${lastViewed}`)}
              className="mt-8 w-full text-left p-5 bg-white rounded-2xl border border-[#E8DDD3] active:bg-[#FFF3D6] transition-colors"
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-base text-[#3E2C1C]">이어서 보기: {contentData[lastViewed].name}</span>
                <span className="shrink-0 text-xs text-[#8B7E74]">
                  {totalTerms}개 중 {viewed.length}개 봤어요
                </span>
              </span>
              <span className="block mt-3 h-2 rounded-full bg-[#FFEDD5] overflow-hidden">
                <span
                  className="block h-full rounded-full bg-[#FF8A00]"
                  style={{ width: `${(viewed.length / totalTerms) * 100}%` }}
                />
              </span>
            </button>
          )}

          <section className="mt-8">
            <h2 className="text-base text-[#3E2C1C]">지금 어떤 상황인가요?</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {situations.map(({ name, icon }) => (
                <li key={name}>
                  <button
                    onClick={() => navigate(`/menu/${name}`)}
                    className="w-full text-left px-4 py-3 bg-white rounded-xl border border-[#E8DDD3] active:bg-[#FFF3D6] transition-colors flex items-center gap-3"
                  >
                    <span className="text-xl" aria-hidden="true">{icon}</span>
                    <span className="text-sm text-[#3E2C1C]">{collections[name].title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}

export default MainPage;
