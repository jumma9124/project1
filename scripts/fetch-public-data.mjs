// 공공데이터와 시장 지수를 받아 public/data/*.json 으로 저장한다.
// GitHub Actions에서 하루 한 번 실행되며, 인증키는 사이트 파일에 포함되지 않는다.
//
//   PUBLIC_DATA_KEY  공공데이터포털 인증키
//   PREVIOUS_DATA    지난번에 저장한 데이터 폴더 (받기에 실패하면 이 데이터를 유지)
//   DATA_RELAY_URL   서울 중계 서버 주소 (api/public-data.mjs). 없으면 직접 연결
//   ALLOW_FAILURE    1이면 인증키가 없어도 오류로 끝내지 않음 (PR 확인용)
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const KEY = process.env.PUBLIC_DATA_KEY?.trim();
const PREVIOUS = process.env.PREVIOUS_DATA;
const RELAY = process.env.DATA_RELAY_URL?.trim().replace(/\/+$/, '');
const OUT = path.resolve(import.meta.dirname, '../public/data');

const ISA_URL = 'https://apis.data.go.kr/1160100/GetISAInfoService_V2';
const BANK_URL = 'https://apis.data.go.kr/B190017/service/GetSavingsBankFinanceService/getFinanceStateList';
const HOUSING_URL = 'https://api.odcloud.kr/api';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// 포털의 "Encoding" 키를 넣어도 이중으로 인코딩되지 않게 한다
const plainKey = decodeURIComponent(KEY ?? '');

// apis.data.go.kr 은 GitHub 서버에서 연결되지 않으므로 서울 중계 서버를 거친다
function getFromPortal(name, url, params) {
  if (!RELAY) return getJson(url, { ...params, serviceKey: plainKey });
  return getJson(`${RELAY}/api/public-data`, { name, ...params }, {
    headers: { 'x-data-key': plainKey },
    // 병합 직후에는 중계 서버도 새로 배포되는 중일 수 있어 1분 정도 기다린다
    attempts: 6,
    delay: 4000,
  });
}

async function getJson(url, params = {}, { headers = {}, attempts = 3, delay = 2000 } = {}) {
  const target = new URL(url);
  Object.entries(params).forEach(([name, value]) => target.searchParams.set(name, value));

  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(target, {
        headers: { 'User-Agent': 'Mozilla/5.0', ...headers },
        signal: AbortSignal.timeout(30_000),
      });
      const body = await response.text();
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      try {
        return JSON.parse(body);
      } catch {
        throw new Error(`JSON이 아닌 응답: ${body.slice(0, 120)}`);
      }
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await wait(attempt * delay);
    }
  }
  throw lastError;
}

const toArray = (value) => (Array.isArray(value) ? value : value ? [value] : []);
const latest = (items, field) => items.map((item) => item[field]).filter(Boolean).sort().at(-1);
const pick = (item, fields) => Object.fromEntries(fields.map((field) => [field, item[field]]));

function requireItems(items, label) {
  if (items.length === 0) throw new Error(`${label} 데이터가 비어 있음`);
  return items;
}

async function fetchIsa() {
  const params = { pageNo: 1, numOfRows: 1000, resultType: 'json' };
  const profit = await getFromPortal('isa-profit', `${ISA_URL}/getMPBenefitRateInfo_V2`, params);
  const join = await getFromPortal('isa-join', `${ISA_URL}/getJoinStatus_V2`, params);

  // 가장 최근 기준일의 1년 수익률을 회사별 최고값으로 정리
  const yearly = toArray(profit.response?.body?.items?.item).filter((item) => item.trm === '1년' && item.cmpyNm);
  const profitDate = latest(yearly, 'basDt');
  const best = {};
  yearly
    .filter((item) => item.basDt === profitDate)
    .forEach((item) => {
      const current = best[item.cmpyNm];
      if (!current || parseFloat(item.bnfRt || 0) > parseFloat(current.bnfRt || 0)) best[item.cmpyNm] = item;
    });
  const profitRates = requireItems(Object.values(best), 'ISA 수익률')
    .sort((a, b) => parseFloat(b.bnfRt || 0) - parseFloat(a.bnfRt || 0))
    .slice(0, 5)
    .map((item) => pick(item, ['basDt', 'cmpyNm', 'mpTp', 'bnfRt']));

  // 가장 최근 기준일의 가입현황을 업권별로 합산
  const joinItems = toArray(join.response?.body?.items?.item);
  const joinDate = latest(joinItems, 'basDt');
  const byIndustry = {};
  joinItems
    .filter((item) => item.basDt === joinDate)
    .forEach((item) => {
      const ctg = item.ctg || '기타';
      byIndustry[ctg] ??= { ctg, jnpnCnt: 0, invAmt: 0, basDt: item.basDt };
      byIndustry[ctg].jnpnCnt += parseInt(item.jnpnCnt || 0, 10);
      byIndustry[ctg].invAmt += parseInt(item.invAmt || 0, 10);
    });
  const joinStatus = Object.values(byIndustry).sort((a, b) => b.jnpnCnt - a.jnpnCnt);

  return { profitRates, joinStatus };
}

