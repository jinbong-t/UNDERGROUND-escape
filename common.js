/* ===== THE UNDERGROUND 공통 모듈 (학생 앱·교사 대시보드 공용) ===== */

/* 1) Firebase 설정: 콘솔 > 프로젝트 설정 > 내 앱(웹)의 값을 붙여 넣으세요.
      apiKey가 비어 있으면 '체험 모드'로 실행됩니다(이 브라우저 안에서만 저장, 탭끼리 실시간 연동). */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAF2z9fJaR7kF1qwaPkG270pXJODWgG4DM",
  authDomain: "the-underground-9f482.firebaseapp.com",
  projectId: "the-underground-9f482",
  storageBucket: "the-underground-9f482.firebasestorage.app",
  messagingSenderId: "198200614414",
  appId: "1:198200614414:web:26a25e886b49963ccf665f"
};

const FB_VER = "10.12.2";
const APP_VER = "v1.1 · 2026.11.26";
const CREW = "WS교수학습법연구회";
const ROOM_SEC = 15 * 60;
const PIN_HASH = "2f3dea5d90e31119ea45fdb12146aef7e8ae9e3ed4ba379e80b902fc5dde3431";      // 대시보드 PIN
const TEACHER_CODE_HASH = "df8de6261d8fc1195a5d09bd180f5d5d599445a856f8f72bef83ac98c39c3e5a"; // 교사 확인 코드

const ROOM_NAMES = { 1: "사건 진술 모순 분석실", 2: "무전 감청실", 3: "지하 기초 감식실", 4: "중앙 기계실", 5: "잔류 성분 분석실", 6: "100년사 아카이브실" };
const ROOM_SUBJ = { 1: "국어", 2: "영어", 3: "과학", 4: "기술", 5: "가정", 6: "역사" };
const RN = r => `${ROOM_NAMES[r]}(${ROOM_SUBJ[r]})`;   // 학생 이동 안내용: 방 이름 + 과목

