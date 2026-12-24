import jsPDF from 'jspdf';

const SITE = 'https://jumma9124.github.io/project1/';

// PDF에서 보여줄 순서. termId는 앱에 있는 용어 설명 번호
const KINDS = [
  { type: '주식', color: '#257de0', easy: '회사의 주인 자격을 나눠 가진 것', termId: 18, moves: true },
  { type: 'ETF', color: '#f47230', easy: '여러 종목을 한 번에 담은 바구니', termId: 20, moves: true },
  { type: '채권', color: '#00b894', easy: '나라나 회사에 빌려준 돈', termId: 19, moves: false },
  { type: '현금', color: '#f2a600', easy: '바로 꺼내 쓸 수 있는 돈', termId: 11, moves: false },
  { type: '달러', color: '#ee7fac', easy: '환율에 따라 값이 바뀌는 미국 돈', moves: true },
  { type: '기타', color: '#008a17', easy: '금처럼 위에 없는 자산', moves: true },
];

const INK = '#3E2C1C';
const SUB = '#6B5D52';
const LINE = '#E8DDD3';
const CREAM = '#FFF8F0';
const LEFT = 18;
const RIGHT = 192;
const WIDTH = RIGHT - LEFT;
const BOTTOM = 278;

const won = (n) => `${Math.round(n).toLocaleString('ko-KR')}원`;
const percent = (n) => `${n.toFixed(1)}%`;

/** 12,340,000 → 약 1,234만 원 */
const easyWon = (n) => {
  const man = Math.round(n / 10000);
  if (man < 1) return won(n);
  const eok = Math.floor(man / 10000);
  const rest = man % 10000;
  const parts = [];
  if (eok) parts.push(`${eok.toLocaleString('ko-KR')}억`);
  if (rest) parts.push(`${rest.toLocaleString('ko-KR')}만`);
  return `${n % 10000 ? '약 ' : ''}${parts.join(' ')} 원`;
};

// 예시 금액은 만 원 단위로 반올림해서 보여준다
const easyFuture = (n) => (n < 10000 ? won(n) : easyWon(Math.round(n / 10000) * 10000));

