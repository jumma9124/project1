import React from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { collections } from '../../data/collections';
import contentData from '../../data/contentData';

function CollectionPage() {
  const navigate = useNavigate();
  const { name } = useParams();

  if (!Object.hasOwn(collections, name)) return <Navigate to="/" replace />;
  const { title, description, numbered, items } = collections[name];

  return (
    <div className="min-h-screen bg-[#FFF8F0] flex flex-col max-w-screen-sm mx-auto">
      <header className="mx-4 mt-4 py-4 px-4 flex items-center justify-between">
        <div className="w-8" />
        <h1 className="text-xl text-[#3E2C1C]">{title}</h1>
        <button onClick={() => navigate('/')} className="w-8 text-[#8B7E74] text-xs">
          닫기
        </button>
      </header>

      <p className="px-6 mt-2 text-sm text-[#8B7E74] text-center">{description}</p>

      <ul className="px-4 pt-6 pb-10 flex flex-col gap-3">
        {items.map(({ id, label }, index) => (
          <li key={id}>
            <button
              onClick={() => navigate(`/learn/${id}`)}
              className="w-full text-left px-4 py-4 bg-white rounded-xl border border-[#E8DDD3] active:bg-[#FFF3D6] transition-colors flex items-center gap-3"
            >
              {numbered && (
                <span className="shrink-0 w-7 h-7 rounded-full bg-[#FFD89D] text-[#3E2C1C] text-sm flex items-center justify-center">
                  {index + 1}
                </span>
              )}
              <span className="flex-1">
                <span className="block text-base text-[#3E2C1C]">{label}</span>
                <span className="block mt-1 text-xs text-[#8B7E74]">
                  {contentData[id].name === label ? contentData[id].description : `용어: ${contentData[id].name}`}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CollectionPage;
