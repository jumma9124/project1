# 금융관련 페이지

> 농인 사회초년생을 위한 금융 교육 플랫폼

## 프로젝트 개요

어려운 금융 용어를 농인(청각장애인) 사회초년생이 공공장소(지하철 등)에서도 부담 없이 배울 수 있도록 애니메이션 기반으로 설명하는 금융 교육 앱입니다.

### 핵심 가치
1. **배리어프리(Barrier-free)**: 시각적 비유를 통한 직관적 이해
2. **프라이버시 보호**: 금융 공부가 아닌 일반 애니메이션처럼 보이는 디자인
3. **참여형 검증**: 사용자가 직접 수어의 정확성을 투표하고 피드백

### 타겟 사용자
- 금융 자립을 시작하는 2030 농인 사회초년생

---

## 배포 정보

| 항목 | URL |
|------|-----|
| **GitHub Repository** | https://github.com/jumma9124/project1 |
| **GitHub Pages** | https://jumma9124.github.io/project1 |

---

## 기술 스택

| 구분 | 기술 |
|------|------|
| **Framework** | React 19.2.4 |
| **Build Tool** | Vite 7.3.1 |
| **Styling** | Tailwind CSS 4.1.18 |
| **Routing** | React Router DOM 7.13.0 |
| **Storage** | Firebase Storage |
| **PDF 생성** | jsPDF, html2canvas |
| **배포** | GitHub Actions → GitHub Pages (gh-pages 브랜치) |

---

## 프로젝트 구조

```
src/
├── App.jsx                          # 메인 라우터
├── main.jsx                         # 앱 진입점
├── index.css                        # 전역 스타일
├── firebase.js                      # Firebase 설정
│
├── components/
│   └── learn/
│       ├── salary/                  # 카테고리1: 월급과 세금
│       │   ├── SalaryPayslipSection.jsx      # 1. 세전/세후
│       │   ├── NetPayCalculatorSection.jsx   # 2. 실수령액
│       │   ├── YearEndTaxSection.jsx         # 3. 연말정산
│       │   ├── DeductionCompareSection.jsx   # 4. 소득공제/세액공제
│       │   └── ExpenseTrackerSection.jsx     # 5. 고정/변동지출
│       │
│       ├── banking/                 # 카테고리2: 은행과 저축
│       │   ├── DepositSection.jsx            # 6. 예금
│       │   ├── SavingsSection.jsx            # 7. 적금
│       │   ├── InterestCompareSection.jsx    # 8. 단리 vs 복리
│       │   ├── TaxFreeSection.jsx            # 9. 비과세
│       │   ├── ISASection.jsx                # 10. ISA (영상 O)
│       │   └── CMASection.jsx                # 11. CMA/파킹통장 (영상 O)
│       │
│       ├── credit/                  # 카테고리3: 신용과 대출
│       │   ├── CreditScoreSection.jsx        # 12. 신용점수
│       │   ├── PrincipalSection.jsx          # 13. 원금
│       │   ├── PrincipalInterestSection.jsx  # 14. 원리금
│       │   ├── LoanTypesSection.jsx          # 15. 대출
│       │   ├── MinusAccountSection.jsx       # 16. 마이너스 통장
│       │   └── DSRSection.jsx                # 17. DSR
│       │
│       ├── investment/              # 카테고리4: 투자 기초
│       │   ├── StocksSection.jsx             # 18. 주식
│       │   ├── BondsSection.jsx              # 19. 채권
│       │   ├── ETFSection.jsx                # 20. ETF
│       │   └── DividendsSection.jsx          # 21. 배당금
│       │
│       ├── housing/                 # 카테고리5: 주거와 부동산
│       │   ├── JeonseVsRentSection.jsx       # 22. 전세 vs 월세
│       │   ├── PropertyRegisterSection.jsx   # 23. 등기부등본
│       │   ├── FixedDateSection.jsx          # 24. 확정일자
│       │   ├── SubscriptionGraphSection.jsx  # 25. 주택청약 (영상 O)
│       │   └── LeaseAgreementSection.jsx     # 26. 임대차계약서
│       │
│       └── economy/                 # 카테고리6: 경제 환경
│           ├── InflationSection.jsx          # 27. 인플레이션
│           └── PublicUtilitiesSection.jsx    # 28. 공공요금
│
├── data/
│   ├── contentData.js               # 전체 콘텐츠 데이터 통합
│   └── content/
│       ├── salaryData.js            # 월급/세금 데이터 (1-5)
│       ├── bankingData.js           # 은행/저축 데이터 (6-11)
│       ├── creditData.js            # 신용/대출 데이터 (12-17)
│       ├── investmentData.js        # 투자 데이터 (18-21)
│       ├── housingData.js           # 주거/부동산 데이터 (22-26)
│       └── economyData.js           # 경제 환경 데이터 (27-28)
│
├── hooks/
│   └── usePublicData.js             # 매일 저장되는 데이터를 읽는 훅
│
└── pages/
    ├── main/
    │   └── MainPage.jsx             # 메인 페이지 (6개 메뉴)
    ├── learn/
    │   ├── LearnPage.jsx            # 금융용어 목록 (아코디언)
    │   ├── LearnDetailPage.jsx      # 용어 상세 페이지
    │   └── LearnDetailLayout.jsx    # 상세 페이지 레이아웃
    └── portfolio/
        └── PortfolioPage.jsx        # 포트폴리오 분석 페이지
```

