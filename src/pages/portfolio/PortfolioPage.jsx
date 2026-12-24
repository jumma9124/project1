import React, { useState } from 'react';
import useGoBack from '../../hooks/useGoBack';

// 자산 클래스별 정보
const assetInfo = {
  현금: { color: '#10B981', icon: '💵' },
  채권: { color: '#3B82F6', icon: '📜' },
  주식: { color: '#EF4444', icon: '📈' },
  ETF: { color: '#F59E0B', icon: '🧺' },
  달러: { color: '#EC4899', icon: '💵' },
  기타: { color: '#8B5CF6', icon: '💎' },
};

function PortfolioPage() {
  const goBack = useGoBack();

  // 사용자 자산 목록
  const [assets, setAssets] = useState([
    { id: 1, type: '주식', name: '삼성전자', amount: 5000000 },
    { id: 2, type: '채권', name: '국고채', amount: 3000000 },
    { id: 3, type: '현금', name: '예금', amount: 2000000 },
  ]);

  const [isRebalancing, setIsRebalancing] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [withMemo, setWithMemo] = useState(false);

  // 자산 추가
  const addAsset = () => {
    const newAsset = {
      id: Date.now(),
      type: '주식',
      name: '',
      amount: 0,
    };
    setAssets([...assets, newAsset]);
  };

  // 자산 삭제
  const deleteAsset = (id) => {
    setAssets(assets.filter(asset => asset.id !== id));
  };

  // 자산 수정
  const updateAsset = (id, field, value) => {
    setIsRebalancing(true);
    setAssets(assets.map(asset =>
      asset.id === id ? { ...asset, [field]: value } : asset
    ));

    setTimeout(() => {
      setIsRebalancing(false);
    }, 300);
  };

  // 총 자산 계산
  const totalAmount = assets.reduce((sum, asset) => sum + Number(asset.amount || 0), 0);

  // 자산 종류별 합계 및 비중 계산
  const calculateAllocation = () => {
    const allocation = {};

    assets.forEach(asset => {
      if (!allocation[asset.type]) {
        allocation[asset.type] = 0;
      }
      allocation[asset.type] += Number(asset.amount || 0);
    });

    const allocationWithPercentage = {};
    Object.entries(allocation).forEach(([type, amount]) => {
      allocationWithPercentage[type] = {
        amount,
        percentage: totalAmount > 0 ? (amount / totalAmount) * 100 : 0,
      };
    });

    return allocationWithPercentage;
  };

  const allocation = calculateAllocation();

  // 도넛 차트용 각도 계산
  const calculateAngles = () => {
    let startAngle = 0;
    const segments = [];

    Object.entries(allocation).forEach(([type, data]) => {
      if (data.percentage > 0) {
        const angle = (data.percentage / 100) * 360;
        segments.push({
          type,
          startAngle,
          endAngle: startAngle + angle,
          percentage: data.percentage,
          amount: data.amount,
          ...assetInfo[type],
        });
        startAngle += angle;
      }
    });

    return segments;
  };

  const segments = calculateAngles();

  // SVG 경로 생성
  const createArc = (startAngle, fullEndAngle, innerRadius = 70, outerRadius = 100) => {
    // 360도면 시작점과 끝점이 같아 그려지지 않으므로 아주 조금 줄인다
    const endAngle = Math.min(fullEndAngle, startAngle + 359.99);
    const start = polarToCartesian(100, 100, outerRadius, endAngle);
    const end = polarToCartesian(100, 100, outerRadius, startAngle);
    const innerStart = polarToCartesian(100, 100, innerRadius, endAngle);
    const innerEnd = polarToCartesian(100, 100, innerRadius, startAngle);

    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

    return [
      'M', start.x, start.y,
      'A', outerRadius, outerRadius, 0, largeArcFlag, 0, end.x, end.y,
      'L', innerEnd.x, innerEnd.y,
      'A', innerRadius, innerRadius, 0, largeArcFlag, 1, innerStart.x, innerStart.y,
      'Z'
    ].join(' ');
  };

  const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    };
  };

  // PDF 만들기 (jsPDF가 커서 누를 때 불러온다)
  const generatePDF = async () => {
    setIsGeneratingPDF(true);
    try {
      const { createPortfolioPdf } = await import('../../utils/portfolioPdf');
      const { pdf, fileName } = await createPortfolioPdf(assets, { memo: withMemo });
      pdf.save(fileName);
    } catch (error) {
      console.error('PDF 생성 실패:', error);
      alert('PDF를 만들지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] flex flex-col max-w-screen-sm mx-auto">
      {/* 헤더 */}
      <header className="mx-4 mt-4 py-4 px-4 rounded-2xl flex items-center justify-between">
        <div className="w-6 h-6" />
        <h1 className="text-xl text-[#3E2C1C]">Portfolio</h1>
        <button onClick={goBack} className="text-[#8B7E74] text-xs">
          닫기
        </button>
      </header>

      {/* 메인 컨텐츠 */}
      <div className="flex-1 overflow-y-auto px-4 pb-10 mt-4">
        <div className="space-y-4">
          {/* 타이틀 카드 */}
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-6 border-2 border-orange-200">
            <div className="text-center">
              <div className="text-4xl mb-2">🧺</div>
              <h2 className="text-lg font-bold text-[#3E2C1C] mb-1">
                나의 황금 바구니 짜기
              </h2>
              <p className="text-xs text-[#8B7E74]">
                나만의 자산을 관리하고 포트폴리오를 구성해보세요
              </p>
            </div>
          </div>

          {/* 자산 입력 섹션 */}
          <div className="bg-white rounded-2xl p-4 border border-[#E8DDD3]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[#3E2C1C]">
                📝 내 자산 입력
              </h3>
              <button
                onClick={addAsset}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-3 py-1.5 text-xs font-bold transition-colors flex items-center gap-1"
              >
                <span>➕</span>
                <span>자산 추가</span>
              </button>
            </div>

            {/* 자산 목록 */}
            <div className="space-y-2">
              {assets.map((asset) => (
                <div key={asset.id} className="bg-[#FFF8F0] rounded-xl p-3 border border-[#E8DDD3]">
                  <div className="grid grid-cols-12 gap-2 items-center">
                    {/* 자산 종류 */}
                    <div className="col-span-3">
                      <select
                        value={asset.type}
                        onChange={(e) => updateAsset(asset.id, 'type', e.target.value)}
                        className="w-full px-2 py-1.5 text-xs border border-[#E8DDD3] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                      >
                        {Object.keys(assetInfo).map((type) => (
                          <option key={type} value={type}>
                            {assetInfo[type].icon} {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* 자산명 */}
                    <div className="col-span-4">
                      <input
                        type="text"
                        value={asset.name}
                        onChange={(e) => updateAsset(asset.id, 'name', e.target.value)}
                        placeholder="자산명"
                        className="w-full px-2 py-1.5 text-xs border border-[#E8DDD3] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>

                    {/* 금액 */}
                    <div className="col-span-4">
                      <input
                        type="number"
                        min="0"
                        value={asset.amount || ''}
                        onChange={(e) => updateAsset(asset.id, 'amount', e.target.value.replace('-', ''))}
                        placeholder={asset.type === '달러' ? '환산금액 (원화)' : '금액'}
                        className="w-full px-2 py-1.5 text-xs border border-[#E8DDD3] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                      {asset.type === '달러' && (
                        <p className="text-[9px] text-[#10B981] mt-0.5">💱 원화로 바꾼 금액을 적어 주세요</p>
                      )}
                    </div>

                    {/* 삭제 버튼 */}
                    <div className="col-span-1">
                      <button
                        onClick={() => deleteAsset(asset.id)}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 총 자산 */}
            <div className="mt-3 pt-3 border-t border-[#E8DDD3]">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#3E2C1C]">총 자산</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-blue-600 relative top-[2px]">
                    {totalAmount.toLocaleString('ko-KR')}
                  </span>
                  <span className="text-xs text-[#8B7E74]">원</span>
                </div>
              </div>
            </div>
          </div>

          {/* 도넛 차트 */}
          <div className="bg-white rounded-2xl p-6 border border-[#E8DDD3]">
            <h3 className="text-sm font-bold text-[#3E2C1C] mb-4 text-center">
              📊 자산 배분 현황
            </h3>

            {/* SVG 도넛 차트 */}
            {totalAmount > 0 ? (
              <>
                <div className="flex items-center justify-center mb-4">
                  <div className="relative">
                    <svg
                      width="200"
                      height="200"
                      viewBox="0 0 200 200"
                      className={`transform transition-all duration-500 ${
                        isRebalancing ? 'scale-95 opacity-50' : 'scale-100 opacity-100'
                      }`}
                    >
                      {segments.map((segment, index) => (
                        <path
                          key={`${segment.type}-${index}`}
                          d={createArc(segment.startAngle, segment.endAngle)}
                          fill={segment.color}
                          className="transition-all duration-500"
                          style={{
                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                          }}
                        />
                      ))}
                      {/* 중앙 흰색 원 */}
                      <circle cx="100" cy="100" r="65" fill="#FFF8F0" />
                      {/* 중앙 텍스트 */}
                      <text
                        x="100"
                        y="88"
                        textAnchor="middle"
                        className="text-xs fill-[#8B7E74]"
                      >
                        Total
                      </text>
                      <text
                        x="100"
                        y="115"
                        textAnchor="middle"
                        className="text-2xl font-bold fill-[#3E2C1C]"
                      >
                        100%
                      </text>
                    </svg>
                  </div>
                </div>

                {/* 범례 */}
                <div className="space-y-2">
                  {segments.map((segment, index) => (
                    <div
                      key={`legend-${segment.type}-${index}`}
                      className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-500 ${
                        isRebalancing ? 'opacity-50' : 'opacity-100'
                      }`}
                      style={{
                        backgroundColor: segment.color + '10',
                        borderColor: segment.color + '40',
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{segment.icon}</span>
                        <span className="text-sm font-bold text-[#3E2C1C]">
                          {segment.type}
                        </span>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="flex items-baseline gap-1">
                          <span
                            className="text-lg font-bold relative top-[2px]"
                            style={{ color: segment.color }}
                          >
                            {segment.percentage.toFixed(1)}
                          </span>
                          <span className="text-xs text-[#8B7E74]">%</span>
                        </div>
                        <span className="text-xs text-[#8B7E74]">
                          {segment.amount.toLocaleString('ko-KR')}원
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-8 text-[#8B7E74] text-sm">
                자산을 입력하면 차트가 표시됩니다
              </div>
            )}
          </div>

          {/* PDF 다운로드 버튼 */}
          <label className="flex items-start gap-3 bg-white rounded-2xl p-4 border border-[#E8DDD3] cursor-pointer">
            <input
              type="checkbox"
              checked={withMemo}
              onChange={(e) => setWithMemo(e.target.checked)}
              className="w-5 h-5 mt-0.5 shrink-0 accent-blue-600"
            />
            <span>
              <span className="block text-sm font-bold text-[#3E2C1C]">상담용 메모도 넣기</span>
              <span className="block text-xs text-[#6B5D52] mt-1">
                은행에서 보여줄 "글로 적어서 설명해 주세요" 안내와 질문 목록이 한 장 더 들어가요
              </span>
            </span>
          </label>
          <button
            onClick={generatePDF}
            disabled={isGeneratingPDF || totalAmount === 0}
            className={`w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl py-4 px-6 font-bold transition-all shadow-md ${
              isGeneratingPDF || totalAmount === 0 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <span className="text-xl">📄</span>
              <span>{isGeneratingPDF ? 'PDF 만드는 중...' : '내 자산 PDF로 저장하기'}</span>
            </div>
          </button>

          {/* 데이터 안내 문구 */}
          <div className="bg-yellow-50 rounded-xl p-3 border border-yellow-200">
            <p className="text-xs text-center text-[#8B7E74]">
              ⚠️ 입력하신 데이터는 기기에만 일시적으로 저장되며, 페이지를 새로고침하면 사라집니다
            </p>
          </div>

          {/* 추가 정보 */}
          <div className="bg-white rounded-2xl p-4 border border-[#E8DDD3]">
            <h3 className="text-sm font-bold text-[#3E2C1C] mb-3">
              📚 포트폴리오 관리 팁
            </h3>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-blue-600 font-bold relative top-[2px]">1.</span>
                <p className="text-sm text-[#5C4A3A]">
                  <span className="font-bold text-[#2563EB]">정기적인 점검:</span> 최소 분기마다 한 번씩 포트폴리오를 확인하세요
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-600 font-bold relative top-[2px]">2.</span>
                <p className="text-sm text-[#5C4A3A]">
                  <span className="font-bold text-[#2563EB]">목표 비중 유지:</span> 시장 변동으로 비중이 크게 벗어나면 리밸런싱하세요
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-600 font-bold relative top-[2px]">3.</span>
                <p className="text-sm text-[#5C4A3A]">
                  <span className="font-bold text-[#2563EB]">장기 투자:</span> 단기 변동에 흔들리지 말고 장기 목표를 유지하세요
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PortfolioPage;
