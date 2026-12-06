// Demo data for the paywall mockup. The user finished chapters 1-2 (steps 1-5) and
// clicked step 6 "שם ולוגו", the first step of chapter 3. Everything the paywall says
// about her business comes from what she already filled in (steps 2, 3 and 5).
// Demo business: a couples therapist (target audience: מטפלים, יועצים, מלווים, מאמנים).

export const PARTNER = { name: 'הכריש', role: 'השותף העסקי' };

// ?demo=football: the demo user shared by all the mockups (Meetings_Summary/football-demo/persona.md),
// a kids football coach. His numbers are the ones step 5 shows for him (business-numbers-mockup ?demo=football).
export const DEMO = new URLSearchParams(location.search).get('demo') === 'football' ? 'football' : null;
const FB = DEMO === 'football';

// ?user=m switches the demo user to the male form (the "איך נפנה אליך?" setting).
function pickGender() {
  const q = new URLSearchParams(location.search).get('user');
  if (q === 'm' || q === 'f') return q;
  if (FB) return 'm';
  try {
    const v = localStorage.getItem('flowbiz-pw-user');
    if (v === 'm' || v === 'f') return v;
  } catch {}
  return 'f';
}
export const GENDER = pickGender();
export const g = (m, f) => (GENDER === 'f' ? f : m);
export function setDemoGender(v) {
  try {
    localStorage.setItem('flowbiz-pw-user', v);
  } catch {}
  const u = new URL(location.href);
  u.searchParams.set('user', v);
  location.href = u.toString();
}

// From the user's own steps: name (signup), field (step 2), core product (step 3),
// monthly goal (step 5). The client is a couple: "הזוג", "הם" (third person).
export const USER = FB ? {
  name: g('יואב', 'יעל'),
  full: g('יואב רז', 'יעל רז'),
  kind: g('מאמן כדורגל לילדים', 'מאמנת כדורגל לילדים'),
  core: { name: 'השחקן הבא · 12 אימונים אישיים', price: 2700 },
  goal: 12000,
  clientOne: 'משפחה אחת',
  clientsWord: 'לקוחות',
} : {
  clientsWord: 'זוגות',
  name: g('אורי', 'שירה'),
  full: g('אורי לוי', 'שירה לוי'),
  kind: g('מטפל זוגי', 'מטפלת זוגית'),
  core: { name: 'תהליך זוגי · 12 מפגשים', price: 4800 },
  goal: 12000,
  clientOne: 'זוג אחד',
};

// The summary of step 5 "העסק במספרים" (same rules as that step's mockup: before tax, close rate
// 20%, lead to call 40%, its defaults). goal = what is left each month after the fixed expenses.
const FIXED = 2000; // fixed expenses a month
const CLOSE = 0.2;
const LEAD_TO_CALL = 0.4;
const clients = Math.ceil((USER.goal + FIXED) / USER.core.price); // 14,000 / 4,800 → 3 couples
// The coach: step 5's "כמה למכור" for him, as it is there (3,489 ₪ out a month, 12 new clients, 33 calls, 67 leads;
// his rates there are 50% lead to call, 35% close).
export const NUMBERS = FB ? { fixed: 3489, clients: 12, leads: 67, calls: 33 } : {
  fixed: FIXED,
  clients,
  leads: Math.ceil(clients / CLOSE / LEAD_TO_CALL), // 15 calls → 38 leads
  calls: Math.ceil(clients / CLOSE),
};