async function fetchCma() {
  // 분기마다 저축은행 약 80곳이 뒤에 추가되므로, 마지막 두 페이지에 최근 분기가 모두 들어 있다
  const pageSize = 100;
  const count = await getFromPortal('savings-bank', BANK_URL, { resultType: 'json', numOfRows: 1, pageNo: 1 });
  const lastPage = Math.ceil((count.getFinanceStateList?.totalCount || 0) / pageSize);
  const items = [];
  for (let pageNo = Math.max(1, lastPage - 1); pageNo <= lastPage; pageNo += 1) {
    const page = await getFromPortal('savings-bank', BANK_URL, { resultType: 'json', numOfRows: pageSize, pageNo });
    items.push(...toArray(page.getFinanceStateList?.item));
  }

  const quarter = latest(items, 'ym');
  return requireItems(items.filter((item) => item.ym === quarter && parseFloat(item.dpsAvgIrt) > 0), '저축은행 금리')
    .sort((a, b) => parseFloat(b.dpsAvgIrt) - parseFloat(a.dpsAvgIrt))
    .slice(0, 5)
    .map((item) => ({
      ...pick(item, ['ym', 'dpsAvgIrt', 'bisTotCptRto']),
      finIstNm: item.finIstNm.replace(/\(주\)|㈜/g, '').trim(),
    }));
}

async function fetchSubscription() {
  const accounts = await getJson(`${HOUSING_URL}/ApplyhomeBnkbStatSvc/v1/getBnkbAcnutAllStat`, {
    page: 1, perPage: 100, returnType: 'JSON', serviceKey: plainKey,
  });
  const applicants = await getJson(`${HOUSING_URL}/ApplyhomeStatSvc/v1/getAPTReqstAreaStat`, {
    page: 1, perPage: 1000, returnType: 'JSON', serviceKey: plainKey,
  });

  const savings = toArray(accounts.data).filter((item) => item.DPST_ITEM_NM === '종합저축');
  const month = latest(savings, 'DELNG_OCCRRNC_YM');
  const regions = requireItems(savings.filter((item) => item.DELNG_OCCRRNC_YM === month), '청약통장').map((item) =>
    pick(item, ['DELNG_OCCRRNC_YM', 'SUBSCRPT_AREA_CODE_NM', 'RNK1_ACNUT_CO', 'RNK2_ACNUT_CO']),
  );

  // 지역마다 가장 최근 달의 연령대별 신청자 순위
  const newest = {};
  requireItems(toArray(applicants.data), '청약 신청자').forEach((item) => {
    const region = item.SUBSCRPT_AREA_CODE_NM;
    if (!newest[region] || item.STAT_DE > newest[region].STAT_DE) newest[region] = item;
  });
  const ages = Object.fromEntries(
    Object.entries(newest).map(([region, item]) => [
      region,
      [
        { label: '30대 이하', value: item.AGE_30 || 0 },
        { label: '40대', value: item.AGE_40 || 0 },
        { label: '50대', value: item.AGE_50 || 0 },
        { label: '60대 이상', value: item.AGE_60 || 0 },
      ].sort((a, b) => b.value - a.value),
    ]),
  );

  return { regions, ages };
}

async function fetchIndex(symbol, name) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}`;
  const result = await getJson(url, { interval: '1d', range: '1d' });
  const meta = result.chart?.result?.[0]?.meta;
  const value = meta?.regularMarketPrice;
  const previous = meta?.chartPreviousClose ?? meta?.previousClose;
  if (!value || !previous) throw new Error(`${name} 지수가 비어 있음`);
  const change = value - previous;
  return {
    name,
    value: Number(value.toFixed(2)),
    changeValue: Number(change.toFixed(2)),
    changeRate: Number(((change / previous) * 100).toFixed(2)),
    date: new Date(meta.regularMarketTime * 1000).toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' }),
  };
}

async function fetchMarket() {
  const [kospi, kosdaq] = await Promise.all([fetchIndex('^KS11', '코스피'), fetchIndex('^KQ11', '코스닥')]);
  return { kospi, kosdaq };
}

const describe = (error) => {
  const text = [error.message, error.cause?.code ?? error.cause?.message].filter(Boolean).join(' / ');
  return KEY ? text.replaceAll(KEY, '***').replaceAll(plainKey, '***') : text;
};

async function save(name, load) {
  const file = path.join(OUT, `${name}.json`);
  try {
    const data = await load();
    await writeFile(file, `${JSON.stringify({ updatedAt: new Date().toISOString(), data })}\n`);
    console.log(`${name}: 새 데이터 저장`);
    return true;
  } catch (error) {
    let kept = '저장된 이전 데이터 없음';
    if (PREVIOUS) {
      try {
        const previous = path.join(PREVIOUS, `${name}.json`);
        const { updatedAt } = JSON.parse(await readFile(previous, 'utf8'));
        await copyFile(previous, file);
        kept = `이전 데이터 유지 (${updatedAt})`;
      } catch {
        // 이전 데이터가 없으면 화면에 "불러올 수 없어요"로 표시된다
      }
    }
    console.log(`::warning title=${name} 데이터 받기 실패::${describe(error)} - ${kept}`);
    return false;
  }
}

if (!KEY) {
  const message = 'PUBLIC_DATA_KEY가 없습니다. 저장소 Settings > Secrets and variables > Actions에 추가해 주세요.';
  if (process.env.ALLOW_FAILURE !== '1') {
    console.log(`::error::${message}`);
    process.exit(1);
  }
  console.log(`::warning::${message}`);
}

await mkdir(OUT, { recursive: true });
await Promise.all([
  save('isa', fetchIsa),
  save('cma', fetchCma),
  save('subscription', fetchSubscription),
  save('market', fetchMarket),
]);