---

## 페이지 라우팅

| 경로 | 컴포넌트 | 설명 |
|------|----------|------|
| `/` | MainPage | 메인 화면 (6개 메뉴 버튼) |
| `/learn` | LearnPage | 28개 금융용어 카테고리 목록 |
| `/learn/:id` | LearnDetailPage | 개별 용어 상세 페이지 (1-28) |
| `/menu/:name` | CollectionPage | 메인 메뉴별 모음 (`src/data/collections.js`) |
| `/portfolio` | PortfolioPage | 자산 포트폴리오 분석 + PDF 내보내기 |

---

## 28개 금융 용어 목록

### 카테고리 1: 월급과 세금 (급여 관리 기초)
| ID | 한글 | 영문 | 영상 |
|----|------|------|------|
| 1 | 세전/세후 | Pre-tax / After-tax | - |
| 2 | 실수령액 | Net Pay | - |
| 3 | 연말정산 | Year-end Tax Settlement | - |
| 4 | 소득공제/세액공제 | Deductions / Tax Credits | - |
| 5 | 고정지출/변동지출 | Fixed / Variable Expenses | - |

### 카테고리 2: 은행과 저축 (돈 모으기)
| ID | 한글 | 영문 | 영상 |
|----|------|------|------|
| 6 | 예금 | Time Deposit | - |
| 7 | 적금 | Installment Savings | - |
| 8 | 단리 vs 복리 | Simple vs Compound Interest | - |
| 9 | 비과세 | Tax-exempt | - |
| 10 | ISA | 마법 바구니 | O |
| 11 | CMA/파킹통장 | 주차장 | O |

### 카테고리 3: 신용과 대출 (신용 관리)
| ID | 한글 | 영문 | 영상 |
|----|------|------|------|
| 12 | 신용점수 | Credit Score | - |
| 13 | 원금 | Principal | - |
| 14 | 원리금 | Principal + Interest | - |
| 15 | 대출 | Loan | - |
| 16 | 마이너스 통장 | Overdraft | - |
| 17 | DSR | Debt Service Ratio | - |

### 카테고리 4: 투자 기초 (재테크)
| ID | 한글 | 영문 | 영상 |
|----|------|------|------|
| 18 | 주식 | Stocks | - |
| 19 | 채권 | Bonds | - |
| 20 | ETF | Exchange Traded Fund | - |
| 21 | 배당금 | Dividends | - |

### 카테고리 5: 주거와 부동산 (독립 준비)
| ID | 한글 | 영문 | 영상 |
|----|------|------|------|
| 22 | 전세 vs 월세 | Jeonse vs Rent | - |
| 23 | 등기부등본 | Property Register | - |
| 24 | 확정일자 | Fixed Date | - |
| 25 | 주택청약 | 번호표 | O |
| 26 | 임대차계약서 | Lease Agreement | - |

### 카테고리 6: 경제 환경 (세상 흐름)
| ID | 한글 | 영문 | 영상 |
|----|------|------|------|
| 27 | 인플레이션 | Inflation | - |
| 28 | 공공요금 | Public Utilities | - |

---

## API 연동 현황

공공데이터와 시장 지수는 GitHub Actions가 매일 18:37(한국 시간)에 받아 저장하고 사이트를 다시 배포합니다. 자세한 내용은 [docs/API_LIST.md](docs/API_LIST.md)에 있습니다.

- 인증키는 저장소의 Settings > Secrets and variables > Actions에 `PUBLIC_DATA_KEY`로 보관합니다. 소스코드와 사이트 파일에는 포함되지 않습니다.
- 바로 업데이트하려면 Actions 탭에서 "데이터 업데이트와 배포"를 직접 실행합니다.
- 금융감독원 FinLife API(6번 예금)는 인증키 활성화 대기로 비활성 상태입니다.

---

### Firebase Storage
- **Bucket**: `project1-13bc0.firebasestorage.app`
- **설정 파일**: `src/firebase.js`

---

## 동영상 파일

