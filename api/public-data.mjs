// 서울 지역(vercel.json의 icn1)에서 실행되는 중계 서버.
// apis.data.go.kr은 GitHub 서버에서 연결되지 않아 이곳을 거쳐 데이터를 받는다.
// 인증키는 저장하지 않고, GitHub Actions가 요청할 때 헤더로 보낸 키를 그대로 전달한다.
//
//   /api/public-data                      서울에서 연결되는지 확인
//   /api/public-data?name=isa-profit&...  아래 목록의 API만 전달
const HOST = 'https://apis.data.go.kr';
const APIS = {
  'isa-profit': '/1160100/GetISAInfoService_V2/getMPBenefitRateInfo_V2',
  'isa-join': '/1160100/GetISAInfoService_V2/getJoinStatus_V2',
  'savings-bank': '/B190017/service/GetSavingsBankFinanceService/getFinanceStateList',
};
const PARAMS = ['pageNo', 'numOfRows', 'resultType'];

const request = (url) => fetch(url, { signal: AbortSignal.timeout(20_000) });
const reason = (error) => error.cause?.code ?? error.name;
const text = (body, status = 200) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });

async function checkConnection() {
  const region = process.env.VERCEL_REGION ?? '알 수 없음';
  try {
    // 키가 없으므로 오류 응답이 오지만, 응답이 왔다면 연결은 되는 것
    const response = await request(`${HOST}${APIS['isa-join']}`);
    return text(`연결 성공: 공공데이터 서버가 응답했어요. (HTTP ${response.status}, 실행 지역 ${region})`);
  } catch (error) {
    return text(`연결 실패: 공공데이터 서버에 닿지 않아요. (${reason(error)}, 실행 지역 ${region})`, 502);
  }
}

export async function GET(incoming) {
  const { searchParams } = new URL(incoming.url);
  const name = searchParams.get('name');
  if (!name) return checkConnection();
  if (!Object.hasOwn(APIS, name)) return text('지원하지 않는 데이터입니다.', 404);

  const key = incoming.headers.get('x-data-key');
  if (!key) return text('인증키가 필요합니다.', 401);

  const target = new URL(APIS[name], HOST);
  PARAMS.forEach((param) => {
    if (searchParams.has(param)) target.searchParams.set(param, searchParams.get(param));
  });
  target.searchParams.set('serviceKey', key);

  try {
    const response = await request(target);
    return new Response(await response.text(), {
      status: response.status,
      headers: {
        'Content-Type': response.headers.get('Content-Type') ?? 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    return text(`공공데이터 서버 연결 실패: ${reason(error)}`, 502);
  }
}