// The offer (Amit, 6.12.2026): the first month for 1 ₪, then 87 ₪ a month for the system. No yearly plan for now.
// The accountant add-on keeps its old ratio to the base price (it was 150 ₪ a month and 249 ₪ once on 350 ₪):
// 87 × 150/350 → 37 ₪ a month, 87 × 249/350 → 62 ₪ once for opening the file. Charged from the second month.
export const FIRST_PRICE = 1;
export const PRICE = { month: { perMonth: 87, charge: 87, label: 'חודשי' } };
export const ACCOUNTANT = { perMonth: Math.round((87 * 150) / 350), setup: Math.round((87 * 249) / 350) }; // 37, 62
// What the plan costs a month from the second month, and what is paid once (the accountant's setup).
export const perMonthOf = (plan) => PRICE.month.perMonth + (plan.accountant ? ACCOUNTANT.perMonth : 0);
export const onceOf = (plan) => (plan.accountant ? ACCOUNTANT.setup : 0);
// How many months of the plan one sale of the core product covers, and the same as words (years from 24 months).
export const roiMonths = (plan) => Math.floor((USER.core.price - onceOf(plan)) / perMonthOf(plan)); // 55 (couples), 31 (football)
export function roiText(m) {
  if (m < 24) return `${m} חודשים`;
  const y = Math.floor(m / 12);
  const years = y === 2 ? 'שנתיים' : `${y} שנים`;
  return m % 12 ? `יותר ${y === 2 ? 'מ' : 'מ-'}${years}` : years;
}

// What opens. Chapters 3-6 of the 15-step journey (journey v14, 03.11.2026).
// gets: what the user walks away with, per chapter and per step (Amit 23.11: short and sharp).
export const UNLOCKS = [
  { n: 3, title: 'בניית מותג אישי', icon: 'gem', gets: 'מותג והצעה', steps: [
    { name: 'שם ולוגו', gets: 'זהות לעסק' },
    { name: 'דף המסרים', gets: 'מה להגיד ללקוח' },
    { name: 'הצעה מנצחת', gets: 'הצעה שקשה לסרב לה' },
    { name: 'דף נחיתה', gets: 'עמוד שמביא פניות' },
  ] },
  { n: 4, title: 'מביאים לקוחות', icon: 'handshake', gets: 'לקוחות משלמים', steps: [
    { name: 'מכונת תוכן שיווקי', gets: 'פוסטים ופלייר מוכנים' },
    { name: 'לקוחות משלמים', gets: 'פניות שהופכות ללקוחות' },
  ] },
  { n: 5, title: 'מגדילים מכירות', icon: 'chart-no-axes-combined', gets: 'מגדילים מכירות', steps: [
    { name: 'חדר התרגול', gets: 'שיחת מכירה בביטחון' },
    { name: 'שירות לקוחות אוטומטי', gets: 'מענה מיידי לכל פנייה' },
  ] },
  { n: 6, title: 'העסק שתמיד רצית', icon: 'building-2', gets: 'ביזנס יציב', steps: [
    { name: 'ניהול לקוחות', gets: 'כל הלקוחות במקום אחד' },
    { name: 'פגישת מיקוד', gets: 'פגישה אישית, עלינו' },
  ] },
];
export const UNLOCK_STEPS = UNLOCKS.reduce((n, c) => n + c.steps.length, 0); // 10

export const ACCOUNTANT_ITEMS = ['רואה חשבון שמלווה את העסק', 'ישות משפטית ומחשבון מס', 'פתיחת תיק או מעבר מול רואה החשבון'];

// "Today" in the mockup, so the dates of the first month are fixed and readable.
export const TODAY = new Date('2026-11-23T10:00:00');
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);
const nextMonth = new Date(TODAY.getFullYear(), TODAY.getMonth() + 1, TODAY.getDate(), 10);
const short = (d) => `${d.getDate()}.${d.getMonth() + 1}`;
export const TRIAL = {
  start: short(TODAY),
  remind: short(addDays(nextMonth, -1)), // a day before the first full charge
  charge: short(nextMonth),
};

// A demo coupon for the mockup: FLOW100 = free (today: a 100% coupon passes the paywall).
export const DEMO_COUPON = 'FLOW100';

// Messages after "לא עכשיו" (shown in the developer notes and on the home card).
export const NUDGES = [
  { when: 'למחרת', text: 'הפרקים הבאים מחכים לך. חודש ראשון ב-1 ₪.' },
  { when: 'אחרי 3 ימים', text: `${FB ? 'משפחה אחת שסוגרת את "השחקן הבא"' : 'זוג אחד שסוגר תהליך'} מכסה ${roiText(roiMonths({ accountant: false }))} של FlowBiz. פרק 3 מחכה לך.` },
  { when: 'אחרי 7 ימים', text: 'התוכנית העסקית שלך מוכנה כבר שבוע. רוצה להמשיך לפרק 3?' },
];