앱에 포함된 파일을 사용합니다 (`public/videos/`). 소리 없이 자막으로 설명하며, 오른쪽 위는 수어 영상을 넣을 자리로 비워 두었습니다.

| 용어 | 파일 |
|------|------|
| ISA (10번) | `isa-basket.mp4` |
| CMA/파킹통장 (11번) | `cma-parking.mp4` |
| 주택청약 (25번) | `housing-subscription.mp4` |

---

## 완료된 작업

### 핵심 기능
- [x] 메인 페이지 (6개 메뉴 그리드)
- [x] 경제용어 학습 페이지 (6개 카테고리 아코디언)
- [x] 28개 금융 용어 상세 페이지
- [x] 각 용어별 인터랙티브 UI 컴포넌트
- [x] 포트폴리오 분석 페이지 + PDF 내보내기
- [x] 영상 플레이어 (자동재생, 음소거, 루프)

### 인터랙티브 기능 (용어별)
- [x] 실수령액 계산기 (2번)
- [x] 연말정산 환급 시뮬레이션 (3번)
- [x] 소득공제/세액공제 비교 (4번)
- [x] 지출 트래커 (5번)
- [x] 예금 이자 계산기 (6번)
- [x] 적금 누적 차트 (7번)
- [x] 단리 vs 복리 라인 차트 (8번)
- [x] ISA 수익률 + 가입현황 (10번)
- [x] CMA 금리 비교 (11번)
- [x] 신용점수 게이지 차트 (12번)
- [x] 대출 상환 계산기 (14번)
- [x] DSR 계산기 (17번)
- [x] 주식 시장 지수 (매일 업데이트) (18번)
- [x] 배당금 계산기 (21번)
- [x] 전세 vs 월세 시뮬레이터 (22번)
- [x] 등기부등본 위험 단어 찾기 (23번)
- [x] 확정일자 체크리스트 (24번)
- [x] 지역별 청약 막대 그래프 (25번)
- [x] 임대차계약서 인터랙티브 뷰어 (26번)
- [x] 인플레이션 물가 시각화 (27번)
- [x] 공공요금 가상 고지서 UI (28번)

### 배포 및 성능
- [x] GitHub 저장소 생성 및 푸시
- [x] GitHub Pages 배포 설정
- [x] BrowserRouter → HashRouter 전환 (새로고침 404 해결)
- [x] 코드 스플리팅 (React.lazy + Suspense) — 번들 1,222KB → 233KB (80% 감소)
- [x] 매일 자동 데이터 업데이트와 배포 (GitHub Actions)

### 보안
- [x] API 키 전체 환경변수(.env)로 이동 (소스코드 내 하드코딩 제거)
- [x] XSS 취약점 패치 — PortfolioPage.jsx escapeHtml() 적용

---

## 남은 작업

### 필수
- [ ] 각 용어별 동영상 제작 및 추가 (25개 남음)
- [ ] 예금/적금 API 연동 (FinLife API 활성화 후)

### 메인 페이지
- [x] 메인 메뉴 6개 (경제용어, 포트폴리오, 계산기, 영상, 집 계약, 최신 숫자)
- [x] 용어 검색, 오늘의 용어
- [x] 이어서 보기, 상황별로 찾기

### 개선사항
- [ ] 모바일 반응형 최적화
- [ ] 다크모드 지원

---

## 로컬 개발 환경 설정

### 설치 및 실행
```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build
```

### 데이터 받아 보기 (선택)
`.env` 파일에 `PUBLIC_DATA_KEY=발급받은_인증키`를 넣고 `npm run data`를 실행하면 `public/data/`에 저장됩니다.

### 배포
`main`에 병합하면 자동으로 배포됩니다.

---

## 디자인 가이드

### 색상 팔레트
| 용도 | 색상 코드 |
|------|-----------|
| 배경 (메인) | `#FFF8F0` |
| 배경 (상세) | `#FCF9F5` |
| 카드 배경 | `#FFFFFF` |
| 텍스트 (기본) | `#3E2C1C` |
| 텍스트 (보조) | `#8B7E74` |
| 강조 (노란색) | `#FFD89D`, `#FFEDD5` |
| 강조 (빨간색) | `#DC2626` |
| 강조 (파란색) | `#2563EB` |
| 강조 (초록색) | `#059669` |

### 폰트
- **기본**: Pretendard, Apple SD Gothic Neo, Malgun Gothic
- **굵기**: 700 (전역 설정)

### 카드 스타일
```css
.card {
  background: white;
  border-radius: 2.5rem;
  padding: 1.5rem;
  border: 1px solid rgba(255, 237, 213, 0.3);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}
```

---

## 라이선스

이 프로젝트는 교육 목적으로 제작되었습니다.

---

## 문의

- GitHub Issues: https://github.com/jumma9124/project1/issues