const loadFont = async (pdf, weight, style) => {
  const file = `Pretendard-${weight}.ttf`;
  const res = await fetch(`${import.meta.env.BASE_URL}fonts/${file}`);
  if (!res.ok) throw new Error(`글꼴을 받지 못했어요: ${res.status}`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  pdf.addFileToVFS(file, binary);
  pdf.addFont(file, 'Pretendard', style);
};

/** 자산 목록을 A4 PDF로 만든다. 글자는 그림이 아니라 실제 글자로 들어간다. */
export async function createPortfolioPdf(assets, { memo = false, date = new Date() } = {}) {
  const rows = assets
    .map((a) => ({ ...a, amount: Number(a.amount) || 0 }))
    .filter((a) => a.amount > 0);
  const total = rows.reduce((sum, a) => sum + a.amount, 0);
  const groups = KINDS.map((kind) => {
    const amount = rows.filter((a) => a.type === kind.type).reduce((sum, a) => sum + a.amount, 0);
    return { ...kind, amount, share: (amount / total) * 100 };
  }).filter((g) => g.amount > 0);

  const pdf = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  await Promise.all([loadFont(pdf, 'Regular', 'normal'), loadFont(pdf, 'Bold', 'bold')]);
  const dateText = date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
  pdf.setProperties({ title: '나의 자산 한눈에 보기', creator: '보이는 금융' });
  pdf.setLanguage('ko');

  // 글꼴에 없는 글자(이모지 등)는 깨져 보이므로 뺀다
  pdf.setFont('Pretendard', 'normal');
  const glyphs = pdf.getFont().metadata;
  const clean = (text) => [...String(text)]
    .filter((c) => c.codePointAt(0) < 0x10000 && glyphs.characterToGlyph(c.codePointAt(0)))
    .join('')
    .trim();

  const text = (value, x, y, { size = 11, bold = false, color = INK, ...options } = {}) => {
    pdf.setFont('Pretendard', bold ? 'bold' : 'normal');
    pdf.setFontSize(size);
    pdf.setTextColor(color);
    pdf.text(value, x, y, options);
  };
  const fit = (value, width, size) => {
    pdf.setFont('Pretendard', 'normal');
    pdf.setFontSize(size);
    if (pdf.getTextWidth(value) <= width) return value;
    let cut = value;
    while (cut && pdf.getTextWidth(`${cut}…`) > width) cut = cut.slice(0, -1);
    return `${cut}…`;
  };
  const box = (x, y, w, h, fill) => {
    pdf.setFillColor(fill);
    pdf.roundedRect(x, y, w, h, 3, 3, 'F');
  };
  const rule = (y) => {
    pdf.setDrawColor(LINE);
    pdf.setLineWidth(0.3);
    pdf.line(LEFT, y, RIGHT, y);
  };

  let y = 0;
  const newPage = () => {
    pdf.addPage();
    y = 22;
  };
  const need = (height) => {
    if (y + height > BOTTOM) newPage();
  };
  const heading = (title) => {
    text(title, LEFT, y, { size: 14, bold: true });
    y += 7;
  };

  // 제목
  text('보이는 금융', LEFT, 20, { size: 11, bold: true, color: SUB });
  text(dateText, RIGHT, 20, { color: SUB, align: 'right' });
  text('나의 자산 한눈에 보기', LEFT, 31, { size: 22, bold: true });

  // 총 자산
  box(LEFT, 37, WIDTH, 26, CREAM);
  text('모두 더한 내 자산', LEFT + 7, 46, { color: SUB });
  text(easyWon(total), LEFT + 7, 56.5, { size: 22, bold: true });
  text(won(total), RIGHT - 7, 56.5, { size: 12, color: SUB, align: 'right' });

  // 도넛 차트와 종류별 설명
  y = 76;
  heading('어디에 얼마나 있나요?');
  const listHeight = groups.length * 14;
  const areaHeight = Math.max(listHeight, 56);
  const cx = LEFT + 28;
  const cy = y + areaHeight / 2;
  let angle = -Math.PI / 2;
  groups.forEach((g) => {
    const sweep = (g.share / 100) * Math.PI * 2;
    const steps = Math.max(2, Math.ceil(sweep / 0.03));
    const points = [];
    for (let i = 0; i <= steps; i += 1) points.push([26, angle + (sweep * i) / steps]);
    for (let i = steps; i >= 0; i -= 1) points.push([16, angle + (sweep * i) / steps]);
    const xy = points.map(([r, a]) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    pdf.setFillColor(g.color);
    pdf.setDrawColor('#ffffff');
    pdf.setLineWidth(groups.length > 1 ? 0.6 : 0.01);
    pdf.lines(
      xy.slice(1).map(([px, py], i) => [px - xy[i][0], py - xy[i][1]]),
      xy[0][0], xy[0][1], [1, 1], groups.length > 1 ? 'FD' : 'F', true,
    );
    angle += sweep;
  });
  const biggest = groups.reduce((a, b) => (b.amount > a.amount ? b : a));
  text(biggest.type, cx, cy - 1, { color: SUB, align: 'center' });
  text(percent(biggest.share), cx, cy + 6, { size: 15, bold: true, align: 'center' });

  const listX = LEFT + 66;
  let rowY = y + (areaHeight - listHeight) / 2;
  groups.forEach((g) => {
    pdf.setFillColor(g.color);
    pdf.roundedRect(listX, rowY + 1.5, 4, 4, 1, 1, 'F');
    text(g.type, listX + 7, rowY + 5, { size: 12, bold: true });
    text(g.easy, listX + 7, rowY + 10.3, { size: 10, color: SUB });
    text(won(g.amount), RIGHT - 18, rowY + 5, { size: 11, align: 'right' });
    text(percent(g.share), RIGHT, rowY + 5, { size: 12, bold: true, align: 'right' });
    if (g.termId) {
      text('설명 보기', RIGHT, rowY + 10.3, { size: 10, color: '#1D5FB0', align: 'right' });
      const w = pdf.getTextWidth('설명 보기');
      pdf.setDrawColor('#1D5FB0');
      pdf.setLineWidth(0.2);
      pdf.line(RIGHT - w, rowY + 11.1, RIGHT, rowY + 11.1);
      pdf.link(RIGHT - w - 1, rowY + 6.3, w + 2, 6, { url: `${SITE}#/learn/${g.termId}` });
    }
    rowY += 14;
  });
  y += areaHeight + 10;

  // 값이 오르내리는 돈
  const moving = groups.filter((g) => g.moves).reduce((sum, g) => sum + g.share, 0);
  need(34);
  heading('값이 크게 바뀔 수 있는 돈은 얼마인가요?');
  pdf.setFillColor('#E9E1D9');
  pdf.rect(LEFT, y, WIDTH, 7, 'F');
  if (moving > 0) {
    pdf.setFillColor('#8A4B1F');
    pdf.rect(LEFT, y, (WIDTH * moving) / 100, 7, 'F');
  }
  text(`값이 크게 바뀔 수 있어요 ${percent(moving)}`, LEFT, y + 13, { bold: true });
  text(`비교적 덜 바뀌어요 ${percent(100 - moving)}`, RIGHT, y + 13, { color: SUB, align: 'right' });
  text('주식, ETF, 달러, 기타를 더한 비율이에요. 이 비율이 높으면 크게 늘 수도, 크게 줄 수도 있어요.',
    LEFT, y + 19, { size: 10, color: SUB });
  y += 33;

  // 자산 목록
  const tableHead = () => {
    text('종류', LEFT + 2, y, { size: 10, color: SUB });
    text('이름', LEFT + 26, y, { size: 10, color: SUB });
    text('금액', RIGHT - 26, y, { size: 10, color: SUB, align: 'right' });
    text('비율', RIGHT - 2, y, { size: 10, color: SUB, align: 'right' });
    y += 2.5;
    rule(y);
  };
  need(30);
  heading('내가 적은 자산');
  tableHead();
  rows.forEach((a) => {
    if (y + 8 > BOTTOM) {
      newPage();
      tableHead();
    }
    text(a.type, LEFT + 2, y + 5.6, { bold: true });
    text(fit(clean(a.name) || '이름 없음', 78, 11), LEFT + 26, y + 5.6);
    text(won(a.amount), RIGHT - 26, y + 5.6, { align: 'right' });
    text(percent((a.amount / total) * 100), RIGHT - 2, y + 5.6, { align: 'right' });
    y += 8;
    rule(y);
  });
  y += 12;

  // 10년 뒤
  need(34);
  heading('10년 뒤에는 얼마가 될까요?');
  const gap = 4;
  const third = (WIDTH - gap * 2) / 3;
  [['그대로 두면', 0], ['매년 2%씩 늘면', 0.02], ['매년 5%씩 늘면', 0.05]].forEach(([label, rate], i) => {
    const x = LEFT + i * (third + gap);
    box(x, y, third, 18, CREAM);
    text(label, x + 5, y + 6.5, { size: 10, color: SUB });
    text(easyFuture(total * (1 + rate) ** 10), x + 5, y + 13.5, { size: 13, bold: true });
  });
  text('세금과 물가는 넣지 않고 계산한 예시예요. 실제로는 돈이 줄어들 수도 있어요.', LEFT, y + 24, { size: 10, color: SUB });

  // 상담용 메모
  if (memo) {
    newPage();
    text('은행이나 증권사에서 보여주세요', LEFT, 26, { size: 20, bold: true });
    box(LEFT, 34, WIDTH, 40, CREAM);
    text('저는 청각장애가 있습니다.', LEFT + 8, 49, { size: 18, bold: true });
    text('말 대신 글로 적어서 설명해 주세요.', LEFT + 8, 62, { size: 18, bold: true });
    y = 90;
    heading('가입하기 전에 물어볼 것');
    y += 2;
    ['원금을 잃을 수 있나요?', '중간에 돈을 찾으면 손해가 있나요?', '수수료와 세금은 얼마인가요?',
      '예금자 보호를 받나요?', '설명한 내용을 글로 받을 수 있나요?'].forEach((q) => {
      pdf.setDrawColor(SUB);
      pdf.setLineWidth(0.4);
      pdf.roundedRect(LEFT, y - 3.6, 5, 5, 0.8, 0.8, 'S');
      text(q, LEFT + 9, y + 0.4, { size: 13 });
      y += 11;
    });
    y += 8;
    heading('적는 곳');
    for (y += 6; y < BOTTOM; y += 12) rule(y);
  }

  const pages = pdf.getNumberOfPages();
  for (let p = 1; p <= pages; p += 1) {
    pdf.setPage(p);
    text('공부를 돕는 자료예요. 투자를 권하지 않아요.', LEFT, 288, { size: 9, color: SUB });
    text(`${p} / ${pages}`, RIGHT, 288, { size: 9, color: SUB, align: 'right' });
  }

  const ymd = [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  return { pdf, fileName: `보이는금융_내자산_${ymd}.pdf` };
}
