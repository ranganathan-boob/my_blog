// 최신 뉴스(2026년 6월) 기반 블로그 글 10개를 Supabase에 넣는 시드 스크립트.
// 실행: node --env-file=.env.local scripts/seed.mjs
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

const posts = [
  {
    slug: "claude-opus-4-8-anthropic",
    category: "AI",
    title: "Anthropic, Claude Opus 4.8 공개… 세계 최고 가치 AI 스타트업 등극",
    excerpt:
      "Anthropic이 SWE-bench 88.6%를 기록한 Claude Opus 4.8을 내놓고, 650억 달러 투자 유치로 기업가치 9,650억 달러에 올라섰습니다.",
    content: `# Anthropic, Claude Opus 4.8 공개

2026년 6월, **Anthropic**이 새 플래그십 모델 **Claude Opus 4.8**을 공개했습니다. 코딩 능력의 사실상 표준 지표인 **SWE-bench Verified에서 88.6%**를 기록하며, 한 작업을 여러 하위 에이전트가 동시에 처리하는 **병렬 서브에이전트 워크플로우**와 약 **2.5배 빠른 fast 모드**를 함께 선보였습니다.

## 무엇이 달라졌나

- **SWE-bench Verified 88.6%** — 실제 코드 수정 과제 정확도
- **병렬 서브에이전트** — 큰 작업을 쪼개 동시에 처리
- **fast 모드** — 모델을 낮추지 않고 출력 속도만 약 2.5배

곧 **Claude Sonnet 4.8**도 이어질 것이라는 관측이 나옵니다.

## 사상 최대 몸값

> Anthropic은 650억 달러 규모의 시리즈 H를 마감하며 **기업가치 9,650억 달러**로 세계에서 가장 비싼 AI 스타트업이 되었습니다.

한편 **Microsoft**는 OpenAI 구조에 의존하지 않고 자체 개발한 **MAI 모델군**(추론 모델 *MAI-Thinking-1* 포함)을 발표하며 독자 노선을 분명히 했습니다.

업계의 화두는 화려한 데모에서 **실제 업무를 끝까지 수행하는 에이전트**로 옮겨가고 있습니다.

### 출처
- [Latest AI News — crescendo.ai](https://www.crescendo.ai/news/latest-ai-news-and-updates)
- [AI Updates Today — llm-stats.com](https://llm-stats.com/llm-updates)`,
  },
  {
    slug: "ai-infra-investment-boom",
    category: "AI",
    title: "AI 인프라 투자 과열… 오라클 급락, 구글 800억 달러 조달",
    excerpt:
      "천문학적 AI 설비 투자에 시장이 흔들립니다. 오라클 주가가 급락하고, 구글은 인프라 확충을 위해 800억 달러 증자에 나섰습니다.",
    content: `# AI 투자, 어디까지 갈까

AI 모델 경쟁이 곧바로 **인프라 군비 경쟁**으로 번지고 있습니다. 데이터센터·반도체·전력에 들어가는 돈이 기업 실적과 주가를 좌우하는 변수로 떠올랐습니다.

## 시장의 경고음

- **오라클(Oracle)** 주가는 치솟는 AI 지출에 대한 우려로 **급락**했습니다.
- **구글(Google)**은 AI 인프라 확충을 위해 **800억 달러** 규모의 증자에 나섰습니다.
- **JPMorgan**은 AI 투자를 '실험적 R&D'에서 '핵심 인프라'로 재분류하고, 2026년 기술 예산을 약 **198억 달러**로 잡았습니다.

## 숫자로 보는 쏠림

| 지표 | 내용 |
| --- | --- |
| 1분기 기술섹터 이익 성장 | **54.3%** |
| 엔비디아·마이크론 제외 시 | 30.1%로 하락 |
| 데이터센터 전력 소비(2025) | 약 **448 TWh** |

소수의 'AI 수혜주'를 빼면 성장률이 확 꺾인다는 점은, 이 호황이 얼마나 **편중**돼 있는지를 보여줍니다.

### 출처
- [Oracle shares plunge — Yahoo Finance](https://finance.yahoo.com/video/oracle-shares-plunge-soaring-ai-032211658.html)
- [AI News June 2026 — buildfastwithai.com](https://www.buildfastwithai.com/blogs/ai-news-today-june-8-2026)`,
  },
  {
    slug: "us-iran-middle-east-tension",
    category: "국제",
    title: "다시 고조되는 중동… 미국-이란 충돌에 전운",
    excerpt:
      "미국이 이틀 연속 이란 공습에 나서고 이스라엘도 가세하면서, 4월 휴전 이후 잠잠하던 중동에 다시 전운이 감돕니다.",
    content: `# 중동, 다시 위태로워지다

2026년 6월, **미국이 이틀 연속으로 이란에 공습**을 단행하면서 중동 긴장이 가파르게 치솟았습니다. 4월 7일 휴전 이후 처음으로 **이스라엘 공군**도 이란 중·서부 군사시설을 타격하며 가세했습니다.

## 왜 중요한가

- **전면전 우려** — 보복이 보복을 부르는 악순환 위험
- **유가 충격** — 브렌트유가 한때 배럴당 119달러를 넘었다가, 불안정한 휴전으로 다시 후퇴
- **세계 경제** — 에너지·물류 비용을 통해 물가로 전이

> 트럼프 대통령이 "이란과의 협상이 너무 오래 걸린다"며 추가 공격을 시사하자, 글로벌 증시가 출렁였습니다.

원유 대부분을 수입하는 한국에도 **주유비·전기·가스요금·수입물가**로 파급될 수 있는 사안이라 예의주시가 필요합니다.

### 출처
- [Portal:Current events — Wikipedia](https://en.wikipedia.org/wiki/Portal:Current_events/2026_June_8)
- [World News — NPR](https://www.npr.org/sections/world/)`,
  },
  {
    slug: "world-cup-2026-kickoff",
    category: "스포츠",
    title: "역대 최대 규모, 2026 북중미 월드컵 개막",
    excerpt:
      "미국·멕시코·캐나다 3개국이 공동 개최하는 사상 최대 규모의 월드컵이 막을 올렸습니다. 48개국, 104경기의 대장정이 시작됐습니다.",
    content: `# 48개국의 축제, 막이 오르다

**2026 FIFA 월드컵**이 6월 11일 멕시코시티에서 **멕시코 vs 남아프리카공화국** 개막전으로 시작됐습니다. 미국·멕시코·캐나다 **3개국 공동 개최**, **48개국 104경기**로 역사상 가장 큰 규모입니다.

## 첫날 풍경

- 개최국 **멕시코**가 남아공을 꺾으며 산뜻하게 출발
- 이튿날 **미국 vs 파라과이**로 열기 점화
- 조가 8개에서 **12개**로 늘며, 예년 같은 '죽음의 조'는 찾기 어려워진 구도

## 관전 포인트

> 디펜딩 챔피언 **아르헨티나**는 평가전 2연속 무실점으로 순항했고, 부상이 걱정됐던 **리오넬 메시**도 교체 출전 직후 페널티킥을 성공시켰습니다.

티켓 가격, 심판 입국 거부 등 장외 논란도 있었지만, 6주간 16개 도시를 달굴 축제가 본격적으로 시작됐습니다.

### 출처
- [World Cup 2026 today — ESPN](https://www.espn.com/soccer/story/_/id/49026257/world-cup-2026-today-blog-11-06-2026-live-updates-news-fixtures-schedule-results-england-costa-rica)
- [News — FIFA](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/news)`,
  },
  {
    slug: "us-stock-market-inflation-2026",
    category: "경제",
    title: "美 증시 급락… 인플레이션·유가에 다시 긴장",
    excerpt:
      "다우지수가 하루 950포인트 넘게 빠지고, 5월 생산자물가가 6.5%까지 치솟으면서 인플레이션 우려가 시장을 다시 짓눌렀습니다.",
    content: `# 시장을 짓누른 두 단어: 물가와 유가

2026년 6월 10일, 뉴욕 증시가 큰 폭으로 밀렸습니다. **다우지수 -953p(-1.87%)**, **S&P500 -1.62%**, **나스닥 -1.98%**로 일제히 하락했습니다.

## 인플레이션 재점화

- 5월 **생산자물가(PPI)**가 전월 대비 **+1.1%**, 연율 **+6.5%**
- 2022년 말 이후 가장 빠른 도매물가 상승세
- 중동발 **유가 불안**이 물가 부담을 키웠다가, 불안정한 휴전으로 일부 진정

## 채권의 경고

> 10년물 국채 금리가 S&P500의 **이익수익률(earnings yield)**을 앞지른 폭이 2002년 초(닷컴 붕괴 말기) 이후 가장 컸습니다. "더 적은 위험에 더 큰 수익"을 주는 채권이 주식의 매력을 갉아먹고 있다는 신호입니다.

실적은 좋았지만(1분기 이익 +28.6%), **소수 빅테크에 쏠린 성장**이라는 점이 시장의 불안 요인으로 남아 있습니다.

### 출처
- [Stock market news for June 10, 2026 — CNBC](https://www.cnbc.com/2026/06/09/stock-market-today-live-updates.html)
- [Market Commentary June 2026 — James Investment](https://www.jamesinvestment.com/market-commentary/june-2026/)`,
  },
  {
    slug: "korea-local-election-2026",
    category: "사회",
    title: "2026 지방선거와 고유가… 한국 경제의 6월",
    excerpt:
      "6월 3일 전국 지방선거가 치러진 가운데, 고유가와 환율이 수입물가를 밀어올리며 금리·물가에 대한 시장의 긴장이 이어지고 있습니다.",
    content: `# 선거와 물가가 함께 온 6월

2026년 6월, 한국은 **정치와 경제**가 동시에 분주했습니다.

## 정치: 전국 지방선거

- **6월 3일** 2026 전국동시지방선거 본투표 실시
- 광역·기초단체장과 지방의회를 새로 뽑는 큰 선거

## 경제: 다시 고개 든 물가 부담

- 중동 긴장으로 **브렌트유가 배럴당 100달러**에 근접
- 원유 대부분을 수입하는 한국은 **주유비·전기·가스·물류비·수입물가**로 직결
- 시장은 한국은행의 **금리 인상 가능성**을 더 크게 반영

## 가계·대출 규제

> 개인사업자대출을 받아 주택 구입·부동산 투자에 쓰는 편법을 막기 위해, 자금 사용처 **사후점검 기준이 1억 원에서 5,000만 원으로** 강화돼 6월 30일부터 시행됩니다.

OECD의 6월 경제전망, 5월 소비자물가 동향 발표도 이어지며 거시 지표에 관심이 쏠렸습니다.

### 출처
- [금융·경제 주요 기사 모음 — 뱅크몰](https://www.bank-mall.co.kr/plus/blog/12673)
- [2026 지방선거 생중계 — KBS](https://www.youtube.com/watch?v=uxEvaHT-Oos)`,
  },
  {
    slug: "jwst-black-hole-star-artemis",
    category: "과학",
    title: "제임스웹의 '블랙홀 별', 그리고 아르테미스 III 크루",
    excerpt:
      "제임스웹 우주망원경이 가스 고치에 싸인 초대질량 블랙홀의 강력한 증거를 포착했고, NASA는 2027년 달 착륙 임무 아르테미스 III의 승무원을 선정했습니다.",
    content: `# 우주가 보내온 두 가지 소식

## ① '블랙홀 별'의 강력한 증거

제임스웹 우주망원경(**JWST**)이 천체 **GLIMPSE-17775**를 관측해, 부분 전리 가스의 **빽빽한 고치(cocoon)에 둘러싸인 초대질량 블랙홀**이라는 해석을 뒷받침하는 여러 증거를 찾았습니다. 이른바 **'블랙홀 별(black hole star)'** 시나리오로, 초기 우주의 블랙홀 형성을 이해하는 단서가 될 수 있습니다.

## ② 아르테미스 III, 승무원 확정

> NASA는 **2027년 달 착륙**을 목표로 한 **아르테미스 III** 임무의 승무원을 선정했습니다. 오리온(Orion) 우주선으로 발사돼 전례 없는 도킹을 수행하는, 유인 달 탐사의 미래를 시험하는 고난도 임무입니다.

## 덤: 외계행성의 낮과 밤

JWST는 작열하는 외계행성 **WASP-121 b**의 **새벽과 황혼**이 극적으로 다르다는 사실도 드러냈습니다. 영원한 낮 쪽의 열을 사나운 바람이 실어 나르고 있었습니다.

### 출처
- [NASA Webb Finds Evidence for 'Black Hole Stars' — NASA](https://science.nasa.gov/missions/webb/nasa-webb-finds-strongest-evidence-yet-for-black-hole-stars/)
- [2026 News Releases — NASA](https://www.nasa.gov/2026-news-releases/)`,
  },
  {
    slug: "medical-breakthrough-2026",
    category: "의학",
    title: "의학의 도약: 췌장암 신약부터 AI 설계 백신까지",
    excerpt:
      "췌장암 환자의 생존 기간을 두 배로 늘린 신약, 단 한 번 주입으로 콜레스테롤을 낮추는 유전자 편집, 그리고 AI가 설계한 범용 코로나 백신까지.",
    content: `# 2026년, 의학이 맞은 '돌파의 순간'

올해 의학계는 유난히 굵직한 성과가 쏟아졌습니다.

## 암 치료의 진전

- **췌장암 신약 daraxonrasib** — 대부분의 췌장암을 유발하는 **KRAS 변이**를 표적, 후기 임상에서 표준 항암화학요법 대비 **생존 기간 2배**
- **다발골수종** 표적 신약(일라이릴리 인수) — 초기 임상에서 **100% 반응률**
- 스탠퍼드 연구진, **자연살해(NK)세포**의 항암 능력을 끌어올리는 방법 발견

## 심장·대사 질환

- **단 한 번의 유전자 편집 주입**으로 콜레스테롤을 영구적으로 낮출 가능성(초기 임상)
- **GLP-1 계열 약물**을 복용한 여성에서 유방암 발생 위험이 약 **30% 감소**

## AI가 설계한 백신

> 사람을 대상으로 한 임상에서, **AI가 설계한 범용 코로나바이러스 백신**이 처음으로 **안전하고 내약성이 좋다**는 결과를 얻었습니다.

치료가 '관리'를 넘어 '완치'를 말하기 시작한 한 달이었습니다.

### 출처
- [Innovation in medicine — Axios](https://www.axios.com/2026/06/05/medical-innovations-cures-lifespan)
- [Pancreatic cancer drug daraxonrasib — UCHealth](https://www.uchealth.org/today/new-pancreatic-cancer-drug-daraxonrasib/)`,
  },
  {
    slug: "world-environment-day-2026",
    category: "환경",
    title: "세계 환경의 날 2026… '11년 연속 가장 더운 해'의 경고",
    excerpt:
      "지난 11년이 관측 사상 가장 더운 11년으로 기록된 가운데, 엘니뇨 복귀 경고와 1.5도 일시 초과 전망이 더 빠른 기후 행동을 촉구하고 있습니다.",
    content: `# 더워지는 지구, 빨라지는 시계

**6월 5일 세계 환경의 날(World Environment Day)**의 2026년 주제는 **긴급한 기후 행동**이었습니다. 공식 기념행사는 아제르바이잔에서 열렸습니다.

## 숫자가 말하는 위기

- **지난 11년 = 관측 사상 가장 더운 11년**
- 세계는 **1.5도 일시 초과(overshoot)** 국면으로 진입 중
- 폭염은 가장 치명적이고 **가장 빠르게 커지는** 기후 위협

## 엘니뇨, 다시 온다

> 세계기상기구(WMO)는 **엘니뇨**가 이르면 6월에 발생할 수 있으며, 6~8월 사이 발생 확률 **80%**, 최소 11월까지 지속될 확률 **90%**라고 경고했습니다.

## 한 가지 희망, 한 가지 책임

- **희망:** 최악 시나리오로 불리던 RCP 8.5(2100년까지 3.5~5.5도 상승)는 더 이상 현실적이지 않은 것으로 평가
- **책임:** UN 총회는 기후 위기 대응이 **국제법상 법적 의무**임을 확인하는 결의를 채택

데이터센터 전력 소비(2025년 약 448TWh)처럼, AI 시대의 새로운 에너지 수요도 함께 풀어야 할 숙제입니다.

### 출처
- [World Environment Day 2026 — UNEP](https://www.unep.org/news-and-stories/press-release/planet-swelters-world-environment-day-2026-focuses-urgent-climate)
- [This Week in Climate News — Earth.Org](https://earth.org/this-week-in-climate-news-june-2026-week-1/)`,
  },
  {
    slug: "space-science-roundup-2026",
    category: "과학",
    title: "타이탄의 메탄 얼음, 성간 분자, 그리고 달의 비밀",
    excerpt:
      "토성 위성 타이탄의 두꺼운 메탄 얼음층, 성간 물질에서 처음 발견된 4탄당, 달 운석이 품은 35억 년 전 충돌의 흔적까지 — 6월의 과학 한 묶음.",
    content: `# 6월의 우주·과학 한 묶음

큰 사건은 아니어도, 우주의 퍼즐을 한 조각씩 맞춰가는 발견들이 이어졌습니다.

## 🪐 타이탄의 숨은 껍질

토성의 위성 **타이탄(Titan)** 표면 아래에 **약 9km 두께의 메탄 함유 얼음층**이 있다는 사실이 밝혀졌습니다. 생명의 재료가 될 수 있는 화학의 무대가 더 두껍게 깔려 있는 셈입니다.

## 🍬 성간 물질의 '첫 4탄당'

성간 물질(ISM)에서 **최초의 4탄당(four-carbon sugar)**이 발견됐습니다. 지구 생명의 기원을 이해하는 또 하나의 단서입니다.

## 🌑 달이 간직한 35억 년 전 충돌

- 아프리카 사막에서 발견된 **달 운석**에서, **35억 년 전 거대한 충돌 사건**의 증거가 나왔습니다. 지구·소행성대의 알려진 충돌 시점과 맞아떨어집니다.
- 일본 연구진은 위성 한 대에 실릴 만큼 **작은 X선 망원경**으로 **2년 안에 달 전체를 지도화**하는 기술을 내놨습니다.

> 작은 발견들이 모여, '달은 어디서 왔는가' 같은 큰 질문의 답에 다가갑니다.

### 출처
- [Universe Today](https://www.universetoday.com/)
- [Space & Time News — ScienceDaily](https://www.sciencedaily.com/news/space_time/)`,
  },
];

const { data, error } = await supabase
  .from("posts")
  .upsert(posts, { onConflict: "slug" })
  .select("slug, title");

if (error) {
  console.error("INSERT FAILED:", error.message);
  process.exit(1);
}

console.log(`OK: ${data.length}개 글 저장됨`);
for (const p of data) console.log(` - ${p.slug} : ${p.title}`);