/* 2) 기본 설정값 (정답 원문 없음, 해시만). 교사 대시보드 [설정]에서 바꿀 수 있습니다. */
const DEFAULT_CONFIG = {
  version: 6,
  introVideo: "intro.mp4",   // 웹앱과 같은 폴더의 영상 파일 또는 YouTube 링크
  endingVideo: "ending.mp4",
  // 방 안에서 학생이 여는 전용 웹앱 주소 (비워 두면 버튼이 안 보임 · 교사 대시보드 [설정]에서 입력)
  app1: "https://script.google.com/macros/s/AKfycbzb5FyJ-VocEBs2MO2WLKHHiLOI6dcnykFx8WDbbvJltn3av3nsJbOIkcRVK0ITy5PDOA/exec", app2: "", app3: "", app4: "", app5: "https://jinbong-t.github.io/csi-gajeong/?ar=1", app6: "",   // 엔딩(범인 자백) 영상
  rooms: {
    1: { keypad: "num", wrongLock: 10, codes: [{ id: "main", label: "비밀번호", main: true, len: 8, hash: "ced3c0730637a131ff44cf5021a5474008add6585a75b6990586e26a5033be5d" }],
         missions: [{ name: "CH.1 · 올바른 접속어를 찾아라", h1: "", h2: "" }, { name: "CH.2 · 올바른 단어를 찾아라", h1: "", h2: "" }] },
    2: { keypad: "alpha", codes: [
           { id: "exit", label: "출구 코드", main: false, len: 4, alpha: true, hash: "61bc54ecda84e085010249d1fc3b9513b8fdcacfa13c8354a62a91e2afc59b41", popup: { title: "다음 단계는 앱이 아니라 <책 상자>!", body: "MISSION 02-2 · 지워진 유훈을 복원하라\n3자리 번호는 이 태블릿이 아니라\n책상 위 <책 상자 번호키>에 직접 돌려서 여세요.\n상자를 열면 두 미션의 답을 이어 붙인 최종 코드를 이 단말기에 입력합니다." }, okMsg: "출구 코드 해독 완료! 선생님께 다음 미션 상자를 받으세요.", reveal: "MISSION 02-2 · 지워진 유훈을 복원하라\n(유훈: 초대 교장이 세상을 떠나며 남긴 마지막 당부)\n3자리 보안 해제 번호는 앱이 아니라 <책 상자 번호키>에 직접 입력합니다.\n상자를 연 뒤, 두 미션의 답을 이어 붙여 최종 코드를 이 단말기에 입력하세요." },
           { id: "main", label: "최종 코드", main: true, len: 7, alpha: true, hash: "d7ed44fd75ddcaaae71327aad0ecf85acc553d20888ade1dee1743f94f08c480" }],
         missions: [
           { name: "단계 1 · 출구 코드를 밝혀라", h1: "범인이 음성 메모에서 또박또박 발음한 4개의 영단어를 먼저 받아적어 보세요. 포네틱 알파벳은 각 단어 전체가 아니라 ‘맨 앞 글자’에 진짜 암호가 숨겨져 있습니다.", h2: "받아적은 네 단어의 첫 알파벳만 순서대로 떼어내어 합쳐보세요. 첫 번째 단어는 LIMA.. 총 4글자의 알파벳 코드가 완성됩니다." },
           { name: "단계 2 · 지워진 유훈을 복원하라", h1: "빈칸 앞 문장에 등장하는 인물인 ‘a brave woman(한 용감한 여성)’을 받아주는 3글자 영단어를 찾아보세요. 우리말 해석의 ‘그녀의’에 해당하는 소유격 단어입니다.", h2: "복원한 영단어 H - E - R을 알파벳 순서(A=1, B=2 ... Z=26)로 바꾼 뒤, 두 자리 숫자가 나오면 십의 자리는 버리고 일의 자리 숫자만 남기세요. (예: 18번째 알파벳이라면 8만 입력합니다.)" },
           { name: "단계 1+2 · 최종 코드", h1: "최종 정답은 숫자가 아닌 총 7글자의 영단어입니다. [미션 1]에서 해독한 4글자 알파벳 코드와 [미션 2]에서 복원한 3글자 영단어를 순서대로 이어 붙여 보세요. (숫자 8-5-8이 아닌 복원한 영어 단어 자체를 사용합니다.)", h2: "[미션 1의 결과(LEAT)] + [미션 2의 단어(HER)]를 한 단어로 합치면 ‘가죽’이라는 뜻의 영단어가 완성됩니다." }] },
    3: { keypad: "num", codes: [{ id: "main", label: "최종 코드", main: true, len: 3, hash: "fcb94084e26980530d11af54a7fe4243e8275e1edb8d4abde66e07046a7a2633" }],
         missions: [
           { name: "단계 1 · 신발장 주변", h1: "사진만 보지 말고 벽을 보세요. 신발장 옆 안내판에 비슷한 그림이 있어요.", h2: "안내판 그림 중 사진과 같은 무늬는 파도무늬예요. 사진에서 이어진 물결선은 4줄이에요." },
           { name: "단계 2 · 받은 물품", h1: "쓸모를 모르는 종이카드가 있나요? 안내판에서 크기가 같은 곳을 찾아보세요.", h2: "카드의 잘린 모서리를 안내판 “그림 7” 왼쪽 위에 맞추면 “파도무늬는 모두 몇 개?”가 보여요. 교실의 파도무늬 스티커는 6개예요." },
           { name: "단계 3 · 수상한 흔적", h1: "다른 스티커들도 안내판 그림과 하나씩 비교해 보세요.", h2: "안내판에 없는 소용돌이무늬의 한가운데를 자세히 보세요. 숨은 숫자는 9예요. 최종 코드는 4-6-9입니다." }] },
    4: { keypad: "alpha", codes: [
           { id: "switch", label: "6구 스위치 코드", main: false, len: 6, alpha: false, ui: "4sub", hash: "3c443e92f1095a1b2df9b10fcf23c7329cee0302ffc615d0de77b961276bcf99", okMsg: "메인 서버 전원 복구! 모니터에 손상된 패킷이 떴습니다.", revealMono: true,
             reveal: "SERVER REBOOT … OK\n손상된 데이터 패킷 6줄 [순번 3bit | 데이터 8bit]\n─────────────────────\n100 | 01010010\n010 | 01000101\n110 | 01010100\n001 | 01010011\n101 | 01000101\n011 | 01000011\n─────────────────────\n순번대로 정렬하고, 벽면의 아스키코드표로 해독하라." },
           { id: "main", label: "접근 로그 암호", main: true, len: 6, alpha: true, hash: "73e6ec1a886f25f5f99dd4dbe4e058874ecaa8a46e6afd025f92f945769e57b2" }],
         missions: [
           { name: "단계 1 · 6구 비상 배전반 복구", h1: "한 가지 색 종이(빨강·파랑)로 먼저 스위치 이름을 찾고, 두 가지 색이 반반 섞인 종이는 겹치는 색깔을 힌트 삼아 나머지 스위치 이름까지 짝지어 봐!", h2: "빨강(PWR)은 무조건 ON, 파랑(ISO)은 무조건 OFF로 먼저 맞춰 두고, 이 두 스위치의 상태를 기준으로 노랑 ➔ 초록 ➔ 보라 ➔ 주황 순서대로 조건에 맞게 하나씩 정해보면 바로 풀릴 거야!" },
           { name: "단계 2 · 전산망 로그 복구", h1: "왼쪽의 3비트(3자리 이진수)가 데이터를 정렬할 '번호표', 즉 순서야!", h2: "1번(001)부터 6번(110)까지 순서대로 정렬한 오른쪽 8자리 이진수를 벽의 아스키코드표에서 찾아 알파벳 6글자 단어를 완성해보자!" }] },
    5: { keypad: "num", codes: [{ id: "main", label: "최종 코드", main: true, len: 4, hash: "dba27064f1e5e0bf0c317668f70afd0acba333d089eaabd64b3a50ffeeeccd88" }],
         note: "단계 1(얼룩)·단계 2(보존함)는 가정실 단말기에서 풀었어요. 이 화면에는 단계 3 · 침입자가 마신 음료의 최종 코드(4자리)만 입력하세요.",
         missions: [
           { name: "단계 3 · 침입자가 마신 음료", h1: "두 조건을 모두 통과하는 표본은 2개예요. 통과한 카드에는 숨은 숫자(2자리)가 있으니 카드를 자세히 살펴보세요.", h2: "통과한 두 카드의 로고 글자에서 색이 살짝 다른 선만 이어 보세요. 카드 번호가 작은 표본의 숫자를 앞에, 큰 표본의 숫자를 뒤에 붙이면 4자리예요. 예) ②번 카드 숫자 + ⑤번 카드 숫자" }] },
    6: { keypad: "num", codes: [
           { id: "years", label: "사건 연도 배열", main: false, len: 20, ui: "6years",
             hash: "cac3b28af225a599c556ab34112f68445a650b17d44618d5fb041feda393318e", okMsg: "연혁표 복원 완료! 수사 기록지의 규칙대로 금고통 비밀번호를 구하세요.",
             reveal: "복원된 연혁표 하단에 희미한 글씨가 떠오른다.\n「이웃한 두 연도의 차이를 구하고, 각 차이의 일의 자리 숫자를 차례로 이어라. 그것이 금고통 비밀번호다.」\n금고통을 연 비밀번호를 이 단말기에도 입력하라." },
           { id: "box", label: "금고통 비밀번호", main: false, len: 4, ui: "6sub", hash: "f5cfc511c9a1f987f7aab9e533de993213318e32fb9611e9c05b73a9cbd2abf3", okMsg: "금고통이 열렸다! 안에서 한자 카드가 나왔습니다.",
             reveal: "금고통 속 한자 카드 — 信 · 義 · 敬 · 愛 (신·의·경·애)\n카드 뒷면: 각 글자의 획수와 각 글자 순서를 더하세요. 그리고 더한 숫자의 일의 자리가 비밀번호입니다." },
           { id: "main", label: "최종 코드", main: true, len: 4, hash: "7efd24f0eda67c5d283c11e039b3c8aa0efba571b251095ec6f479756b3a5e76" }],
         missions: [
           { name: "단계 1 · 뒤섞인 시간의 기록, 100년사 복원", h1: "학교 연혁표에 대한 힌트입니다. 각 사건은 우리나라에서 중요한 사건과 연관되어 있어요. 학교 설립 기록은 졸업기록(1931)에서 수업 연한(5)을 빼면 알 수 있지요. 교육 방침 변경 기록은 우리가 광복(1945)하면서 우리말 사용이 가능하게 되었지요.", h2: "학교 연혁표에 대한 힌트입니다. 학교 설립 기록(1926), 교육 방침 변경 기록(1945), 수업 중단 기록(1950), 학생 일기 기록(1960), 학교 기념 행사 기록(1988)입니다. 각 일제 강점기, 광복, 한국전쟁, 4.19혁명, 1988 서울올림픽과 관련된 내용이었습니다. (1945-1926) 19, (1950-1945) 5, (1960-1950) 10, (1988-1960) 28 => 각 일의 자리의 숫자를 금고에 입력하세요." },
           { name: "단계 2 · 글자에 봉인된 비밀", h1: "교실 벽면을 살펴보세요. 첫번째 글자는 신(9획)입니다.", h2: "(신) 9획, (의) 13획, (경) 13획, (애) 13획입니다." }] }
  },
  finalHash: "145b91a35d4a4bb9325a84f66b9d9408e5c2f6d2331c9feb93a46e59c537094c",
    rotation: (() => {   // 기획서 5-1: 반별 고정 경로, 한 반의 5모둠은 같은 방에서 동시 진행 (1반=A, 2반=B, 3반=C, 4반=D)
    const R = { 1: [6, 5, 4, 3, 1, 2], 2: [2, 6, 5, 4, 3, 1], 3: [3, 1, 2, 6, 5, 4], 4: [1, 2, 6, 5, 4, 3] };   // 12/5 최신 동선(시계 방향 역사→가정→기술→과학→국어→영어): A반 역사 · B반 영어 · C반 과학 · D반 국어 출발
    const r = {}; for (let cl = 1; cl <= 4; cl++) { r[cl] = {}; for (let g = 1; g <= 5; g++) r[cl][g] = R[cl].slice(); } return r; })()
};

