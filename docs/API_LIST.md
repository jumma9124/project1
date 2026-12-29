# 공공 API 사용 현황

모든 데이터는 GitHub Actions(`.github/workflows/update-site.yml`)가 **하루 한 번** 받아 `data/*.json`으로 저장하고 사이트를 다시 배포합니다. 앱은 저장된 파일만 읽으므로 인증키가 사이트에 포함되지 않습니다.

- 예약 시각은 18:37(한국 시간)이지만 GitHub 사정에 따라 몇 시간 늦게, 보통 다음 날 새벽에 실행됩니다. 바로 받으려면 Actions 탭에서 "데이터 업데이트와 배포"를 직접 실행합니다.
- 받는 코드: `scripts/fetch-public-data.mjs`
- 읽는 코드: `src/hooks/usePublicData.js`
- 받기에 실패하면 지난번에 받은 데이터를 그대로 유지합니다.

| 파일 | 데이터 | API | 사용처 |
|------|--------|-----|--------|
| `market.json` | 코스피, 코스닥 지수 | Yahoo Finance (키 없음) | 18번 주식 |
| `cma.json` | 저축은행 평균 예금금리 TOP 5 | 공공데이터포털 `GetSavingsBankFinanceService` | 11번 CMA |
| `isa.json` | ISA 수익률, 가입현황 | 공공데이터포털 `GetISAInfoService_V2` | 10번 ISA |
| `subscription.json` | 청약통장 가입, 지역별 신청자 | `ApplyhomeBnkbStatSvc`, `ApplyhomeStatSvc` | 25번 주택청약 |

## 서울 중계 서버

`apis.data.go.kr`(ISA, 저축은행)은 GitHub 서버에서 연결되지 않아 Vercel 서울 지역에서 실행되는 `api/public-data.mjs`를 거쳐 받습니다. 정해진 API 3개만 전달하며, 인증키는 요청할 때 받아 쓰고 저장하지 않습니다. 주소 뒤에 `/api/public-data`를 붙여 열면 연결 상태를 확인할 수 있습니다.

## 인증키

공공데이터포털 인증키는 저장소의 **Settings > Secrets and variables > Actions**에 `PUBLIC_DATA_KEY`라는 이름으로 보관합니다. 키를 재발급받으면 이 값만 바꾸면 됩니다.

## API를 쓰지 않는 화면

예금과 적금 금리(6번, 7번)는 금융감독원 [금융상품한눈에](https://finlife.fss.or.kr/) 링크로 안내합니다. 예전에 준비하던 금융감독원 FinLife API 코드는 삭제했습니다.