const SUSPECTS = [
  { k: "A", code: "Silent K", role: "교장선생님", h: "176cm", shoe: "정장 구두 260mm", wear: "명품 가죽 서류 가방", drink: "블랙커피 (카페인 40mg, 당 0g)", pen: "블루블랙 만년필", map: "모름", motive: "학교 운영 자금의 부족을 메워야 하는 사정", locker: "4102" },
  { k: "B", code: "Static S", role: "과학 선생님", h: "180cm", shoe: "안전화 270mm", wear: "라텍스 장갑", drink: "에너지음료 (카페인 32mg, 당 11g)", pen: "검정 볼펜", map: "모름", motive: "서고 지하 환경을 직접 조사하려는 관심", locker: "5870" },
  { k: "C", code: "Iron J", role: "관리실 주무관님", h: "175cm", shoe: "작업화 270mm", wear: "면목장갑", drink: "둥글레차 (카페인 0, 당 0)", pen: "연필", map: "숙지", motive: "야간 순찰 중 이상 징후를 확인하려는 목적", locker: "2391" },
  { k: "D", code: "Phantom P", role: "행정실장님", h: "171cm", shoe: "단화 255mm", wear: "맨손 · 가죽 장부 커버", drink: "아메리카노 (카페인 40mg, 당 0g)", pen: "파란 수성펜", map: "모름", motive: "서고 기록과 회계 기록을 대조해 장부를 공개하려는 목적", locker: "6648" },
  { k: "E", code: "Mirage X", role: "공사 현장소장님", h: "178cm", shoe: "작업화 270mm", wear: "빨간 코팅 목장갑 · 빈티지 갈색 가죽 자켓", drink: "이온음료 (카페인 0, 당 6g)", pen: "빨간 유성 매직", map: "숙지", motive: "공사 자금 부족을 해결해야 하는 사정", locker: "7305" },
  { k: "F", code: "Lunar L", role: "국어 선생님", h: "175cm", shoe: "스니커즈 265mm", wear: "양가죽 장갑", drink: "녹차 (카페인 12mg, 당 0)", pen: "버건디 수성 만년필", map: "모름", motive: "개인적인 금전 사정으로 큰돈이 필요한 상황", locker: "8267" }
];

const SUSPECT_IMG = {A: "suspect_A.jpg", B: "suspect_B.jpg", C: "suspect_C.jpg", D: "suspect_D.jpg", E: "suspect_E.jpg", F: "suspect_F.jpg"};
/* ===== 유틸 ===== */
const LS = (() => { const mem = {}; const w = st => ({ getItem: k => { try { return st.getItem(k); } catch (e) { return mem[k] ?? null; } }, setItem: (k, v) => { try { st.setItem(k, v); } catch (e) { mem[k] = String(v); } }, removeItem: k => { try { st.removeItem(k); } catch (e) { delete mem[k]; } } });
  let l, s; try { l = window.localStorage; s = window.sessionStorage; } catch (e) {} return { local: w(l || {}), session: w(s || {}) }; })();
const normCode = s => String(s || "").replace(/[\s\-]/g, "").toLowerCase();
async function sha256(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}
const hashCode = (scope, v) => sha256("UG26|" + scope + "|" + normCode(v));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const todayKey = () => { const d = new Date(); return String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0"); };
const teamIdOf = (cls, group, leader) => `${todayKey()}_${cls}_${group}_${String(leader).replace(/\s+/g, "")}`;
const ytId = u => { const m = String(u || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : ""; };
function mergeConfig(c) {
  if (!c || !c.rooms) return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  const out = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  const old = (c.version || 1) < DEFAULT_CONFIG.version;   // 활동지 개정 전 설정이면 코드·힌트는 새 기본값 사용
  Object.assign(out, c);
  if (!String(out.introVideo || "").trim()) out.introVideo = DEFAULT_CONFIG.introVideo;
  if (!String(out.endingVideo || "").trim()) out.endingVideo = DEFAULT_CONFIG.endingVideo;
  for (let r = 1; r <= 6; r++) if (out["app" + r] == null || (old && !String(out["app" + r]).trim())) out["app" + r] = DEFAULT_CONFIG["app" + r];
  if (!old && out.rooms && out.rooms[6]) for (const cd of out.rooms[6].codes || []) if (cd.id === "box" && cd.hash === "f9751ae6c7502261eeae96e7b5b142951296dcea86cafc11cf22a13cb6d9d807") cd.hash = "f5cfc511c9a1f987f7aab9e533de993213318e32fb9611e9c05b73a9cbd2abf3";   // 역사 목함 금고 정답은 9508 (12/9 확정 · 9502로 저장돼 있으면 되돌림)
  { const OLDROT = { 1: [6, 2, 1, 4, 5, 3], 2: [2, 3, 4, 5, 6, 1], 3: [3, 5, 6, 1, 4, 2], 4: [1, 6, 5, 2, 3, 4] };   // 동선 12/5 최신판 — 예전 기본 동선 그대로일 때만 바꿈
    if (!old && out.rotation) for (let cl = 1; cl <= 4; cl++) for (let g = 1; g <= 5; g++) { const cur = (out.rotation[cl] || {})[g]; if (cur && JSON.stringify(cur) === JSON.stringify(OLDROT[cl])) out.rotation[cl][g] = DEFAULT_CONFIG.rotation[cl][g].slice(); } }
  if (!old && out.rooms && out.rooms[6]) for (const cd of out.rooms[6].codes || []) if (cd.main && cd.hash === "74ad1dcb1dbb05a78f11fa7b6bc296a53b4b323cdca58822ca4f72f94e5770d7") cd.hash = "7efd24f0eda67c5d283c11e039b3c8aa0efba571b251095ec6f479756b3a5e76";   // 역사실 최종 코드 0567 → 9333 (선생님이 고친 힌트·다른 설정은 그대로 둠)
  if (!old && out.rooms && out.rooms[5]) for (const m of out.rooms[5].missions || []) {   // 가정실 단계 3 안내를 힌트로 옮김(12/5) — 기본 문구 그대로일 때만
    if (m.h1 === "영양정보의 기준(100mL당, 1캔당, 1회 제공량당, 총 내용량당)을 먼저 보세요. 모두 1mL당으로 바꿔야 비교할 수 있어요.") m.h1 = "두 조건을 모두 통과하는 표본은 2개예요. 통과한 카드에는 숨은 숫자(2자리)가 있으니 카드를 자세히 살펴보세요.";
    if (m.h2 === "당류 0g이면서 1mL당 카페인이 0.15mg보다 적은 표본은 2개예요. 두 카드 로고 글자에서 색이 살짝 다른 선만 이어 보세요.") m.h2 = "통과한 두 카드의 로고 글자에서 색이 살짝 다른 선만 이어 보세요. 카드 번호가 작은 표본의 숫자를 앞에, 큰 표본의 숫자를 뒤에 붙이면 4자리예요. 예) ②번 카드 숫자 + ⑤번 카드 숫자";
  }
  if (!old && out.rooms && out.rooms[6]) {   // 역사실 최종 활동지(12/4) 반영 — 기본 문구 그대로일 때만 바꿈
    for (const cd of out.rooms[6].codes || []) if (cd.okMsg === "연혁표 복원 완료! 금고통 비밀번호 규칙이 화면에 나타났습니다.") cd.okMsg = "연혁표 복원 완료! 수사 기록지의 규칙대로 금고통 비밀번호를 구하세요.";
    for (const m of out.rooms[6].missions || []) if (m.h1 === "교실 벽면을 살펴보세요. 신(9획)입니다. 신은 첫 번째 자리의 글자이기 때문에 9+1을 하면 됩니다.") m.h1 = "교실 벽면을 살펴보세요. 신(9획)입니다.";
  }
  if (!old && out.rooms && out.rooms[6]) { const ms = out.rooms[6].missions || [];   // 역사실 힌트 최종본(12/9) — 기본 문구 그대로일 때만 바꿈
    if (ms[0]) { if (ms[0].h1 === "한 가지 자료만으로 판단하지 마세요. 같은 구역에 놓인 기록들을 서로 비교해 보세요.") ms[0].h1 = "학교 연혁표에 대한 힌트입니다. 각 사건은 우리나라에서 중요한 사건과 연관되어 있어요. 학교 설립 기록은 졸업기록(1931)에서 수업 연한(5)을 빼면 알 수 있지요. 교육 방침 변경 기록은 우리가 광복(1945)하면서 우리말 사용이 가능하게 되었지요."; if (ms[0].h2 === "졸업 연도에서 수업 연한을 빼면 학교 설립 연도를 알 수 있어요. 나머지 기록은 광복(1945), 한국전쟁(1950), 4·19 혁명(1960), 서울 올림픽과 관련되어 있어요. 올림픽은 4년마다 개최해요. 바르셀로나 올림픽 연도와 비교하세요.") ms[0].h2 = "학교 연혁표에 대한 힌트입니다. 학교 설립 기록(1926), 교육 방침 변경 기록(1945), 수업 중단 기록(1950), 학생 일기 기록(1960), 학교 기념 행사 기록(1988)입니다. 각 일제 강점기, 광복, 한국전쟁, 4.19혁명, 1988 서울올림픽과 관련된 내용이었습니다. (1945-1926) 19, (1950-1945) 5, (1960-1950) 10, (1988-1960) 28 => 각 일의 자리의 숫자를 금고에 입력하세요."; }
    if (ms[1]) { if (ms[1].h1 === "교실 벽면을 살펴보세요. 신(9획)입니다." || ms[1].h1 === "교실 벽면을 살펴보세요. 신(9획)입니다. 신은 첫 번째 자리의 글자이기 때문에 9+1을 하면 됩니다.") ms[1].h1 = "교실 벽면을 살펴보세요. 첫번째 글자는 신(9획)입니다."; } }
  if (old) { out.rooms = JSON.parse(JSON.stringify(DEFAULT_CONFIG.rooms)); out.finalHash = DEFAULT_CONFIG.finalHash; out.rotation = JSON.parse(JSON.stringify(DEFAULT_CONFIG.rotation)); out.version = DEFAULT_CONFIG.version; }
  return out;
}

/* ===== 점수 계산 (events + team에서 매번 계산) ===== */
function computeScore(team, events, config) {
  const rooms = {}, man = (team && team.manual) || {};
  let sum = 0, unsolved = 0, done = 0, hints = 0, wrongs = 0;
  for (let r = 1; r <= 6; r++) {
    const ev = events.filter(e => e.room === r);
    const wrong = ev.filter(e => e.type === "wrong" && e.main).length;
    const h1 = ev.filter(e => e.type === "hint" && e.level === 1).length;
    const h2 = ev.filter(e => e.type === "hint" && e.level === 2).length;
    const st = (team.rooms && team.rooms[r] && team.rooms[r].status) || "";
    let score = null, un = false, dn = false;
    if (st === "timeout") { score = 50; un = true; dn = true; }
    else if (st === "solved") { score = Math.max(50, 100 - Math.min(2 * wrong, 20) - 5 * h1 - 10 * h2); dn = true; }
    const mv = man[r], manual = mv != null && mv !== "" && !isNaN(Number(mv));   // 교사가 직접 입력한 방 점수가 있으면 그 점수로 (12/11)
    if (manual) { score = Number(mv); un = false; dn = true; }
    if (un) unsolved++; if (dn) done++;
    if (score != null) sum += score;
    hints += h1 + h2; wrongs += wrong;
    rooms[r] = { status: st, wrong, h1, h2, score, manual };
  }
  const fw = events.filter(e => e.type === "wrong" && e.room === "final").length;
  let finalScore = 0, fail = false;
  if (team.finalResult === "success") finalScore = Math.max(50, 100 - 2 * fw);
  else if (team.finalResult === "fail") { finalScore = 50; fail = true; }
  const mf = man.final, finalManual = mf != null && mf !== "" && !isNaN(Number(mf));
  if (finalManual) { finalScore = Number(mf); fail = false; }
  const adj = Number(team.scoreAdjust || 0);
  const total = Math.min(700, sum + finalScore - (fail ? 150 : 0) + adj);   // 최종 점수는 700점을 넘지 않음
  let grade = "";
  if (team.finalResult || finalManual) grade = fail ? "수습 탐정" : (total >= 630 && unsolved === 0 ? "수석 탐정" : total >= 525 ? "정예 탐정" : "수습 탐정");
  return { rooms, sum, finalScore, fail, total, unsolved, done, hints, wrongs: wrongs + fw, grade, finalManual };
}

/* ===== 데이터 계층: Firebase 또는 체험 모드 ===== */
const DB = (() => {
  const live = !!FIREBASE_CONFIG.apiKey;
  let fb = null, db = null, offset = 0, uid = "";
  const TS = { __ts: true };
  const toPlain = v => {
    if (v && typeof v === "object") {
      if (typeof v.toMillis === "function") return v.toMillis();
      if (Array.isArray(v)) return v.map(toPlain);
      const o = {}; for (const k in v) o[k] = toPlain(v[k]); return o;
    }
    return v;
  };
  const toFb = v => {
    if (v && typeof v === "object") {
      if (v.__ts) return fb.serverTimestamp();
      if (v.__del) return fb.deleteField();
      if (Array.isArray(v)) return v.map(toFb);
      const o = {}; for (const k in v) o[k] = toFb(v[k]); return o;
    }
    return v;
  };

  /* --- 체험 모드 저장소 --- */
  const KEY = "ug_demo_store_v2";
  let bc = null; try { bc = ("BroadcastChannel" in window) ? new BroadcastChannel("ug_demo") : null; } catch (e) {}
  const subs = new Set();
  const load = () => { try { return JSON.parse(LS.local.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  const save = s => { LS.local.setItem(KEY, JSON.stringify(s)); bc && bc.postMessage(1); setTimeout(() => subs.forEach(f => f()), 0); };
  bc && (bc.onmessage = () => subs.forEach(f => f()));
  window.addEventListener("storage", e => { if (e.key === KEY) subs.forEach(f => f()); });
  const resolveTs = v => {
    if (v && typeof v === "object") {
      if (v.__ts) return Date.now();
      if (Array.isArray(v)) return v.map(resolveTs);
      const o = {}; for (const k in v) o[k] = resolveTs(v[k]); return o;
    }
    return v;
  };
  const setPath = (obj, dotted, val) => {
    const ks = dotted.split("."); let o = obj;
    for (let i = 0; i < ks.length - 1; i++) { if (typeof o[ks[i]] !== "object" || o[ks[i]] === null) o[ks[i]] = {}; o = o[ks[i]]; }
    if (val && val.__del) delete o[ks.at(-1)]; else o[ks.at(-1)] = val;
  };
  const deepMerge = (a, b) => { for (const k in b) { if (b[k] && typeof b[k] === "object" && !Array.isArray(b[k]) && !b[k].__del) { a[k] = deepMerge(a[k] && typeof a[k] === "object" ? a[k] : {}, b[k]); } else if (b[k] && b[k].__del) delete a[k]; else a[k] = b[k]; } return a; };
  const isChild = (p, col) => p.startsWith(col + "/") && p.slice(col.length + 1).split("/").length === 1;

  async function init() {
    if (!live) { uid = LS.local.getItem("ug_demo_uid") || ("demo-" + Math.random().toString(36).slice(2, 10)); LS.local.setItem("ug_demo_uid", uid); return "demo"; }
    const base = `https://www.gstatic.com/firebasejs/${FB_VER}/`;
    const [appM, fsM, auM] = await Promise.all([import(base + "firebase-app.js"), import(base + "firebase-firestore.js"), import(base + "firebase-auth.js")]);
    fb = { ...appM, ...fsM, ...auM };
    const app = fb.initializeApp(FIREBASE_CONFIG);
    try { db = fb.initializeFirestore(app, { localCache: fb.persistentLocalCache({ tabManager: fb.persistentMultipleTabManager() }) }); }
    catch (e) { db = fb.getFirestore(app); }
    const auth = fb.getAuth(app);
    const cred = await fb.signInAnonymously(auth);
    uid = cred.user.uid;
    try {
      const ref = fb.doc(db, "pings/" + uid);
      const t0 = Date.now();
      await fb.setDoc(ref, { t: fb.serverTimestamp() });
      const s = await fb.getDocFromServer(ref);
      const t1 = Date.now();
      offset = s.data().t.toMillis() - (t0 + t1) / 2;
    } catch (e) { offset = 0; }
    return "firebase";
  }
  const now = () => Date.now() + offset;

  async function get(path) {
    if (!live) { const s = load(); return s[path] ? JSON.parse(JSON.stringify(s[path])) : null; }
    const d = await fb.getDoc(fb.doc(db, path)); return d.exists() ? toPlain(d.data()) : null;
  }
  async function set(path, data, merge = false) {
    if (!live) { const s = load(); s[path] = merge && s[path] ? deepMerge(s[path], resolveTs(data)) : resolveTs(data); save(s); return; }
    await fb.setDoc(fb.doc(db, path), toFb(data), { merge });
  }
  async function update(path, patch) {   // patch keys may be dotted: "rooms.3.status"
    if (!live) { const s = load(); if (!s[path]) throw new Error("not-found"); for (const k in patch) setPath(s[path], k, resolveTs(patch[k])); save(s); return; }
    await fb.updateDoc(fb.doc(db, path), toFb(patch));
  }
  async function create(path, data) {    // 이미 있으면 false
    if (!live) { const s = load(); if (s[path]) return false; s[path] = resolveTs(data); save(s); return true; }
    try {
      return await fb.runTransaction(db, async tx => {
        const ref = fb.doc(db, path); const d = await tx.get(ref);
        if (d.exists()) return false; tx.set(ref, toFb(data)); return true;
      });
    } catch (e) { console.warn(e); return false; }
  }
  async function add(col, data) {
    if (!live) { const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); const s = load(); s[col + "/" + id] = resolveTs(data); save(s); return id; }
    const r = await fb.addDoc(fb.collection(db, col), toFb(data)); return r.id;
  }
  async function del(path) {
    if (!live) { const s = load(); delete s[path]; save(s); return; }
    await fb.deleteDoc(fb.doc(db, path));
  }
  async function listCol(col) {
    if (!live) { const s = load(); return Object.keys(s).filter(p => isChild(p, col)).map(p => ({ id: p.split("/").at(-1), ...s[p] })); }
    const q = await fb.getDocs(fb.collection(db, col)); return q.docs.map(d => ({ id: d.id, ...toPlain(d.data()) }));
  }
  async function tx(path, fn) {           // fn(current) → patch(merge) | null(취소)
    if (!live) { const s = load(); const cur = s[path] ? JSON.parse(JSON.stringify(s[path])) : null; const p = await fn(cur); if (p) { s[path] = deepMerge(cur || {}, resolveTs(p)); save(s); } return p; }
    let lastErr;
    for (let k = 0; k < 4; k++) {   // 학교 와이파이가 잠깐 끊겨도 다시 시도 (최대 4번)
      try {
        return await fb.runTransaction(db, async t => {
          const ref = fb.doc(db, path); const d = await t.get(ref);
          const p = await fn(d.exists() ? toPlain(d.data()) : null);
          if (p) t.set(ref, toFb(p), { merge: true });
          return p;
        });
      } catch (e) { lastErr = e; console.warn("tx retry", k + 1, e); await new Promise(r => setTimeout(r, 700 * (k + 1))); }
    }
    throw lastErr;
  }
  function watchDoc(path, cb) {
    if (!live) { const f = () => { const s = load(); cb(s[path] ? JSON.parse(JSON.stringify(s[path])) : null); }; subs.add(f); f(); return () => subs.delete(f); }
    return fb.onSnapshot(fb.doc(db, path), d => cb(d.exists() ? toPlain(d.data()) : null), e => console.warn(e));
  }
  function watchCol(col, cb) {
    if (!live) { const f = () => { const s = load(); cb(Object.keys(s).filter(p => isChild(p, col)).map(p => ({ id: p.split("/").at(-1), ...s[p] }))); }; subs.add(f); f(); return () => subs.delete(f); }
    return fb.onSnapshot(fb.collection(db, col), q => cb(q.docs.map(d => ({ id: d.id, ...toPlain(d.data()) }))), e => console.warn(e));
  }
  function watchGroup(name, cb) {         // 모든 teams/*/events
    if (!live) { const f = () => { const s = load(); cb(Object.keys(s).filter(p => { const a = p.split("/"); return a.length === 4 && a[2] === name; }).map(p => ({ id: p.split("/").at(-1), ...s[p] }))); }; subs.add(f); f(); return () => subs.delete(f); }
    return fb.onSnapshot(fb.collectionGroup(db, name), q => cb(q.docs.map(d => ({ id: d.id, ...toPlain(d.data()) }))), e => console.warn(e));
  }
  return { init, now, get, set, update, create, add, del, listCol, tx, watchDoc, watchCol, watchGroup, TS, DEL: { __del: true }, get live() { return live; }, get uid() { return uid; } };
})();
