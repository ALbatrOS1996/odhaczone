/* ===== Odhaczone – wspólna lista celów na miesiąc ===== */
'use strict';

const VERSION = '3.2';
const LS_DATA = 'odh-data-v1', LS_DEV = 'odh-device-v1';
const OWNERS = ['justyna', 'marcin', 'wspolne'];
const TYPES = ['cats', 'goals', 'checks', 'cfg', 'logs', 'meals', 'shop', 'msgs'];
const MONTHS = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
const MONTHS_GEN = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const DAYS = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
const DSHORT = ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So'];
const DLETTER = ['N', 'P', 'W', 'Ś', 'C', 'P', 'S'];
const PALETTE = ['#8B7CF6', '#5B8DEF', '#2BA5A5', '#3FB37F', '#7CB342', '#E9A23B', '#E2735A', '#D9534F', '#EF6F8E', '#C462C9', '#A0785A', '#64748B'];
const EMOJIS = ['🏋️', '🏃', '🚴', '🧘', '🏊', '⚽', '🎾', '🥾', '🗣️', '🇬🇧', '🇩🇪', '🇮🇹', '📚', '📖', '✍️', '🎓', '✈️', '🧳', '🗺️', '🏔️', '🏖️', '🚗', '🍽️', '🥗', '🍳', '🍰', '☕', '🍷', '💼', '💻', '📈', '📝', '🧹', '🧺', '🏡', '🪴', '🛒', '🔧', '🎧', '🎙️', '🎬', '📺', '🎭', '🖼️', '🎨', '🎵', '🎸', '📷', '🩺', '💊', '😴', '💧', '🦷', '💰', '🧾', '❤️', '👨‍👩‍👧', '🐶', '🌱', '🧠', '🎯', '⭐', '✨', '🎁'];

const DEFAULT_CATS = [
  ['trening', 'Trening', '🏋️', '#E2735A', ['Siłownia', 'Bieganie', 'Basen', 'Joga', 'Rower', '10 000 kroków', 'Rozciąganie']],
  ['jezyki', 'Języki', '🗣️', '#5B8DEF', ['Lekcja w aplikacji', '20 nowych słówek', 'Rozmowa w obcym języku', 'Serial z napisami', 'Ćwiczenia z gramatyki']],
  ['czytanie', 'Czytanie', '📚', '#8B7CF6', ['Przeczytać książkę', '30 stron', 'Artykuł/reportaż', 'Czytanie przed snem']],
  ['podroze', 'Podróże', '✈️', '#2BA5A5', ['Wyjazd na weekend', 'Zaplanować wakacje', 'Nowe miasto', 'Wycieczka w góry', 'Muzeum w okolicy']],
  ['jedzenie', 'Jedzenie', '🍽️', '#E9A23B', ['Nowy przepis', 'Gotowanie w domu', 'Nowa restauracja', 'Meal prep', 'Bez słodyczy']],
  ['praca', 'Praca', '💼', '#64748B', ['Zamknąć projekt', 'Uporządkować skrzynkę', 'Szkolenie', 'Plan tygodnia']],
  ['sprzatanie', 'Sprzątanie', '🧹', '#3FB37F', ['Odkurzanie', 'Łazienka', 'Pranie', 'Mycie okien', 'Porządek w szafie', 'Lodówka']],
  ['podcasty', 'Podcasty', '🎧', '#C462C9', ['Odcinek podcastu', 'Nowy podcast do odkrycia', 'Audiobook']],
  ['film', 'Film i seriale', '🎬', '#D9534F', ['Kino', 'Film z listy', 'Serial – sezon', 'Klasyka kina']],
  ['zdrowie', 'Zdrowie', '🩺', '#EF6F8E', ['Badania kontrolne', 'Dentysta', '2 l wody', 'Suplementy', 'Bez telefonu przed snem']],
  ['sen', 'Sen i odpoczynek', '😴', '#5C6BC0', ['Spać 7–8 h', 'Wieczór bez ekranów', 'Dzień offline']],
  ['finanse', 'Finanse', '💰', '#4CAF50', ['Budżet miesiąca', 'Odłożyć oszczędności', 'Rachunki', 'Przegląd subskrypcji']],
  ['dom', 'Dom i ogród', '🏡', '#A0785A', ['Podlać kwiaty', 'Drobna naprawa', 'Zakupy tygodniowe', 'Zmiana pościeli']],
  ['kultura', 'Kultura', '🎭', '#9575CD', ['Teatr', 'Koncert', 'Wystawa', 'Opera']],
  ['rozwoj', 'Rozwój', '🌱', '#7CB342', ['Kurs online', 'Nowa umiejętność', 'Dziennik', 'Medytacja']],
  ['relacje', 'Relacje', '❤️', '#F06292', ['Randka', 'Telefon do rodziców', 'Spotkanie ze znajomymi', 'Wspólny wieczór']],
  ['hobby', 'Hobby', '🎨', '#FF8A65', ['Rysowanie', 'Fotografia', 'Gra planszowa', 'Instrument']],
  ['muzyka', 'Muzyka', '🎵', '#26A69A', ['Nowy album', 'Ćwiczenie na instrumencie', 'Playlista miesiąca']],
  ['spacery', 'Natura i spacery', '🥾', '#8D9F4B', ['Spacer 30 min', 'Las', 'Wschód słońca']],
  ['inne', 'Inne', '✨', '#9E9E9E', []]
];
const SUGG = Object.fromEntries(DEFAULT_CATS.map(c => [c[0], c[4]]));

const FONTS_HEAD = {
  playfair: ['Playfair Display', 'Playfair+Display:wght@500;600;700', 'serif'],
  fraunces: ['Fraunces', 'Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700', 'serif'],
  lora: ['Lora', 'Lora:wght@500;600;700', 'serif'],
  cormorant: ['Cormorant Garamond', 'Cormorant+Garamond:wght@500;600;700', 'serif'],
  inter: ['Inter', '', 'sans-serif'],
  caveat: ['Caveat', 'Caveat:wght@500;600;700', 'cursive']
};
const FONTS_BODY = {
  inter: ['Inter', 'Inter:wght@400;500;600;700', 'sans-serif'],
  manrope: ['Manrope', 'Manrope:wght@400;500;600;700', 'sans-serif'],
  nunito: ['Nunito', 'Nunito:wght@400;500;600;700', 'sans-serif'],
  system: ['system-ui', '', 'sans-serif']
};

const DEF_DEV = {
  me: '', startTab: 'me', lastTab: '',
  theme: 'auto', tone: 'warm', accent: '#8B7CF6', headFont: 'playfair', bodyFont: 'inter',
  size: 'm', radius: 'm', density: 'comfy', catTint: false,
  showCal: false, calMode: 'week', weekStart: 1,
  doneMode: 'section', groupByCat: false, sort: 'manual', showSearch: true, showChips: true, showNotes: true, showStats: true,
  greet: true, greetText: '',
  confetti: true, vibrate: true, notify: true,
  syncUrl: '', syncKey: '', syncEvery: 15,
  showMeals: true, showShop: true, statsInNav: false, shopGroup: true, msgSeen: 0, ntfyServer: '',
  showGoals: true, showPct: false, quickCats: 8, showRecent: true, cheer: true, showStreak: true,
  collapsed: {}
};

/* ---------- ikony ---------- */
const IC = {
  more: '<circle cx="12" cy="12" r="9.5"/><circle cx="8" cy="12" r=".6" fill="currentColor"/><circle cx="12" cy="12" r=".6" fill="currentColor"/><circle cx="16" cy="12" r=".6" fill="currentColor"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  flag: '<path d="M5 21V4.5M5 4.5h11l-2 4 2 4H5" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  repeat: '<path d="M17 2.5 20.5 6 17 9.5"/><path d="M3.5 11V9a3 3 0 0 1 3-3h14M7 21.5 3.5 18 7 14.5"/><path d="M20.5 13v2a3 3 0 0 1-3 3h-14"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2l1-12M9 7V4.5h6V7"/>',
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
  cloud: '<path d="M7 18.5h10.5a4 4 0 0 0 .5-8A6 6 0 0 0 6.4 9 4.75 4.75 0 0 0 7 18.5Z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',
  copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5M4.5 20h15"/>',
  upload: '<path d="M12 16V5M7 9.5l5-5 5 5M4.5 20h15"/>',
  sync: '<path d="M20 12a8 8 0 0 1-14.3 4.9M4 12A8 8 0 0 1 18.3 7.1"/><path d="M18.5 3v4.3h-4.3M5.5 21v-4.3h4.3"/>',
  tag: '<path d="M3.5 12.6V5a1.5 1.5 0 0 1 1.5-1.5h7.6l8 8a1.5 1.5 0 0 1 0 2.1l-7.5 7.5a1.5 1.5 0 0 1-2.1 0Z"/><circle cx="8" cy="8" r="1.3"/>',
  note: '<path d="M6 3.5h8.5l4 4V19a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5Z"/><path d="M8.5 11h7M8.5 15h5"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  eye: '<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M3 3l18 18M10.6 5.1A9.7 9.7 0 0 1 12 5c6 0 9.5 7 9.5 7a16 16 0 0 1-3 3.9M6.6 6.6A16 16 0 0 0 2.5 12S6 19 12 19a9 9 0 0 0 4.4-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  meal: '<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 21V3c-2.2 0-3.5 2.5-3.5 6.5S15 13 17 13"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.7l2.4 12h11.2l2-8.5H6.2"/>',
  sparkle: '<path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z"/>'
};
const ic = (n, s = 22, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${IC[n] || ''}</svg>`;

/* ---------- narzędzia ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d || 1); };
const today = () => ymd(new Date());
const thisMonth = () => today().slice(0, 7);
const addMonths = (ym, n) => { const d = parseD(ym + '-01'); d.setMonth(d.getMonth() + n); return ymd(d).slice(0, 7); };
const dim = ym => { const d = parseD(ym + '-01'); return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); };
const monthLabel = ym => { const d = parseD(ym + '-01'); return MONTHS[d.getMonth()] + ' ' + d.getFullYear(); };
const dateLong = s => { const d = parseD(s); return DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS_GEN[d.getMonth()] + ' ' + d.getFullYear(); };
const dateShort = s => { const d = parseD(s); return d.getDate() + ' ' + MONTHS_GEN[d.getMonth()]; };
const uid = () => Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 8);
const clone = o => JSON.parse(JSON.stringify(o));
const load = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v || def; } catch (e) { return def; } };
const plural = (n, a, b, c) => n === 1 ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? b : c;
const timeAgo = ms => {
  const s = Math.round((Date.now() - ms) / 1000);
  if (s < 60) return 'przed chwilą';
  if (s < 3600) return Math.floor(s / 60) + ' min temu';
  const d = new Date(ms);
  return (ymd(d) === today() ? 'dziś' : dateShort(ymd(d))) + ', ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
};

/* ---------- stan ---------- */
let D = load(LS_DATA, null) || { cats: {}, goals: {}, checks: {}, cfg: {}, logs: {}, meals: {}, shop: {}, msgs: {}, rev: 0, dirty: {} };
TYPES.forEach(t => { D[t] = D[t] || {}; });
D.dirty = D.dirty || {}; D.rev = D.rev || 0;
let V = Object.assign(clone(DEF_DEV), load(LS_DEV, {}));

DEFAULT_CATS.forEach((c, i) => { if (!D.cats[c[0]]) D.cats[c[0]] = { id: c[0], name: c[1], emoji: c[2], color: c[3], order: i, u: 1 }; });
if (!D.cfg.people) D.cfg.people = {
  id: 'people', u: 1,
  justyna: { name: 'Justyna', emoji: '', color: '#E2735A' },
  marcin: { name: 'Marcin', emoji: '', color: '#5B8DEF' },
  wspolne: { name: 'Wspólne', emoji: '🤝', color: '#8B7CF6' }
};

const UI = {
  route: 'main',
  tab: null,
  month: thisMonth(),
  sel: today(),
  q: '',
  cat: '',
  calOpen: null,
  msel: today(), mmode: 'day', ma: {}, slist: '', sq: '', msgtxt: '',
  qa: '', qcat: '', qlink: '', qmore: false, justAdded: '', bf: '',
  sync: { st: 'off', msg: '', at: 0 }
};

let LX = null;
function linkIdx() { if (!LX) { LX = {}; Object.values(D.logs).forEach(l => { if (!l.del && l.g) (LX[l.g] = LX[l.g] || []).push(l.date); }); } return LX; }
const linked = (g, pfx) => (linkIdx()[g.id] || []).filter(d => d.startsWith(pfx)).length;
function saveData() { LX = null; try { localStorage.setItem(LS_DATA, JSON.stringify(D)); } catch (e) { toast('Brak miejsca w pamięci telefonu'); } }
function saveDev() { try { localStorage.setItem(LS_DEV, JSON.stringify(V)); } catch (e) { } }

function put(t, obj, quiet) {
  obj.u = Math.max(Date.now(), (D[t][obj.id] && D[t][obj.id].u || 0) + 1);
  D[t][obj.id] = obj;
  D.dirty[t + '/' + obj.id] = obj.u;
  saveData();
  scheduleSync();
  if (!quiet) render();
}

/* ---------- dostęp do danych ---------- */
const person = o => D.cfg.people[o] || { name: o, color: '#8B7CF6' };
const initials = p => (p.name || '?').trim().slice(0, 1).toUpperCase();
const avatar = (o, cls = '') => {
  const p = person(o);
  return `<span class="avatar ${cls}" style="--pc:${p.color}">${p.emoji ? `<span class="emo">${esc(p.emoji)}</span>` : esc(initials(p))}</span>`;
};
const cats = (all) => Object.values(D.cats).filter(c => !c.del && (all || !c.hidden)).sort((a, b) => (a.order || 0) - (b.order || 0));
const cat = id => (D.cats[id] && !D.cats[id].del) ? D.cats[id] : (D.cats.inne || { id: 'inne', name: 'Inne', emoji: '✨', color: '#9E9E9E' });

function visibleIn(g, ym) {
  if (g.del) return false;
  if (g.repeat) return g.month <= ym && (!g.until || ym <= g.until);
  return g.month === ym;
}
const goalsFor = (owner, ym) => Object.values(D.goals).filter(g => g.owner === owner && visibleIn(g, ym));
const chk = key => D.checks[key] && !D.checks[key].del ? D.checks[key] : null;
const chkV = key => { const c = chk(key); return c ? (c.v || 0) : 0; };
const scheduledOn = (g, date) => g.kind === 'days' && (g.days || []).includes(parseD(date).getDay()) && visibleIn(g, date.slice(0, 7));
function scheduledDates(g, ym) {
  const out = [], n = dim(ym);
  for (let i = 1; i <= n; i++) { const s = ym + '-' + pad(i); if ((g.days || []).includes(parseD(s).getDay())) out.push(s); }
  return out;
}
function progress(g, ym) {
  if (g.kind === 'count') { const t = Math.max(1, g.target || 1), v = chkV(g.id + '@' + ym) + linked(g, ym); return { done: Math.min(v, t), raw: v, total: t, pct: Math.min(1, v / t) }; }
  if (g.kind === 'days') {
    const ds = scheduledDates(g, ym); let d = 0;
    ds.forEach(s => { if (chkV(g.id + '@' + s) || linked(g, s)) d++; });
    const t = g.target ? Math.min(g.target, ds.length) || ds.length : ds.length;
    return { done: d, total: t, pct: t ? Math.min(1, d / t) : 0, dates: ds };
  }
  const v = chkV(g.id + '@' + ym) || linked(g, ym) ? 1 : 0;
  return { done: v, total: 1, pct: v };
}
const isDone = (g, ym) => progress(g, ym).pct >= 1;

function daysLabel(days) {
  const s = [...(days || [])].sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7));
  if (s.length === 7) return 'codziennie';
  if (s.length === 5 && !s.includes(0) && !s.includes(6)) return 'dni robocze';
  if (s.length === 2 && s.includes(0) && s.includes(6)) return 'weekendy';
  return s.map(d => DSHORT[d]).join(', ');
}

/* ---------- wygląd ---------- */
function resolvedTheme() { return V.theme === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : V.theme; }
function applyLook() {
  const h = document.documentElement;
  h.dataset.theme = resolvedTheme();
  h.dataset.tone = V.tone;
  h.dataset.size = V.size;
  h.dataset.radius = V.radius;
  h.dataset.density = V.density;
  h.style.setProperty('--accent', V.accent);
  const hf = FONTS_HEAD[V.headFont] || FONTS_HEAD.playfair, bf = FONTS_BODY[V.bodyFont] || FONTS_BODY.inter;
  h.style.setProperty('--head', `'${hf[0]}', ${hf[2]}`);
  h.style.setProperty('--body', bf[0] === 'system-ui' ? 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' : `'${bf[0]}', system-ui, sans-serif`);
  const fam = [bf[1] || (V.bodyFont === 'system' ? '' : 'Inter:wght@400;500;600;700'), hf[1]].filter(Boolean);
  if (V.headFont === 'inter' && !fam.some(f => f.startsWith('Inter'))) fam.push('Inter:wght@400;500;600;700');
  const href = fam.length ? 'https://fonts.googleapis.com/css2?' + fam.map(f => 'family=' + f).join('&') + '&display=swap' : '';
  const link = $('#fontlink');
  if (link && href && link.getAttribute('href') !== href) link.setAttribute('href', href);
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', getComputedStyle(document.body).getPropertyValue('--bg').trim() || '#F5F4F1');
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (V.theme === 'auto') applyLook(); });

/* ---------- powiadomienia, efekty ---------- */
function toast(msg, ms = 2600) {
  const root = $('#toast-root'); const el = document.createElement('div');
  el.className = 'toast'; el.innerHTML = msg.includes('class="avatar') ? msg : '<span>' + msg + '</span>'; root.appendChild(el);
  while (root.children.length > 3) root.firstChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 260); }, ms);
}
function buzz(ms = 12) { if (V.vibrate && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) { } }
function confetti() {
  if (!V.confetti) return;
  const cols = [V.accent, '#E9A23B', '#3FB37F', '#EF6F8E', '#5B8DEF', '#FFD166'];
  for (let i = 0; i < 46; i++) {
    const c = document.createElement('i'); c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = cols[i % cols.length];
    c.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
    c.style.setProperty('--rot', (Math.random() * 900 - 450) + 'deg');
    c.style.animationDuration = (1.4 + Math.random() * 1.3) + 's';
    c.style.animationDelay = (Math.random() * .25) + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 3200);
  }
}

/* ---------- odhaczanie ---------- */
function setCheck(g, key, v) {
  const ym = key.length > 7 ? key.slice(0, 7) : key;
  const before = isDone(g, ym);
  put('checks', { id: g.id + '@' + key, g: g.id, v: Math.max(0, v), by: V.me || '' }, true);
  const after = isDone(g, ym);
  buzz(v > 0 ? 14 : 8);
  if (!before && after) { confetti(); buzz(40); }
  render(); refreshSheet();
}

/* ======================================================================
   RENDER
   ====================================================================== */
function currentTab() {
  if (UI.tab) return UI.tab;
  let t = V.startTab === 'last' ? V.lastTab : V.startTab === 'wspolne' ? 'wspolne' : V.startTab === 'meals' ? 'meals' : V.startTab === 'shop' ? 'shop' : V.me;
  if ((t === 'meals' && V.showMeals) || (t === 'shop' && V.showShop) || (t === 'stats' && V.showStats)) return t;
  return OWNERS.includes(t) ? t : (V.me || 'wspolne');
}

function render() {
  const app = $('#app');
  const ae = document.activeElement, fid = ae && ae.id, sel = fid && ae.selectionStart;
  const tab = currentTab();
  let html;
  if (UI.route === 'settings') html = viewSettings();
  else if (tab === 'stats') html = viewStats();
  else if (tab === 'meals') html = viewMeals();
  else if (tab === 'shop') html = viewShop();
  else html = viewList(tab);
  app.innerHTML = html + (UI.route === 'main' ? navHtml(tab) : '');
  if (fid) { const el = document.getElementById(fid); if (el) { el.focus(); try { el.setSelectionRange(sel, sel); } catch (e) { } } }
}

function navHtml(tab) {
  const items = OWNERS.map(o => {
    const p = person(o);
    const icn = o === 'wspolne' ? (p.emoji ? `<span class="nav-ic p" style="--pc:${p.color}">${esc(p.emoji)}</span>` : `<span class="nav-ic p" style="--pc:${p.color}">${ic('users', 16, 2)}</span>`)
      : `<span class="nav-ic p" style="--pc:${p.color}">${p.emoji ? esc(p.emoji) : esc(initials(p))}</span>`;
    return `<button class="${tab === o ? 'on' : ''}" data-a="tab" data-v="${o}">${icn}<span>${esc(p.name)}</span></button>`;
  });
  if (V.showMeals) items.push(`<button class="${tab === 'meals' ? 'on' : ''}" data-a="tab" data-v="meals"><span class="nav-ic">${ic('meal', 21)}</span><span>Jadłospis</span></button>`);
  if (V.showShop) { const n = Object.values(D.shop).filter(x => !x.del && !x.done).length; items.push(`<button class="${tab === 'shop' ? 'on' : ''}" data-a="tab" data-v="shop"><span class="nav-ic">${ic('cart', 21)}${n ? `<em class="badge">${n > 99 ? '99' : n}</em>` : ''}</span><span>Zakupy</span></button>`); }
  if (V.showStats && (V.statsInNav || !(V.showMeals && V.showShop))) items.push(`<button class="${tab === 'stats' ? 'on' : ''}" data-a="tab" data-v="stats"><span class="nav-ic">${ic('chart', 20)}</span><span>Bilans</span></button>`);
  const fab = OWNERS.includes(tab) ? `<button class="fab" data-a="addlog" aria-label="Dodaj zrobione">${ic('plus', 28, 2)}</button>` : tab === 'meals' ? `<button class="fab" data-a="maddsheet" aria-label="Dodaj posiłek">${ic('plus', 28, 2)}</button>` : '';
  return `<nav class="nav ${items.length > 5 ? 'n6' : ''}">${items.join('')}</nav>` + fab;
}

function syncDot() {
  const st = !V.syncUrl ? 'off' : UI.sync.st;
  return `<span class="dot ${st === 'ok' ? 'ok' : st === 'busy' ? 'busy' : st === 'err' ? 'err' : 'off'}"></span>`;
}

function topbar(o) {
  return `<div class="topbar">
    <button data-a="whoami" aria-label="Kim jesteś">${avatar(V.me || o)}</button>
    <div class="pillbar">
      <button class="ibtn" data-a="syncnow" title="Synchronizacja">${ic('cloud')}${syncDot()}</button>
      <button class="ibtn" data-a="msgs" title="Wiadomości">${ic('bell')}${unread() ? '<span class="dot err"></span>' : ''}</button>
      ${OWNERS.includes(currentTab()) ? `<button class="ibtn ${V.showCal ? 'on' : ''}" data-a="togglecal" title="Kalendarz">${ic('cal')}</button>` : ''}
      <button class="ibtn" data-a="menu" title="Więcej">${ic('more')}</button>
    </div>
  </div>`;
}

function greeting(o) {
  const p = person(o);
  if (o === 'wspolne') return esc(p.name);
  if (o !== V.me || !V.greet) return esc(p.name);
  const h = new Date().getHours();
  let g = V.greetText ? V.greetText : (h < 5 ? 'Dobranoc' : h < 11 ? 'Dzień dobry' : h < 18 ? 'Cześć' : 'Dobry wieczór');
  if (g.includes('{imię}')) return esc(g.replace('{imię}', p.name));
  return esc(g) + ', ' + esc(p.name);
}

function ringSvg(pct, size = 44, w = 4.5, color = 'var(--accent)') {
  const r = (size - w) / 2, c = 2 * Math.PI * r;
  return `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="${w}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}" style="transition:stroke-dashoffset .5s"/></svg>`;
}

function monthStats(owner, ym) {
  const gs = goalsFor(owner, ym);
  if (!gs.length) return { n: 0, done: 0, pct: 0 };
  let sum = 0, done = 0;
  gs.forEach(g => { const p = progress(g, ym); sum += p.pct; if (p.pct >= 1) done++; });
  return { n: gs.length, done, pct: sum / gs.length };
}

function matches(g) {
  if (UI.cat && g.cat !== UI.cat) return false;
  if (UI.q) { const q = UI.q.toLowerCase(); if (!(g.title || '').toLowerCase().includes(q) && !(g.note || '').toLowerCase().includes(q) && !cat(g.cat).name.toLowerCase().includes(q)) return false; }
  return true;
}

function sortGoals(gs, ym) {
  const by = V.sort;
  const corder = id => cat(id).order || 0;
  return gs.sort((a, b) => {
    if (by === 'prio') return (b.prio || 0) - (a.prio || 0) || (a.c || 0) - (b.c || 0);
    if (by === 'alpha') return (a.title || '').localeCompare(b.title || '', 'pl');
    if (by === 'cat') return corder(a.cat) - corder(b.cat) || (a.c || 0) - (b.c || 0);
    if (by === 'time') return (a.time || '99') .localeCompare(b.time || '99') || (a.c || 0) - (b.c || 0);
    if (by === 'progress') return progress(a, ym).pct - progress(b, ym).pct;
    return (a.c || 0) - (b.c || 0);
  });
}

/* ---------- dziennik: to, co zrobione ---------- */
const VERB = { justyna: 'zrobiłaś', marcin: 'zrobiłeś', wspolne: 'zrobiliście' };
const MONTHS_LOC = ['styczniu', 'lutym', 'marcu', 'kwietniu', 'maju', 'czerwcu', 'lipcu', 'sierpniu', 'wrześniu', 'październiku', 'listopadzie', 'grudniu'];
const CHEERS = [
  ['Każda mała rzecz się liczy – dopisz pierwszą.', 'Dzień dopiero się rozkręca.', 'Nawet spacer czy telefon do bliskich to coś.'],
  ['Dobry początek!', 'Jest pierwsza – super.', 'Pierwsza rzecz odhaczona.'],
  ['Ładnie idzie!', 'Dzień nabiera kształtu.', 'Krok po kroku.'],
  ['Produktywny dzień!', 'Sporo się dzieje – brawo.', 'Ten dzień się liczy.'],
  ['Co za dzień! 🔥', 'Imponująco!', 'Pełnia możliwości 🌟']
];
function cheer(n, seed) { const lvl = n === 0 ? 0 : n === 1 ? 1 : n < 4 ? 2 : n < 7 ? 3 : 4; const a = CHEERS[lvl]; return a[(seed || 0) % a.length]; }
const logsAll = () => Object.values(D.logs).filter(l => !l.del);
const thingWord = n => plural(n, 'rzecz', 'rzeczy', 'rzeczy');
const hhmm = ms => { const d = new Date(ms); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };

function doneMap(owners) {
  const m = {}, add = (d, it) => (m[d] = m[d] || []).push(it);
  logsAll().forEach(l => { if (owners.includes(l.owner)) add(l.date, { k: 'log', id: l.id, l, t: l.c || l.u, cat: l.cat, title: l.title, by: l.by, o: l.owner, w: 1 }); });
  Object.values(D.checks).forEach(c => {
    if (c.del || !(c.v > 0)) return;
    const g = D.goals[c.g]; if (!g || g.del || !owners.includes(g.owner)) return;
    const key = c.id.slice(c.id.indexOf('@') + 1), isDay = key.length > 7;
    add(isDay ? key : ymd(new Date(c.u)), { k: 'goal', id: c.id, g, c, key, t: c.u, cat: g.cat, title: g.title, by: c.by, o: g.owner, w: g.kind === 'count' ? c.v : 1 });
  });
  Object.values(m).forEach(a => a.sort((x, y) => (y.t || 0) - (x.t || 0)));
  return m;
}
const weight = arr => (arr || []).reduce((s, i) => s + i.w, 0);
function monthDone(map, ym) { let n = 0, days = 0; Object.keys(map).forEach(d => { if (d.slice(0, 7) === ym && map[d].length) { n += weight(map[d]); days++; } }); return { n, days }; }
function streak(map) {
  const d = new Date(); if (!(map[ymd(d)] || []).length) d.setDate(d.getDate() - 1);
  let n = 0; while ((map[ymd(d)] || []).length) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function recentTitles(o, catId, exclude) {
  const f = {};
  logsAll().forEach(l => {
    if (l.owner !== o || (catId && l.cat !== catId)) return;
    const k = l.title.trim().toLowerCase();
    const x = f[k] = f[k] || { title: l.title.trim(), cat: l.cat, n: 0, t: 0 }; x.n++; x.t = Math.max(x.t, l.c || l.u || 0);
  });
  let arr = Object.values(f).filter(x => !exclude.includes(x.title.toLowerCase())).sort((a, b) => b.n - a.n || b.t - a.t);
  if (arr.length < 4) {
    const base = catId ? [catId] : ['trening', 'czytanie', 'sprzatanie', 'jezyki'];
    base.forEach(c => (SUGG[c] || []).slice(0, catId ? 6 : 2).forEach(s => { if (!arr.some(x => x.title.toLowerCase() === s.toLowerCase()) && !exclude.includes(s.toLowerCase())) arr.push({ title: s, cat: c, n: 0, sugg: true }); }));
  }
  return arr.slice(0, catId ? 8 : 7);
}
const KEYWORDS = {
  jezyki: ['niemiec', 'angiel', 'włosk', 'hiszp', 'francus', 'ukraiń', 'rosyj', 'łacin', 'język', 'słówk', 'duolingo', 'fiszk'],
  trening: ['trening', 'siłown', 'bieg', 'basen', 'pływ', 'rower', 'joga', 'jogi', 'ćwicz', 'pompk', 'crossfit', 'fitness', 'rozciąg'],
  czytanie: ['czyta', 'stron', 'książk', 'lektur', 'rozdział', 'reportaż'],
  sprzatanie: ['sprząt', 'odkurz', 'pranie', 'prasow', 'zmyw', 'mycie', 'umyć', 'porząd', 'łazienk', 'okna', 'śmieci'],
  jedzenie: ['gotow', 'obiad', 'kolacj', 'śniadan', 'przepis', 'piecz', 'restaurac', 'zup'],
  podcasty: ['podcast', 'audiobook', 'odcinek'],
  film: ['film', 'serial', 'kino', 'netflix'],
  praca: ['prac', 'projekt', 'mail', 'spotkan', 'raport', 'sprawdzian', 'kartkówk'],
  zdrowie: ['lekarz', 'dentyst', 'badani', 'wod', 'suplement', 'witamin'],
  sen: ['drzemk', 'odpoczyn', 'relaks', 'wyspa'],
  spacery: ['spacer', 'las', 'park', 'wycieczk', 'kroków'],
  finanse: ['budżet', 'oszczęd', 'rachun', 'faktur'],
  dom: ['kwiat', 'naprawa', 'zakupy', 'pościel', 'ogród'],
  relacje: ['randk', 'rodzic', 'znajom', 'mama', 'tata', 'babci', 'przyjaci'],
  kultura: ['teatr', 'koncert', 'wystaw', 'muzeum', 'opera'],
  muzyka: ['muzyk', 'album', 'gitar', 'pianin', 'playlist']
};
function guessCat(title) {
  const t = title.trim().toLowerCase();
  const l = logsAll().sort((a, b) => (b.u || 0) - (a.u || 0)).find(x => x.title.trim().toLowerCase() === t); if (l) return l.cat;
  const g = Object.values(D.goals).find(x => !x.del && x.title.trim().toLowerCase() === t); if (g) return g.cat;
  for (const [id, keys] of Object.entries(KEYWORDS)) if (D.cats[id] && !D.cats[id].del && keys.some(k => t.includes(k))) return id;
  for (const [id, list] of Object.entries(SUGG)) if (list.some(s => t.includes(s.toLowerCase()) || s.toLowerCase().includes(t))) return id;
  const c = cats().find(c => t.includes(c.name.toLowerCase().slice(0, 5))); if (c) return c.id;
  return 'inne';
}
function catUsage(o) {
  const u = {}; logsAll().forEach(l => { if (l.owner === o) u[l.cat] = (u[l.cat] || 0) + 1; });
  return cats().slice().sort((a, b) => (u[b.id] || 0) - (u[a.id] || 0) || (a.order || 0) - (b.order || 0));
}
function addLog(o, data) {
  const title = (data.title || '').trim(); if (!title) return;
  const before = weight(doneMap([o])[UI.sel]);
  const l = { id: uid(), owner: o, date: UI.sel, title, cat: data.cat || guessCat(title), note: data.note || '', g: data.g || '', by: V.me || '', c: Date.now() };
  UI.justAdded = l.id;
  put('logs', l, true);
  UI.qa = ''; UI.qlink = '';
  buzz(18);
  const n = before + 1;
  if (n === 5 || n === 10 || n === 15) confetti();
  if (l.g && D.goals[l.g] && isDone(D.goals[l.g], UI.sel.slice(0, 7))) { confetti(); toast(`Cel osiągnięty: <b>${esc(D.goals[l.g].title)}</b> 🎉`); }
  render(); refreshSheet();
  setTimeout(() => { UI.justAdded = ''; }, 800);
}

function viewList(o) {
  const sel = UI.sel, ym = sel.slice(0, 7); UI.month = ym;
  const isToday = sel === today();
  const map = doneMap([o]);
  const items = map[sel] || [];
  const md = monthDone(map, ym), st = streak(map), nDay = weight(items);
  const mi = parseD(sel).getMonth();
  let h = topbar(o);
  h += `<div class="hero"><h1>${greeting(o)}</h1><div class="date">${o === 'wspolne' ? esc(person('justyna').name) + ' &amp; ' + esc(person('marcin').name) + ' · ' : ''}Liczy się to, co się udało</div></div>`;
  h += `<div class="daynav"><button data-a="dstep" data-v="-1" aria-label="Poprzedni dzień">${ic('left', 20)}</button>
    <label class="dlbl"><span>${isToday ? 'Dziś' : sel === ymd(new Date(Date.now() - 864e5)) ? 'Wczoraj' : DAYS[parseD(sel).getDay()].replace(/^./, c => c.toUpperCase())}</span><small>${esc(dateLong(sel))}</small><input type="date" data-ch="seldate" value="${sel}" aria-label="Wybierz dzień"></label>
    <button data-a="dstep" data-v="1" aria-label="Następny dzień">${ic('right', 20)}</button></div>`;
  h += `<div class="mchips"><span class="mchip">✓ <b>${md.n}</b> ${thingWord(md.n)} w ${MONTHS_LOC[mi]}</span><span class="mchip"><b>${md.days}</b> ${plural(md.days, 'dzień', 'dni', 'dni')}</span>${V.showStreak && st > 1 ? `<span class="mchip">🔥 <b>${st}</b> z rzędu</span>` : ''}${!isToday ? `<button class="mchip" data-a="seltoday">↩ Dziś</button>` : ''}</div>`;
  if (V.showCal) h += calendarHtml(o, map);
  h += quickCard(o, sel, items);

  // zrobione tego dnia
  h += secHead('wins', `${isToday ? 'Zrobione dziś' : 'Zrobione'} (${nDay})`);
  if (!isClosed('wins')) {
    if (V.cheer) h += `<div class="cheer">${cheer(nDay, parseD(sel).getDate())}</div>`;
    h += items.length ? `<div class="list">${items.map(it => winCard(it)).join('')}</div>` : `<div class="empty soft"><div class="big">🌱</div><div>${isToday ? 'Wpisz wyżej albo stuknij podpowiedź – nawet drobiazg.' : 'Tego dnia nic nie zapisano. Możesz dopisać to, co pamiętasz.'}</div></div>`;
  }

  // w planie na ten dzień (cele „dni tygodnia”)
  if (V.showGoals) {
    const plan = goalsFor(o, ym).filter(g => scheduledOn(g, sel) && !dayDone(g, sel)).sort((a, b) => (a.time || '99').localeCompare(b.time || '99'));
    if (plan.length) {
      h += secHead('plan', `W planie${isToday ? ' na dziś' : ''} (${plan.length})`);
      if (!isClosed('plan')) h += `<div class="list">${plan.map(g => dayCard(g, sel)).join('')}</div>`;
    }
    h += goalsSection(o, ym);
  }
  return h;
}

function quickCard(o, sel, items) {
  const isToday = sel === today();
  const q = isToday ? `Co dziś ${VERB[o]}?` : `Co ${VERB[o]} ${dateShort(sel)}?`;
  const all = catUsage(o), n = V.quickCats === 0 || UI.qmore ? all.length : V.quickCats;
  const shown = all.slice(0, n);
  if (UI.qcat && !shown.some(c => c.id === UI.qcat)) shown.unshift(cat(UI.qcat));
  const done = items.map(i => i.title.trim().toLowerCase());
  const rec = V.showRecent ? recentTitles(o, UI.qcat, done) : [];
  const ym = sel.slice(0, 7);
  const links = V.showGoals && (UI.qcat || UI.qlink) ? goalsFor(o, ym).filter(g => (!UI.qcat || g.cat === UI.qcat || g.id === UI.qlink) && !isDone(g, ym) && !(g.kind === 'days' && !scheduledOn(g, sel))).slice(0, 6) : [];
  return `<div class="quick-card">
    <div class="qc-h">${esc(q)}</div>
    <div class="qc-in"><input id="qa" data-in="qa" value="${esc(UI.qa)}" placeholder="np. trening, 30 stron, sprzątanie kuchni" maxlength="120" autocomplete="off" enterkeyhint="done"><button class="qc-btn" data-a="qadd" aria-label="Dodaj">${ic('plus', 22, 2.4)}</button></div>
    <div class="qc-cats">${shown.map(c => `<button class="qchip ${UI.qcat === c.id ? 'on' : ''}" style="--cc:${c.color}" data-a="qcat" data-v="${c.id}">${c.emoji} ${esc(c.name)}</button>`).join('')}${V.quickCats && all.length > V.quickCats ? `<button class="qchip" data-a="qmore">${UI.qmore ? 'mniej' : 'więcej…'}</button>` : ''}</div>
    ${links.length ? `<div class="qc-sub">Zalicz też do celu</div><div class="qc-recent qc-link">${links.map(g => `<button class="rchip ${UI.qlink === g.id ? 'on' : ''}" data-a="qlink" data-v="${g.id}">${cat(g.cat).emoji} ${esc(g.title)}</button>`).join('')}</div>` : ''}
    ${rec.length ? `<div class="qc-sub">${UI.qcat ? 'Szybko dodaj' : 'Ostatnio i często'} · jedno stuknięcie</div><div class="qc-recent">${rec.map(r => `<button class="rchip" data-a="rq" data-t="${esc(r.title)}" data-c="${r.cat}">${cat(r.cat).emoji} ${esc(r.title)}</button>`).join('')}</div>` : ''}
  </div>`;
}

function winCard(it, showOwner) {
  const c = cat(it.cat);
  let meta = `<span class="tag">${c.emoji} ${esc(c.name)}</span>`;
  if (it.t && ymd(new Date(it.t)) === (it.k === 'log' ? it.l.date : it.key && it.key.length > 7 ? it.key : ymd(new Date(it.t)))) meta += `<span class="tag">${ic('clock', 14)} ${hhmm(it.t)}</span>`;
  if (it.k === 'goal') {
    const ym = it.key.length > 7 ? it.key.slice(0, 7) : it.key;
    meta += `<span class="tag goal">${ic('flag', 12)} cel${it.g.kind === 'count' ? ` · ${progress(it.g, ym).raw}/${it.g.target}` : ''}</span>`;
  } else if (it.l.g && D.goals[it.l.g] && !D.goals[it.l.g].del) meta += `<span class="tag goal">→ ${esc(D.goals[it.l.g].title)}</span>`;
  if (it.k === 'log' && it.l.note && V.showNotes) meta += `</div><div class="note">${esc(it.l.note)}`;
  const act = it.k === 'log' ? `data-a="openlog" data-v="${it.id}"` : `data-a="open" data-g="${it.g.id}"`;
  const right = showOwner ? avatar(it.o, 'sm') : (it.o === 'wspolne' && it.by ? avatar(it.by, 'sm') : '');
  return `<div class="card win ${V.catTint ? 'tint' : ''} ${UI.justAdded === it.id ? 'new' : ''}" style="--cc:${c.color}">
    <span class="chk on">${ic('check', 16, 3)}</span>
    <div class="body" ${act}><div class="title">${esc(it.title)}</div><div class="meta">${meta}</div></div>${right}</div>`;
}

const dayDone = (g, d) => !!(chkV(g.id + '@' + d) || linked(g, d));
const isClosed = k => k === 'goals' ? V.collapsed.goals !== false : !!V.collapsed[k];

function goalsSection(o, ym) {
  const all = goalsFor(o, ym), closed = isClosed('goals');
  const st = monthStats(o, ym);
  const m = MONTHS[parseD(ym + '-01').getMonth()];
  let h = `<div class="sec-h ${closed ? 'closed' : ''}"><button class="tg" data-a="collapse" data-v="goals">Cele na ${m} <span class="sub">${all.length ? (V.showPct ? Math.round(st.pct * 100) + '%' : `${st.done}/${st.n}`) : 'opcjonalne'}</span> ${ic('down', 18, 2)}</button><span class="sp"></span><button class="btn soft sm" data-a="addgoal">${ic('plus', 16, 2)} Cel</button></div>`;
  if (closed) return h;
  if (!all.length) {
    const prev = goalsFor(o, addMonths(ym, -1)).filter(g => !g.repeat).length;
    return h + `<div class="empty soft"><div>Cele są opcjonalne – wszystko, co zrobisz, i tak trafia do dziennika.<br>Możesz zaplanować np. siłownię w pn i czw albo „2 książki w miesiącu”.</div>
      <div class="row"><button class="btn soft sm" data-a="addgoal">${ic('plus', 18, 2)} Dodaj cel</button>${prev ? `<button class="btn sm" data-a="copyprev">${ic('copy', 18)} Kopiuj z ${MONTHS_GEN[parseD(addMonths(ym, -1) + '-01').getMonth()]} (${prev})</button>` : ''}</div></div>`;
  }
  if (V.showSearch && all.length > 5) h += `<label class="search">${ic('search', 20)}<input id="q" type="search" placeholder="Szukaj celu" value="${esc(UI.q)}" data-in="q" autocomplete="off"></label>`;
  if (V.showChips) {
    const used = {}; all.forEach(g => { used[g.cat] = (used[g.cat] || 0) + 1; });
    const cs = cats(true).filter(c => used[c.id]);
    if (cs.length > 1 || UI.cat) h += `<div class="chips"><button class="chip ${!UI.cat ? 'on' : ''}" data-a="catf" data-v="">Wszystkie <span class="n">${all.length}</span></button>${cs.map(c => `<button class="chip ${UI.cat === c.id ? 'on' : ''}" data-a="catf" data-v="${c.id}">${c.emoji} ${esc(c.name)} <span class="n">${used[c.id]}</span></button>`).join('')}</div>`;
  }
  const gs = all.filter(matches);
  const open = gs.filter(g => !(V.doneMode !== 'inline' && isDone(g, ym)));
  const done = gs.filter(g => isDone(g, ym));
  h += open.length ? groupList(sortGoals(open, ym), ym) : `<div class="empty soft">${gs.length ? '🎉 Wszystkie cele osiągnięte!' : 'Brak celów pasujących do filtra.'}</div>`;
  if (V.doneMode === 'section' && done.length) {
    h += `<div class="cat-h">Osiągnięte <span class="n">${done.length}</span></div><div class="list">${sortGoals(done, ym).map(g => goalCard(g, ym)).join('')}</div>`;
  }
  return h;
}

function secHead(key, title) {
  return `<div class="sec-h ${isClosed(key) ? 'closed' : ''}"><button class="tg" data-a="collapse" data-v="${key}">${esc(title)} ${ic('down', 18, 2)}</button></div>`;
}

function groupList(gs, ym) {
  if (!V.groupByCat) return `<div class="list">${gs.map(g => goalCard(g, ym)).join('')}</div>`;
  const groups = {};
  gs.forEach(g => { (groups[g.cat] = groups[g.cat] || []).push(g); });
  return cats(true).concat([cat('inne')]).filter((c, i, a) => groups[c.id] && a.indexOf(c) === i)
    .map(c => `<div class="cat-h">${c.emoji} ${esc(c.name)} <span class="n">${groups[c.id].length}</span></div><div class="list">${groups[c.id].map(g => goalCard(g, ym)).join('')}</div>`).join('');
}

function metaHtml(g, extra = '') {
  const c = cat(g.cat);
  const parts = [];
  if (g.kind === 'days') parts.push(`<span class="when">${ic('cal', 15)} ${esc(daysLabel(g.days))}${g.time ? ' · ' + esc(g.time) : ''}</span>`);
  else if (g.time) parts.push(`<span class="when">${ic('clock', 15)} ${esc(g.time)}</span>`);
  if (!V.groupByCat || extra === 'day') parts.push(`<span class="tag">${c.emoji} ${esc(c.name)}</span>`);
  if (g.prio === 2) parts.push(`<span class="flag">${ic('flag', 13)} Ważne</span>`);
  if (g.repeat) parts.push(`<span class="tag" title="Powtarza się co miesiąc">${ic('repeat', 14)}</span>`);
  return parts.length ? `<div class="meta">${parts.join('')}</div>` : '';
}

function byHtml(c) {
  if (!c || !c.by || !(c.v > 0)) return '';
  return `<span class="by">${avatar(c.by, 'sm')}</span>`;
}

function dayCard(g, date) {
  const c = cat(g.cat), key = g.id + '@' + date, k = chk(key), on = !!(k && k.v);
  return `<div class="card ${V.catTint ? 'tint' : ''} ${on ? 'done' : ''}" style="--cc:${c.color}">
    <button class="chk ${on ? 'on' : ''}" data-a="tickday" data-g="${g.id}" data-d="${date}" aria-label="Odhacz">${ic('check', 16, 3)}</button>
    <div class="body" data-a="open" data-g="${g.id}"><div class="title">${esc(g.title)}</div>${metaHtml(g, 'day')}</div>
    ${g.owner === 'wspolne' ? byHtml(k) : ''}
  </div>`;
}

function goalCard(g, ym) {
  const c = cat(g.cat), p = progress(g, ym), done = p.pct >= 1;
  let left = '', right = '', below = '';
  if (g.kind === 'count') {
    left = `<button class="chk ${done ? 'on' : ''}" data-a="inc" data-g="${g.id}" aria-label="Dodaj jeden">${done ? ic('check', 16, 3) : ''}</button>`;
    right = `<div class="stepper"><button data-a="dec" data-g="${g.id}" aria-label="Mniej">${ic('minus', 18, 2)}</button><b>${p.raw}/${p.total}</b><button data-a="inc" data-g="${g.id}" aria-label="Więcej">${ic('plus', 18, 2)}</button></div>`;
    below = `<div class="bar"><i style="width:${p.pct * 100}%"></i></div>`;
  } else if (g.kind === 'days') {
    left = `<button class="chk ${done ? 'on' : ''}" data-a="open" data-g="${g.id}" aria-label="Szczegóły">${ic('check', 16, 3)}</button>`;
    right = `<div class="mini"><b>${p.done}/${p.total}</b>${plural(p.total, 'raz', 'razy', 'razy')}</div>`;
    below = `<div class="bar"><i style="width:${p.pct * 100}%"></i></div>`;
  } else {
    const k = chk(g.id + '@' + ym);
    left = `<button class="chk ${done ? 'on' : ''}" data-a="tick" data-g="${g.id}" aria-label="Odhacz">${ic('check', 16, 3)}</button>`;
    if (g.owner === 'wspolne') right = byHtml(k);
  }
  return `<div class="card ${V.catTint ? 'tint' : ''} ${done ? 'done' : ''}" style="--cc:${c.color}">
    ${left}
    <div class="body" data-a="open" data-g="${g.id}"><div class="title">${esc(g.title)}</div>${metaHtml(g)}${V.showNotes && g.note ? `<div class="note">${esc(g.note)}</div>` : ''}${below}</div>
    ${right}
  </div>`;
}

/* ---------- kalendarz ---------- */
function calendarHtml(o, map) {
  const mode = UI.calOpen || V.calMode;
  const sel = UI.sel, ws = +V.weekStart;
  const order = [0, 1, 2, 3, 4, 5, 6].map(i => (i + ws) % 7);
  let days = [];
  if (mode === 'week') {
    const d = parseD(sel); const off = (d.getDay() - ws + 7) % 7; d.setDate(d.getDate() - off);
    for (let i = 0; i < 7; i++) { days.push(ymd(d)); d.setDate(d.getDate() + 1); }
  } else {
    const ym = sel.slice(0, 7);
    const first = parseD(ym + '-01'); const off = (first.getDay() - ws + 7) % 7; first.setDate(1 - off);
    const n = Math.ceil((off + dim(ym)) / 7) * 7;
    for (let i = 0; i < n; i++) { days.push(ymd(first)); first.setDate(first.getDate() + 1); }
  }
  const gsAll = Object.values(D.goals).filter(g => g.owner === o && g.kind === 'days' && !g.del);
  const cell = s => {
    const nd = Math.min(4, (map[s] || []).length);
    const plan = V.showGoals ? gsAll.filter(g => scheduledOn(g, s) && !dayDone(g, s)).length : 0;
    const dots = '<i class="d"></i>'.repeat(nd) + '<i></i>'.repeat(Math.min(4 - nd, plan));
    const cls = [s === today() ? 'today' : '', s === sel ? 'sel' : '', mode === 'month' && s.slice(0, 7) !== sel.slice(0, 7) ? 'out' : ''].join(' ');
    return `<button class="cal-day ${cls}" data-a="selday" data-v="${s}"><span class="num">${parseD(s).getDate()}</span><span class="cal-dots">${dots}</span></button>`;
  };
  return `<div class="cal">
    <div class="cal-h"><button class="t" data-a="calmode">${monthLabel(sel.slice(0, 7))} ${ic(mode === 'week' ? 'down' : 'up', 18, 2)}</button>
      <div class="acts"><button data-a="calstep" data-v="-1" aria-label="Wstecz">${ic('left', 18)}</button><button data-a="calstep" data-v="1" aria-label="Dalej">${ic('right', 18)}</button></div></div>
    <div class="cal-grid">${order.map(i => `<div class="wd">${DLETTER[i]}</div>`).join('')}${days.map(cell).join('')}</div>
    <div class="cal-legend"><span><i class="d"></i> zrobione</span>${V.showGoals ? '<span><i></i> w planie</span>' : ''}</div>
  </div>`;
}

/* ---------- bilans ---------- */
function viewStats() {
  const ym = UI.month, mi = parseD(ym + '-01').getMonth();
  let h = `<div class="topbar"><button data-a="whoami">${avatar(V.me || 'wspolne')}</button><div class="pillbar"><button class="ibtn" data-a="syncnow">${ic('cloud')}${syncDot()}</button><button class="ibtn" data-a="share" title="Udostępnij">${ic('share')}</button><button class="ibtn" data-a="menu">${ic('more')}</button></div></div>`;
  h += `<div class="hero"><h1>Bilans miesiąca</h1><div class="date">Wszystko, co się udało</div></div>`;
  h += `<div class="monthnav"><div class="m"><button data-a="month" data-v="-1">${ic('left', 20)}</button><span class="lbl">${monthLabel(ym)}</span><button data-a="month" data-v="1">${ic('right', 20)}</button></div></div>`;
  OWNERS.forEach(o => {
    const mp = doneMap([o]), md = monthDone(mp, ym), st = streak(mp), p = person(o);
    const cc = {}; Object.keys(mp).forEach(d => { if (d.slice(0, 7) === ym) mp[d].forEach(i => { cc[i.cat] = (cc[i.cat] || 0) + i.w; }); });
    const top = Object.entries(cc).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([c, n]) => `${cat(c).emoji}<small>${n}</small>`).join(' ');
    h += `<button class="statcard" style="width:100%;text-align:left" data-a="tab" data-v="${o}"><div class="bign" style="--pc:${p.color}">${md.n}</div><div style="min-width:0"><h4>${esc(p.name)}</h4><p>${thingWord(md.n)} · ${md.days} ${plural(md.days, 'dzień aktywny', 'dni aktywne', 'dni aktywnych')}${ym === thisMonth() && st > 1 && V.showStreak ? ` · 🔥 ${st}` : ''}</p>${top ? `<p class="topcats">${top}</p>` : ''}</div></button>`;
  });
  const owners = UI.bf ? [UI.bf] : OWNERS;
  const map = doneMap(owners);
  h += `<div class="chips" style="margin-top:14px"><button class="chip ${!UI.bf ? 'on' : ''}" data-a="bf" data-v="">Wszyscy</button>${OWNERS.map(o => `<button class="chip ${UI.bf === o ? 'on' : ''}" data-a="bf" data-v="${o}">${esc(person(o).name)}</button>`).join('')}</div>`;
  // kategorie
  const per = {};
  Object.keys(map).forEach(d => { if (d.slice(0, 7) === ym) map[d].forEach(i => { per[i.cat] = (per[i.cat] || 0) + i.w; }); });
  const ck = Object.entries(per).sort((a, b) => b[1] - a[1]);
  if (ck.length) {
    const mx = ck[0][1];
    h += `<div class="sec-title">Kategorie</div><div class="rows">${ck.map(([id, n]) => { const c = cat(id); return `<div class="cbar" style="--cc:${c.color}"><span style="font-size:20px">${c.emoji}</span><div><div class="nm">${esc(c.name)}</div><div class="bar"><i style="width:${n / mx * 100}%"></i></div></div><span class="vv">${n}</span></div>`; }).join('')}</div>`;
  }
  // aktywność
  const mx = Math.max(1, ...Object.keys(map).filter(d => d.slice(0, 7) === ym).map(d => weight(map[d])));
  const ws = +V.weekStart, first = parseD(ym + '-01'), off = (first.getDay() - ws + 7) % 7;
  let cells = [0, 1, 2, 3, 4, 5, 6].map(i => `<i class="wd">${DLETTER[(i + ws) % 7]}</i>`).join('');
  for (let i = 0; i < off; i++) cells += '<i class="wd"></i>';
  for (let i = 1; i <= dim(ym); i++) { const s = ym + '-' + pad(i), n = weight(map[s]); cells += `<i title="${n}" data-a="gotoday2" data-v="${s}" style="cursor:pointer;${n ? `background:color-mix(in srgb, var(--accent) ${20 + 70 * n / mx}%, var(--surface));color:${n / mx > .5 ? '#fff' : 'var(--text)'}` : ''}">${i}</i>`; }
  h += `<div class="sec-title">Aktywność</div><div class="rows"><div class="heat">${cells}</div></div>`;
  // dziennik miesiąca
  const days = Object.keys(map).filter(d => d.slice(0, 7) === ym && map[d].length).sort().reverse();
  h += `<div class="sec-title">Dziennik – ${MONTHS[mi]}</div>`;
  h += days.length ? `<div class="rows">${days.map(d => `<div class="dayh"><span>${esc(dateLong(d).replace(/ \d{4}$/, ''))}</span><span>${weight(map[d])}</span></div>${map[d].map(it => { const c = cat(it.cat); return `<div class="catrow" style="--cc:${c.color};cursor:pointer" ${it.k === 'log' ? `data-a="openlog" data-v="${it.id}"` : `data-a="open" data-g="${it.g.id}"`}><span class="e">${c.emoji}</span><span class="n">${esc(it.title)}<small>${esc(person(it.o).name)}${it.k === 'goal' ? ' · cel' + (it.g.kind === 'count' ? ` ×${it.w}` : '') : ''}${it.by && it.o === 'wspolne' ? ' · ' + esc(person(it.by).name) : ''}</small></span></div>`; }).join('')}`).join('')}</div>` : `<div class="empty soft">W tym miesiącu jeszcze nic nie zapisano.</div>`;
  // cele (opcjonalnie)
  if (V.showGoals) {
    const rows = OWNERS.map(o => ({ o, s: monthStats(o, ym) })).filter(x => x.s.n);
    if (rows.length) h += `<div class="sec-title">Cele <span class="hint" style="font-family:var(--body)">· opcjonalne</span></div><div class="rows">${rows.map(({ o, s }) => `<div class="cbar" style="--cc:${person(o).color}">${avatar(o, 'sm')}<div><div class="nm">${esc(person(o).name)}</div>${V.showPct ? `<div class="bar"><i style="width:${s.pct * 100}%"></i></div>` : ''}</div><span class="vv">${s.done} z ${s.n}${V.showPct ? ` · ${Math.round(s.pct * 100)}%` : ''}</span></div>`).join('')}</div>`;
  }
  return h;
}

function summaryText(ym) {
  let t = `✅ Odhaczone – ${monthLabel(ym)}\n`;
  OWNERS.forEach(o => {
    const mp = doneMap([o]), md = monthDone(mp, ym); if (!md.n) return;
    t += `\n${person(o).name}: ${md.n} ${thingWord(md.n)}, ${md.days} ${plural(md.days, 'aktywny dzień', 'aktywne dni', 'aktywnych dni')}\n`;
    const f = {};
    Object.keys(mp).forEach(d => { if (d.slice(0, 7) === ym) mp[d].forEach(i => { const k = i.title.trim(); f[k] = f[k] || { n: 0, cat: i.cat }; f[k].n += i.w; }); });
    Object.entries(f).sort((a, b) => b[1].n - a[1].n).forEach(([k, x]) => { t += `${cat(x.cat).emoji} ${k}${x.n > 1 ? ' ×' + x.n : ''}\n`; });
  });
  return t;
}

/* ======================================================================
   JADŁOSPIS
   ====================================================================== */
const DEF_SLOTS = [
  { id: 'sniadanie', name: 'Śniadanie', emoji: '🍳' },
  { id: 'obiad', name: 'Obiad', emoji: '🍲' },
  { id: 'kolacja', name: 'Kolacja', emoji: '🥗' },
  { id: 'przekaska', name: 'Przekąska', emoji: '🍎' }
];
const slots = () => ((D.cfg.mealcfg && D.cfg.mealcfg.slots) || DEF_SLOTS).filter(s => !s.del);
const slotOf = id => slots().find(s => s.id === id) || { id, name: id, emoji: '🍽️' };
const mealsOn = d => Object.values(D.meals).filter(m => !m.del && m.date === d).sort((a, b) => (a.c || 0) - (b.c || 0));
function weekOf(d) { const x = parseD(d), off = (x.getDay() - +V.weekStart + 7) % 7; x.setDate(x.getDate() - off); const out = []; for (let i = 0; i < 7; i++) { out.push(ymd(x)); x.setDate(x.getDate() + 1); } return out; }
const addDays = (d, n) => { const x = parseD(d); x.setDate(x.getDate() + n); return ymd(x); };
function mealHistory(exclude) {
  const f = {};
  Object.values(D.meals).forEach(m => { if (m.del) return; const k = m.title.trim().toLowerCase(); const x = f[k] = f[k] || { title: m.title.trim(), n: 0, t: 0, m }; x.n++; if ((m.u || 0) > x.t) { x.t = m.u || 0; x.m = m; } });
  return Object.values(f).filter(x => !(exclude || []).includes(x.title.toLowerCase())).sort((a, b) => b.n - a.n || b.t - a.t);
}
function dayHead(d) { return d === today() ? 'Dziś' : d === addDays(today(), 1) ? 'Jutro' : d === addDays(today(), -1) ? 'Wczoraj' : DAYS[parseD(d).getDay()].replace(/^./, c => c.toUpperCase()); }

function viewMeals() {
  const sel = UI.msel, week = weekOf(sel), td = today();
  let h = topbar(V.me || 'wspolne');
  h += `<div class="hero"><h1>Jadłospis</h1><div class="date">Plan posiłków – ${esc(weekLabel(week))}</div></div>`;
  h += `<div class="wstrip"><button class="wnav" data-a="mweek" data-v="-7" aria-label="Poprzedni tydzień">${ic('left', 18)}</button>${week.map(d => {
    const ms = mealsOn(d), dn = ms.filter(m => m.done).length;
    return `<button class="wday ${d === sel ? 'sel' : ''} ${d === td ? 'today' : ''}" data-a="mday" data-v="${d}"><small>${DSHORT[parseD(d).getDay()]}</small><b>${parseD(d).getDate()}</b><span class="cal-dots">${'<i class="d"></i>'.repeat(Math.min(3, dn))}${'<i></i>'.repeat(Math.min(3 - Math.min(3, dn), ms.length - dn))}</span></button>`;
  }).join('')}<button class="wnav" data-a="mweek" data-v="7" aria-label="Następny tydzień">${ic('right', 18)}</button></div>`;
  h += `<div class="seg" style="margin-bottom:14px"><button class="${UI.mmode === 'day' ? 'on' : ''}" data-a="mmode" data-v="day">Dzień</button><button class="${UI.mmode === 'week' ? 'on' : ''}" data-a="mmode" data-v="week">Cały tydzień</button></div>`;
  if (UI.mmode === 'week') {
    h += `<div class="list">${week.map(d => {
      const ms = mealsOn(d);
      return `<div class="card wk ${d === td ? 'tint' : ''}" style="--cc:var(--accent)"><div class="body" data-a="mday2" data-v="${d}"><div class="title">${dayHead(d)} <span class="hint">${esc(dateShort(d))}</span></div>
        ${ms.length ? `<div class="wk-meals">${slots().map(s => { const xs = ms.filter(m => m.slot === s.id); return xs.length ? `<div><span>${s.emoji}</span> ${xs.map(m => `<span class="${m.done ? 'strike' : ''}">${esc(m.title)}</span>`).join(', ')}</div>` : ''; }).join('')}${ms.filter(m => !slots().some(s => s.id === m.slot)).map(m => `<div><span>🍽️</span> ${esc(m.title)}</div>`).join('')}</div>` : `<div class="hint">Nic nie zaplanowano – stuknij, by dodać</div>`}</div></div>`;
    }).join('')}</div>`;
  } else {
    const ms = mealsOn(sel);
    h += `<div class="sec-h"><span>${dayHead(sel)}, ${esc(dateShort(sel))}</span><span class="sp"></span>${ms.length ? `<span class="sub">${ms.filter(m => m.done).length}/${ms.length} ✓</span>` : ''}</div>`;
    slots().forEach(s => {
      const xs = ms.filter(m => m.slot === s.id);
      h += `<div class="slot"><div class="slot-h">${s.emoji} ${esc(s.name)}</div>${xs.map(mealCard).join('')}
        <div class="slot-add"><input id="ma-${s.id}" data-in="ma" data-slot="${s.id}" value="${esc((UI.ma || {})[s.id] || '')}" placeholder="+ dodaj do: ${esc(s.name.toLowerCase())}" maxlength="100" autocomplete="off" enterkeyhint="done">${(UI.ma || {})[s.id] ? `<button class="qc-btn sm" data-a="madd" data-v="${s.id}">${ic('plus', 18, 2.4)}</button>` : ''}</div></div>`;
    });
    const orphan = ms.filter(m => !slots().some(s => s.id === m.slot));
    if (orphan.length) h += `<div class="slot"><div class="slot-h">🍽️ Inne</div>${orphan.map(mealCard).join('')}</div>`;
    const fav = mealHistory(ms.map(m => m.title.toLowerCase())).slice(0, 10);
    if (fav.length) h += `<div class="qc-sub" style="margin-top:18px">Często jemy · stuknij, by zaplanować</div><div class="qc-recent">${fav.map(f => `<button class="rchip" data-a="mfav" data-t="${esc(f.title)}">${esc(f.title)}</button>`).join('')}</div>`;
  }
  h += `<div class="tools"><button class="btn sm" data-a="mcopyweek">${ic('copy', 16)} Kopiuj poprzedni tydzień</button><button class="btn sm" data-a="mtoshop">🛒 Składniki tygodnia → zakupy</button>${UI.mmode === 'day' && mealsOn(sel).length ? `<button class="btn sm" data-a="mclearday">${ic('trash', 16)} Wyczyść dzień</button>` : ''}</div>`;
  return h;
}
function weekLabel(week) { const a = parseD(week[0]), b = parseD(week[6]); return a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()} ${MONTHS_GEN[b.getMonth()]}` : `${a.getDate()} ${MONTHS_GEN[a.getMonth()]} – ${b.getDate()} ${MONTHS_GEN[b.getMonth()]}`; }
function mealCard(m) {
  const n = (m.ingr || '').split('\n').filter(x => x.trim()).length;
  return `<div class="card meal ${m.done ? 'done' : ''}" style="--cc:var(--accent)">
    <button class="chk ${m.done ? 'on' : ''}" data-a="mtick" data-v="${m.id}" aria-label="Odhacz">${ic('check', 16, 3)}</button>
    <div class="body" data-a="mopen" data-v="${m.id}"><div class="title">${esc(m.title)}</div>${n || m.note ? `<div class="meta">${n ? `<span class="tag">🧺 ${n} ${plural(n, 'składnik', 'składniki', 'składników')}</span>` : ''}${m.note ? `<span class="tag">${ic('note', 14)} przepis</span>` : ''}</div>` : ''}</div>
    ${m.done && m.by ? avatar(m.by, 'sm') : ''}</div>`;
}
function addMeal(slot, title, extra = {}) {
  title = (title || '').trim(); if (!title) return;
  const prev = mealHistory().find(x => x.title.toLowerCase() === title.toLowerCase());
  const m = Object.assign({ id: uid(), date: UI.msel, slot, title, note: prev ? prev.m.note || '' : '', ingr: prev ? prev.m.ingr || '' : '', done: false, by: '', addedBy: V.me, c: Date.now() }, extra);
  put('meals', m, true); buzz(12); render();
}

let MF = null;
function openMealForm(m, preset = {}) {
  MF = m ? clone(m) : Object.assign({ id: '', date: UI.msel, slot: slots()[0].id, title: '', note: '', ingr: '', done: false }, preset);
  MF.isNew = !m;
  openSheet(mealFormHtml, { focus: m || MF.title ? null : '#mf-title' });
}
function mealFormHtml() {
  const fav = MF.isNew ? mealHistory([(MF.title || '').toLowerCase()]).slice(0, 8) : [];
  return `<div class="sh-top"><button class="ibtn" data-a="closesheet">${ic('x')}</button><h2>${MF.isNew ? 'Nowy posiłek' : 'Posiłek'}</h2><button class="btn pri sm" data-a="msave">Zapisz</button></div>
  <div class="seg">${slots().map(s => `<button class="${MF.slot === s.id ? 'on' : ''}" data-a="mf" data-k="slot" data-v="${s.id}">${s.emoji} ${esc(s.name)}</button>`).join('')}</div>
  <div class="hcard"><div class="lbl">${esc(dayHead(MF.date))}, ${esc(dateShort(MF.date))}</div><input class="ttl" id="mf-title" data-mi="title" value="${esc(MF.title)}" placeholder="Co jemy?" maxlength="100" autocomplete="off">
    ${fav.length ? `<div class="sugg">${fav.map(f => `<button data-a="mfsugg" data-t="${esc(f.title)}">+ ${esc(f.title)}</button>`).join('')}</div>` : ''}</div>
  <div class="rows">
    <div class="row"><label for="mf-date">Dzień</label><input id="mf-date" class="narrow" type="date" data-mi="date" value="${esc(MF.date)}" style="max-width:170px"></div>
    <div class="row"><div><label>Zrobione / zjedzone</label></div><label class="toggle"><input type="checkbox" data-mc="done" ${MF.done ? 'checked' : ''}><span></span></label></div>
    <div class="row col"><label for="mf-ingr">Składniki <span class="hint">(jeden w linii)</span></label><textarea id="mf-ingr" data-mi="ingr" placeholder="makaron&#10;pomidory&#10;parmezan">${esc(MF.ingr || '')}</textarea>
      <button class="btn soft sm" data-a="mfshop">🛒 Dodaj składniki do zakupów</button></div>
    <div class="row col"><label for="mf-note">Przepis, link, uwagi</label><textarea id="mf-note" data-mi="note" placeholder="https://… albo krótki przepis">${esc(MF.note || '')}</textarea>${MF.note && /https?:/.test(MF.note) ? `<div class="hint">${linkify(esc(MF.note))}</div>` : ''}</div>
  </div>
  ${MF.isNew ? '' : `<button class="btn danger block" data-a="mdel">${ic('trash', 18)} Usuń</button><div style="height:8px"></div>`}
  <button class="btn pri block" data-a="msave">${ic('check', 18, 2.4)} Zapisz</button>`;
}
function saveMeal() {
  const t = (MF.title || '').trim(); if (!t) { toast('Wpisz nazwę posiłku'); return; }
  const base = MF.isNew ? { id: uid(), c: Date.now(), addedBy: V.me } : D.meals[MF.id];
  const m = Object.assign({}, base, { date: MF.date || UI.msel, slot: MF.slot, title: t, note: (MF.note || '').trim(), ingr: (MF.ingr || '').trim(), done: !!MF.done, by: MF.done ? (base.by || V.me) : '' });
  put('meals', m); MF = null; closeSheet();
}
function ingrToShop(lines, src) {
  const have = shopItems(UI.slist).filter(s => !s.done).map(s => s.title.toLowerCase());
  let n = 0;
  lines.map(x => x.trim()).filter(Boolean).forEach((line, i) => {
    const p = parseQty(line);
    if (have.includes(p.title.toLowerCase())) return;
    have.push(p.title.toLowerCase());
    put('shop', { id: uid(), list: UI.slist || shopLists()[0].id, title: p.title, qty: p.qty, grp: guessGrp(p.title), note: src || '', done: false, addedBy: V.me, c: Date.now() + i }, true);
    n++;
  });
  render();
  toast(n ? `Dodano do zakupów: ${n} ${plural(n, 'produkt', 'produkty', 'produktów')}` : 'Te produkty już są na liście');
}

/* ======================================================================
   ZAKUPY
   ====================================================================== */
const DEF_GROUPS = [
  ['warzywa', 'Warzywa i owoce', '🥦', ['pomidor', 'ogór', 'sałat', 'marchew', 'cebul', 'czosn', 'ziemniak', 'papryk', 'jabł', 'banan', 'cytryn', 'pomarań', 'owoc', 'warzyw', 'brokuł', 'kapust', 'pietruszk', 'koperek', 'szczypior', 'awokad', 'grusz', 'winogr', 'trusk', 'malin', 'borówk', 'cukini', 'bakłażan', 'por ', 'seler', 'pieczark', 'grzyb', 'rzodkiew', 'buraki', 'szpinak', 'rukol', 'kiwi', 'mandaryn', 'limonk', 'imbir', 'bazyli']],
  ['pieczywo', 'Pieczywo', '🍞', ['chleb', 'bułk', 'bagiet', 'rogal', 'tortill', 'pieczyw', 'chałk', 'grahamk', 'drożdżów']],
  ['nabial', 'Nabiał i jajka', '🧀', ['mleko', 'ser', 'jogurt', 'kefir', 'śmietan', 'masło', 'jaj', 'twaróg', 'twarog', 'maślank', 'mozzarell', 'parmezan', 'feta', 'serek', 'skyr']],
  ['mieso', 'Mięso i ryby', '🍗', ['kurczak', 'mięso', 'mielon', 'wołow', 'wieprz', 'szynk', 'kiełbas', 'boczek', 'ryb', 'łosoś', 'tuńczyk', 'dorsz', 'indyk', 'parówk', 'pierś', 'udk', 'schab', 'krewetk', 'salami']],
  ['suche', 'Produkty suche', '🍝', ['makaron', 'ryż', 'kasz', 'mąk', 'cukier', 'płatki', 'owsian', 'fasol', 'ciecierzyc', 'soczewic', 'konserw', 'pomidory w puszce', 'passat', 'kawa', 'herbat', 'kakao', 'musli', 'orzech', 'olej', 'oliw', 'ocet', 'bułka tarta', 'drożdże']],
  ['mrozone', 'Mrożonki', '🧊', ['mrożon', 'lody', 'pierogi', 'frytki', 'pizza']],
  ['napoje', 'Napoje', '🧃', ['woda', 'sok', 'piwo', 'wino', 'napój', 'cola', 'lemoniad', 'napoje']],
  ['slodycze', 'Słodycze i przekąski', '🍫', ['czekolad', 'ciastk', 'chips', 'baton', 'cukierk', 'żelk', 'paluszk', 'wafel', 'krakers']],
  ['przyprawy', 'Przyprawy i sosy', '🧂', ['sól', 'pieprz', 'przypraw', 'ketchup', 'majonez', 'musztard', 'sos', 'oregano', 'curry', 'papryka słodka', 'cynamon', 'bulion', 'kostk']],
  ['chemia', 'Chemia i dom', '🧴', ['papier', 'ręczni', 'płyn', 'proszek', 'kapsułk', 'worki', 'gąbk', 'domestos', 'zmywark', 'folia', 'baterie', 'żarów', 'środek', 'chusteczk']],
  ['higiena', 'Higiena', '🪥', ['szampon', 'mydło', 'pasta', 'szczoteczk', 'dezodorant', 'krem', 'żel pod', 'płatki kosmet', 'patyczki', 'podpaski', 'tampony', 'maszynk', 'nić']],
  ['inne', 'Inne', '🛒', []]
];
const GRP_EMOJI = ['🛒', '🥦', '🍎', '🍞', '🧀', '🥚', '🍗', '🐟', '🍝', '🥫', '🧊', '🧃', '☕', '🍷', '🍫', '🧂', '🧴', '🪥', '💊', '🐱', '🐶', '👶', '🌱', '🏠', '🔧', '🎁', '📚', '🧦', '🥖', '🍕', '🥗', '🌶️'];
function groups() {
  const c = D.cfg.shopgrp;
  let gs = c && c.groups ? c.groups.filter(g => !g.del) : DEF_GROUPS.map(g => ({ id: g[0], name: g[1], emoji: g[2], kw: g[3] }));
  if (!gs.some(g => g.id === 'inne')) gs = gs.concat([{ id: 'inne', name: 'Inne', emoji: '🛒', kw: [] }]);
  return gs;
}
function grpCfg() { return clone(D.cfg.shopgrp && D.cfg.shopgrp.groups ? D.cfg.shopgrp : { id: 'shopgrp', groups: groups() }); }
const grp = id => { const gs = groups(); return gs.find(g => g.id === id) || gs.find(g => g.id === 'inne'); };
const shopLists = () => ((D.cfg.shopcfg && D.cfg.shopcfg.lists) || [{ id: 'main', name: 'Zakupy', emoji: '🛒' }]).filter(l => !l.del);
const shopItems = list => Object.values(D.shop).filter(s => !s.del && (s.list || 'main') === list);
function guessGrp(title) {
  const t = ' ' + title.toLowerCase() + ' ';
  const prev = Object.values(D.shop).filter(s => s.title.toLowerCase() === title.toLowerCase()).sort((a, b) => (b.u || 0) - (a.u || 0))[0];
  if (prev && prev.grp) return prev.grp;
  for (const g of groups()) if ((g.kw || []).some(k => k && t.includes(k.toLowerCase()))) return g.id;
  return 'inne';
}
function parseQty(s) {
  s = s.trim();
  let m = s.match(/^(\d+([.,]\d+)?\s*(szt|kg|dag|g|l|ml|op|opak|paczk[ia]?|puszk[ia]?|butelk[ia]?)?\.?)\s+(.+)$/i);
  if (m) return { qty: m[1].trim(), title: m[4].trim() };
  m = s.match(/^(.+?)\s+(x\s*\d+|×\s*\d+|\d+([.,]\d+)?\s*(szt|kg|dag|g|l|ml|op|opak|paczk[ia]?|puszk[ia]?|butelk[ia]?)\.?)$/i);
  if (m) return { qty: m[2].replace(/^[x×]\s*/i, '×').trim(), title: m[1].trim() };
  return { qty: '', title: s };
}
function addShop(text) {
  const p = parseQty(text || ''); if (!p.title) return;
  const list = UI.slist || shopLists()[0].id;
  const dup = shopItems(list).find(s => !s.done && s.title.toLowerCase() === p.title.toLowerCase());
  if (dup) { toast(`„${esc(p.title)}” już jest na liście`); return; }
  put('shop', { id: uid(), list, title: p.title, qty: p.qty, grp: guessGrp(p.title), note: '', done: false, addedBy: V.me, c: Date.now() }, true);
  UI.sq = ''; buzz(10); render();
}
function shopFreq(list, exclude) {
  const f = {};
  Object.values(D.shop).forEach(s => { if ((s.list || 'main') !== list) return; const k = s.title.toLowerCase(); f[k] = f[k] || { title: s.title, n: 0, t: 0 }; f[k].n++; f[k].t = Math.max(f[k].t, s.c || 0); });
  return Object.values(f).filter(x => !exclude.includes(x.title.toLowerCase())).sort((a, b) => b.n - a.n || b.t - a.t);
}

function viewShop() {
  if (!shopLists().some(l => l.id === UI.slist)) UI.slist = shopLists()[0].id;
  const list = UI.slist, items = shopItems(list);
  const todo = items.filter(s => !s.done), got = items.filter(s => s.done).sort((a, b) => (b.u || 0) - (a.u || 0));
  let h = topbar(V.me || 'wspolne');
  h += `<div class="hero"><h1>Zakupy</h1><div class="date">${todo.length ? `${todo.length} ${plural(todo.length, 'rzecz', 'rzeczy', 'rzeczy')} do kupienia` : 'Lista jest pusta'}</div></div>`;
  const ls = shopLists();
  h += `<div class="chips">${ls.map(l => { const n = shopItems(l.id).filter(s => !s.done).length; return `<button class="chip ${l.id === list ? 'on' : ''}" data-a="slist" data-v="${l.id}">${esc(l.emoji || '🛒')} ${esc(l.name)}${n ? ` <span class="n">${n}</span>` : ''}</button>`; }).join('')}<button class="chip" data-a="slistadd">${ic('plus', 16, 2)} Lista</button></div>`;
  h += `<div class="quick-card"><div class="qc-in"><input id="sq" data-in="sq" value="${esc(UI.sq)}" placeholder="Dodaj, np. mleko 2 l, 6 jajek" maxlength="80" autocomplete="off" enterkeyhint="done"><button class="qc-btn" data-a="sadd" aria-label="Dodaj">${ic('plus', 22, 2.4)}</button></div>`;
  const fr = shopFreq(list, todo.map(s => s.title.toLowerCase())).slice(0, 12);
  h += fr.length ? `<div class="qc-sub">Często kupujemy · stuknij, by dodać</div><div class="qc-recent">${fr.map(f => `<button class="rchip" data-a="sfreq" data-t="${esc(f.title)}">${grp(guessGrp(f.title)).emoji} ${esc(f.title)}</button>`).join('')}</div>` : `<div class="hint" style="margin:10px 2px 0">Dział sklepu dobiera się sam. Ilość możesz wpisać przed albo po nazwie.</div>`;
  h += `</div>`;
  if (!todo.length && !got.length) h += `<div class="empty soft" style="margin-top:14px"><div class="big">🧺</div><div>Dopisz pierwszy produkt. Lista jest wspólna – widzicie ją oboje.</div></div>`;
  if (todo.length) {
    if (V.shopGroup) {
      groups().forEach(g => { const xs = todo.filter(s => grp(s.grp).id === g.id).sort((a, b) => (a.c || 0) - (b.c || 0)); if (xs.length) h += `<div class="cat-h">${esc(g.emoji)} ${esc(g.name)} <span class="n">${xs.length}</span></div><div class="rows">${xs.map(shopRow).join('')}</div>`; });
      h += `<div class="tools" style="margin-top:6px"><button class="btn sm" data-a="grplist">${ic('edit', 16)} Działy sklepu</button></div>`;
    } else h += `<div class="rows" style="margin-top:14px">${todo.sort((a, b) => (a.c || 0) - (b.c || 0)).map(shopRow).join('')}</div>`;
  }
  if (got.length) {
    h += `<div class="sec-h ${isClosed('cart') ? 'closed' : ''}"><button class="tg" data-a="collapse" data-v="cart">W koszyku (${got.length}) ${ic('down', 18, 2)}</button><span class="sp"></span><button class="btn sm" data-a="sclear">${ic('trash', 16)} Wyczyść</button></div>`;
    if (!isClosed('cart')) h += `<div class="rows">${got.map(shopRow).join('')}</div>`;
  }
  h += `<div class="tools"><button class="btn sm" data-a="sshare">${ic('share', 16)} Wyślij listę</button>${hasPush(otherPerson()) ? `<button class="btn sm" data-a="msgquick" data-t="🛒 Jestem w sklepie – coś jeszcze kupić?">🛒 „Jestem w sklepie”</button>` : ''}</div>`;
  return h;
}
function shopRow(s) {
  return `<div class="srow ${s.done ? 'done' : ''}"><button class="chk ${s.done ? 'on' : ''}" style="--cc:var(--ok)" data-a="stick" data-v="${s.id}" aria-label="Kupione">${ic('check', 16, 3)}</button>
    <div class="body" data-a="sopen" data-v="${s.id}"><span class="t">${esc(s.title)}</span>${s.note ? `<small>${esc(s.note)}</small>` : ''}</div>
    ${s.qty ? `<span class="qty">${esc(s.qty)}</span>` : ''}${s.done && s.doneBy ? avatar(s.doneBy, 'sm') : s.addedBy && s.addedBy !== V.me ? avatar(s.addedBy, 'sm') : ''}</div>`;
}
let SF = null;
function openShopForm(s) { SF = clone(s); openSheet(shopFormHtml, {}); }
function shopFormHtml() {
  return `<div class="sh-top"><button class="ibtn" data-a="closesheet">${ic('x')}</button><h2>Produkt</h2><button class="btn pri sm" data-a="ssave">Zapisz</button></div>
  <div class="hcard"><div class="lbl">${esc(grp(SF.grp).emoji)} ${esc(grp(SF.grp).name)}</div><input class="ttl" id="sf-title" data-si="title" value="${esc(SF.title)}" maxlength="80"></div>
  <div class="rows">
    <div class="row"><label for="sf-qty">Ilość</label><input id="sf-qty" class="narrow" type="text" data-si="qty" value="${esc(SF.qty || '')}" placeholder="np. 2 l"></div>
    <div class="row col"><span class="k">Dział</span><div class="catgrid">${groups().map(g => `<button class="chip ${grp(SF.grp).id === g.id ? 'on' : ''}" data-a="sf" data-k="grp" data-v="${g.id}">${esc(g.emoji)} ${esc(g.name)}</button>`).join('')}<button class="chip" data-a="grpaddsf">${ic('plus', 16, 2)} Nowy dział</button></div></div>
    ${shopLists().length > 1 ? `<div class="row col"><span class="k">Lista</span><div class="catgrid">${shopLists().map(l => `<button class="chip ${(SF.list || 'main') === l.id ? 'on' : ''}" data-a="sf" data-k="list" data-v="${l.id}">${esc(l.emoji || '🛒')} ${esc(l.name)}</button>`).join('')}</div></div>` : ''}
    <div class="row col"><label for="sf-note">Uwagi</label><input id="sf-note" type="text" data-si="note" value="${esc(SF.note || '')}" placeholder="np. bez laktozy, marka…"></div>
  </div>
  <div class="hint" style="text-align:center;margin-bottom:12px">Dodane ${timeAgo(SF.c || SF.u)}${SF.addedBy ? ' · ' + esc(person(SF.addedBy).name) : ''}</div>
  <button class="btn danger block" data-a="sdel">${ic('trash', 18)} Usuń z listy</button><div style="height:8px"></div>
  <button class="btn pri block" data-a="ssave">${ic('check', 18, 2.4)} Zapisz</button>`;
}

/* ======================================================================
   WIADOMOŚCI + POWIADOMIENIA PUSH (ntfy)
   ====================================================================== */
const DEF_QUICK = ['🏠 Wracam do domu', '🚗 Wyjeżdżam', '⏰ Spóźnię się', '🛒 Jestem w sklepie – coś kupić?', '🍝 Jedzenie gotowe!', '📞 Zadzwoń, gdy możesz', '✅ Zrobione!', '❤️ Myślę o Tobie'];
const ncfg = () => D.cfg.notify || { id: 'notify', u: 1, justyna: '', marcin: '', quick: DEF_QUICK };
const otherPerson = () => V.me === 'justyna' ? 'marcin' : V.me === 'marcin' ? 'justyna' : '';
const hasPush = o => !!(o && ncfg()[o]);
const quickMsgs = () => (ncfg().quick && ncfg().quick.length ? ncfg().quick : DEF_QUICK);
const REACTS = ['👍', '❤️', '😂', '👌', '🙏'];
// wiadomości żyją tylko do końca dnia – starsze są kasowane (zostaje pusty „nagrobek” do synchronizacji)
const msgsAll = () => Object.values(D.msgs).filter(m => !m.del && m.c && ymd(new Date(m.c)) === today()).sort((a, b) => (b.c || 0) - (a.c || 0));
const unread = () => V.me ? msgsAll().filter(m => m.to === V.me && !m.seen && (m.c || 0) > (V.msgSeen || 0)).length : 0;
function pruneMsgs() {
  const t = today(); let n = 0;
  Object.values(D.msgs).forEach(m => {
    if (m.del && !m.text) return;
    if (m.del || !m.c || ymd(new Date(m.c)) !== t) { put('msgs', { id: m.id, del: true }, true); n++; }
  });
  if (n) render();
}
function markRead() {
  if (!V.me) return;
  const now = Date.now(), xs = msgsAll().filter(m => m.to === V.me && !m.seen);
  xs.forEach(m => put('msgs', Object.assign({}, m, { seen: now }), true));
  if (xs.length) sync();
}
async function reactMsg(id, r) {
  const m = D.msgs[id]; if (!m || m.to !== V.me) return;
  const re = m.re === r ? '' : r;
  put('msgs', Object.assign({}, m, { re, seen: m.seen || Date.now() }), true); sync(); buzz(12);
  if (re && hasPush(m.from)) pushNtfy(ncfg()[m.from], person(V.me).name, `${re} na „${m.text}”`, { priority: 3, tags: ['white_check_mark'] });
  refreshSheet(); render();
}

async function sendMsg(text) {
  text = (text || '').trim(); if (!text) return;
  if (!V.me) { openWhoAmI(false); return; }
  const to = otherPerson();
  const m = { id: uid(), from: V.me, to, text, c: Date.now() };
  put('msgs', m, true); sync();
  let pushed = false;
  if (hasPush(to)) {
    // przyciski w powiadomieniu ntfy: odpowiedź idzie prosto na kanał nadawcy, bez otwierania aplikacji
    const back = hasPush(V.me) ? (V.ntfyServer || 'https://ntfy.sh/').replace(/\/?$/, '/') + encodeURIComponent(ncfg()[V.me]) : '';
    const actions = back ? [['👍 OK', '👍'], ['❤️', '❤️'], ['👀 Przeczytane', '👀 Przeczytane']].map(([label, r]) => ({ action: 'http', label, url: back, method: 'POST', body: `${r} – „${text}”`, headers: { Title: 'Odhaczone · ' + person(to).name }, clear: true })) : undefined;
    pushed = await pushNtfy(ncfg()[to], person(V.me).name, text, { actions });
  }
  toast(`Wysłano do: <b>${esc(person(to).name)}</b>${hasPush(to) ? (pushed ? ' · 🔔 powiadomienie poszło' : ' · ⚠️ push nie doszedł (brak sieci?)') : ' · bez powiadomienia push (brak kanału ntfy)'}`, 3500);
  UI.msgtxt = ''; buzz(20); refreshSheet(); render();
}
async function pushNtfy(topic, title, message, extra) {
  try {
    const r = await fetch(V.ntfyServer || 'https://ntfy.sh/', { method: 'POST', body: JSON.stringify(Object.assign({ topic, title: 'Odhaczone · ' + title, message, priority: 4, tags: ['speech_balloon'], click: location.origin + location.pathname }, extra || {})) });
    return r.ok;
  } catch (e) { return false; }
}
function openMsgs() {
  pruneMsgs();
  if (V.me) { V.msgSeen = Date.now(); saveDev(); markRead(); render(); }
  openSheet(msgsHtml, { live: true });
}
function msgsHtml() {
  const to = otherPerson();
  if (!to) return `<div class="sh-top"><h2>Wiadomości</h2><button class="ibtn" data-a="closesheet">${ic('x')}</button></div><div class="empty soft">Najpierw wybierz, kim jesteś na tym telefonie.</div><button class="btn pri block" data-a="whoami">Wybierz</button>`;
  const ms = msgsAll().slice(0, 30);
  return `<div class="sh-top"><button class="ibtn" data-a="closesheet">${ic('x')}</button><h2>Do: ${esc(person(to).name)}</h2><span style="width:40px"></span></div>
  ${hasPush(to) ? `<div class="hint" style="margin:-6px 4px 12px">🔔 ${esc(person(to).name)} dostanie powiadomienie na telefon.</div>` : `<div class="note-box">🔕 ${esc(person(to).name)} nie ma jeszcze kanału powiadomień – wiadomość pojawi się dopiero po otwarciu aplikacji. <button class="linkbtn" data-a="pushhelp">Jak włączyć?</button></div>`}
  <div class="qgrid">${quickMsgs().map(q => `<button class="qmsg" data-a="msgquick" data-t="${esc(q)}">${esc(q)}</button>`).join('')}</div>
  <div class="qc-in" style="margin:12px 0 18px"><input id="msgtxt" data-in="msgtxt" value="${esc(UI.msgtxt || '')}" placeholder="Własna wiadomość…" maxlength="200" autocomplete="off" enterkeyhint="send"><button class="qc-btn" data-a="msgsend" aria-label="Wyślij">${ic('right', 22, 2.4)}</button></div>
  ${ms.length ? `<div class="sec-title" style="margin-top:4px">Dzisiaj</div><div class="rows"><div class="hist">${ms.map(msgRow).join('')}</div></div><div class="hint" style="text-align:center;margin-top:8px">Wiadomości znikają same o północy – nic się nie archiwizuje.</div>` : `<div class="hint" style="text-align:center">Wiadomości są tylko z dzisiaj – o północy znikają same.</div>`}`;
}
function msgRow(m) {
  const mine = m.from === V.me, hm = d => new Date(d).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
  let st = '';
  if (mine) st = `<span class="mst ${m.seen ? 'on' : ''}">${m.seen ? `✓✓ Przeczytane ${hm(m.seen)}` : '✓ Wysłane'}${m.re ? ` · <span class="mre">${esc(m.re)}</span>` : ''}</span>`;
  else st = `<span class="reacts">${REACTS.map(r => `<button class="${m.re === r ? 'on' : ''}" data-a="msgreact" data-v="${m.id}" data-r="${r}" aria-label="Reakcja ${r}">${r}</button>`).join('')}</span>`;
  return `<div class="h msg ${mine ? 'mine' : ''}">${avatar(m.from, 'sm')}<div class="mb"><span class="t">${esc(m.text)}</span>${st}</div><span class="w">${hm(m.c)}</span></div>`;
}
function pushHelpHtml() {
  const me = V.me, topic = me ? ncfg()[me] : '';
  return `<div class="sh-top"><button class="ibtn" data-a="closesheet">${ic('x')}</button><h2>Powiadomienia</h2><span style="width:40px"></span></div>
  <div class="rows"><div class="row col"><div class="hint" style="font-size:.9em">Przeglądarka nie potrafi sama „obudzić” telefonu bez serwera powiadomień. Używamy darmowej aplikacji <b>ntfy</b> – to ona daje sygnał i dymek na ekranie, nawet gdy Odhaczone jest zamknięte.</div>
  <ol class="steps">
    <li>Zainstaluj <b>ntfy</b> ze Sklepu Play / App Store.</li>
    <li>Tutaj kliknij <b>Utwórz mój kanał</b> i <b>Kopiuj nazwę</b>.</li>
    <li>W ntfy stuknij <b>+</b>, wklej nazwę kanału, <b>Subskrybuj</b>.</li>
    <li>Kliknij <b>Wyślij test do siebie</b> – telefon powinien zadzwonić.</li>
    <li>To samo robi druga osoba na swoim telefonie. Kanały synchronizują się same.</li>
  </ol></div>
  <div class="row"><span class="k">Mój kanał</span><span class="v">${topic ? `<code>${esc(topic)}</code>` : '<span class="pill off">brak</span>'}</span></div>
  <div class="row col">${topic ? `<button class="btn soft block" data-a="pushcopy">${ic('copy', 18)} Kopiuj nazwę kanału</button><button class="btn block" data-a="pushtest">🔔 Wyślij test do siebie</button><button class="btn danger block" data-a="pushoff">Wyłącz mój kanał</button>` : `<button class="btn pri block" data-a="pushnew">Utwórz mój kanał</button>`}</div>
  <div class="row"><span class="k">${esc(person(otherPerson() || 'justyna').name)}</span><span class="v">${hasPush(otherPerson()) ? '<span class="pill ok">ma kanał</span>' : '<span class="pill off">jeszcze nie</span>'}</span></div>
  <div class="row col"><div class="hint">Nazwa kanału działa jak hasło – nie udostępniaj jej nikomu poza domem. Wiadomości przechodzą przez publiczny serwer ntfy.sh.</div></div></div>`;
}

/* ======================================================================
   ARKUSZE (bottom sheets)
   ====================================================================== */
let SH = null; // { render: fn, onClose: fn }
function openSheet(renderFn, opts = {}) {
  closeSheet(true);
  SH = { render: renderFn, live: !!opts.live };
  const root = $('#sheet-root');
  root.innerHTML = `<div class="scrim" data-a="closesheet"></div><div class="sheet" role="dialog"><div class="grab"></div><div class="sh-c"></div></div>`;
  paintSheet();
  if (opts.focus) setTimeout(() => { const el = $(opts.focus, root); if (el) el.focus(); }, 280);
}
function paintSheet() {
  if (!SH) return;
  const c = $('#sheet-root .sh-c'); if (!c) return;
  const sh = $('#sheet-root .sheet'), st = sh.scrollTop;
  c.innerHTML = SH.render();
  sh.scrollTop = st;
}
function refreshSheet() { if (SH && SH.live) paintSheet(); }
function closeSheet(instant) {
  const root = $('#sheet-root');
  if (!root.firstChild) { SH = null; return; }
  SH = null;
  if (instant) { root.innerHTML = ''; return; }
  root.querySelectorAll('.scrim, .sheet').forEach(e => e.classList.add('closing'));
  setTimeout(() => { if (!SH) root.innerHTML = ''; }, 200);
}

/* ---------- formularz celu ---------- */
let F = null;
function openGoalForm(g, preset = {}) {
  const o = currentTab() === 'stats' ? (V.me || 'wspolne') : currentTab();
  F = g ? clone(g) : Object.assign({ id: '', title: '', owner: o, cat: UI.cat || 'trening', kind: 'once', target: 4, days: [], time: '', prio: 1, repeat: false, note: '', month: UI.month }, preset);
  F.isNew = !g;
  openSheet(goalFormHtml, { focus: g ? null : '#f-title' });
}
function goalFormHtml() {
  const c = cat(F.cat), sug = (SUGG[F.cat] || []).filter(s => s.toLowerCase() !== (F.title || '').toLowerCase()).slice(0, 6);
  const ws = +V.weekStart, order = [0, 1, 2, 3, 4, 5, 6].map(i => (i + ws) % 7);
  return `<div class="sh-top"><button class="ibtn" data-a="closesheet">${ic('x')}</button><h2>${F.isNew ? 'Nowy cel' : 'Edytuj cel'}</h2><button class="btn pri sm" data-a="savegoal">Zapisz</button></div>
  <div class="seg">${OWNERS.map(o => `<button class="${F.owner === o ? 'on' : ''}" data-a="f" data-k="owner" data-v="${o}">${esc(person(o).name)}</button>`).join('')}</div>
  <div class="hcard" style="--cc:${c.color}"><div class="lbl">${c.emoji} ${esc(c.name)} · ${monthLabel(F.month)}</div>
    <input class="ttl" id="f-title" data-fi="title" placeholder="Co chcesz zrobić?" value="${esc(F.title)}" maxlength="120" autocomplete="off">
    ${sug.length ? `<div class="sugg">${sug.map(s => `<button data-a="sugg" data-v="${esc(s)}">+ ${esc(s)}</button>`).join('')}</div>` : ''}
  </div>
  <div class="rows">
    <div class="row col"><span class="k">Kategoria</span><div class="catgrid">${cats().concat(D.cats[F.cat] && D.cats[F.cat].hidden ? [D.cats[F.cat]] : []).map(x => `<button class="chip ${F.cat === x.id ? 'on' : ''}" style="--cc:${x.color}" data-a="f" data-k="cat" data-v="${x.id}">${x.emoji} ${esc(x.name)}</button>`).join('')}<button class="chip" data-a="newcat">${ic('plus', 16, 2)} Nowa</button></div></div>
  </div>
  <div class="rows">
    <div class="row col"><span class="k">Rodzaj celu</span>
      <div class="seg"><button class="${F.kind === 'once' ? 'on' : ''}" data-a="f" data-k="kind" data-v="once">Jednorazowy</button><button class="${F.kind === 'count' ? 'on' : ''}" data-a="f" data-k="kind" data-v="count">Ilość</button><button class="${F.kind === 'days' ? 'on' : ''}" data-a="f" data-k="kind" data-v="days">Dni tygodnia</button></div>
      <div class="hint">${F.kind === 'once' ? 'Jedno odhaczenie w miesiącu, np. „Dentysta”, „Przeczytać książkę”.' : F.kind === 'count' ? 'Licznik w miesiącu, np. „4 książki”, „8 treningów” – bez stałych dni.' : 'Pojawia się w wybrane dni tygodnia na liście „Dziś”, np. siłownia w poniedziałek i czwartek.'}</div>
    </div>
    ${F.kind === 'count' ? `<div class="row"><label>Ile razy w miesiącu</label><div class="stepper"><button data-a="f" data-k="target" data-v="${Math.max(1, (F.target || 1) - 1)}">${ic('minus', 18, 2)}</button><b>${F.target || 1}</b><button data-a="f" data-k="target" data-v="${(F.target || 1) + 1}">${ic('plus', 18, 2)}</button></div></div>` : ''}
    ${F.kind === 'days' ? `<div class="row col"><span class="k">Dni tygodnia</span>
      <div class="daypick">${order.map(d => `<button class="${(F.days || []).includes(d) ? 'on' : ''}" data-a="fday" data-v="${d}">${DSHORT[d]}</button>`).join('')}</div>
      <div class="quick"><button data-a="fdays" data-v="1,2,3,4,5,6,0">codziennie</button><button data-a="fdays" data-v="1,2,3,4,5">dni robocze</button><button data-a="fdays" data-v="6,0">weekend</button><button data-a="fdays" data-v="1,4">pn + czw</button><button data-a="fdays" data-v="1,3,5">pn, śr, pt</button><button data-a="fdays" data-v="2,4">wt + czw</button><button data-a="fdays" data-v="">wyczyść</button></div>
    </div>` : ''}
    <div class="row"><label for="f-time">Godzina <span class="hint">(opcjonalnie)</span></label><input id="f-time" class="narrow" type="time" data-fi="time" value="${esc(F.time || '')}"></div>
    <div class="row"><label>Priorytet</label><div class="seg" style="flex:1;max-width:260px"><button class="${F.prio === 0 ? 'on' : ''}" data-a="f" data-k="prio" data-v="0">Niski</button><button class="${(F.prio ?? 1) === 1 ? 'on' : ''}" data-a="f" data-k="prio" data-v="1">Zwykły</button><button class="${F.prio === 2 ? 'on' : ''}" data-a="f" data-k="prio" data-v="2" style="${F.prio === 2 ? 'color:var(--danger)' : ''}">${ic('flag', 13)} Ważny</button></div></div>
    <div class="row"><div><label>Powtarzaj co miesiąc</label><div class="hint">Cel pojawi się też w kolejnych miesiącach</div></div><label class="toggle"><input type="checkbox" data-fc="repeat" ${F.repeat ? 'checked' : ''}><span></span></label></div>
    <div class="row col"><label for="f-note">Notatka</label><textarea id="f-note" data-fi="note" placeholder="Szczegóły, link, lista…">${esc(F.note || '')}</textarea></div>
  </div>
  ${F.isNew ? '' : `<button class="btn danger block" data-a="delgoal">${ic('trash', 18)} Usuń cel</button>`}
  <div style="height:8px"></div><button class="btn pri block" data-a="savegoal">${ic('check', 18, 2.4)} Zapisz</button>`;
}
function saveGoal() {
  const t = (F.title || '').trim();
  if (!t) { toast('Wpisz nazwę celu'); const el = $('#f-title'); if (el) el.focus(); return; }
  if (F.kind === 'days' && !(F.days || []).length) { toast('Wybierz przynajmniej jeden dzień'); return; }
  const g = { id: F.id || uid(), title: t, owner: F.owner, cat: F.cat, kind: F.kind, target: F.kind === 'count' ? Math.max(1, +F.target || 1) : 0, days: F.kind === 'days' ? F.days.slice() : [], time: F.time || '', prio: +F.prio, repeat: !!F.repeat, note: (F.note || '').trim(), month: F.month, until: F.until || '', c: F.c || Date.now(), by: F.by || V.me };
  put('goals', g);
  if (F.isNew) toast(`Dodano: <b>${esc(t)}</b>`);
  if (g.owner !== currentTab() && currentTab() !== 'stats') { UI.tab = g.owner; render(); }
  closeSheet();
}

/* ---------- wpis „zrobione” ---------- */
let LF = null;
function tabOwner() { const t = currentTab(); return OWNERS.includes(t) ? t : (V.me || 'wspolne'); }
function openLogForm(l, preset = {}) {
  LF = l ? clone(l) : Object.assign({ id: '', owner: tabOwner(), date: UI.sel, title: '', cat: UI.qcat || '', note: '', g: '' }, preset);
  LF.isNew = !l;
  openSheet(logFormHtml, { focus: l ? null : '#l-title' });
}
function logFormHtml() {
  const c = cat(LF.cat || 'inne'), ym = (LF.date || today()).slice(0, 7);
  const rec = recentTitles(LF.owner, LF.cat, [(LF.title || '').toLowerCase()]).slice(0, 6);
  const gs = V.showGoals ? goalsFor(LF.owner, ym) : [];
  return `<div class="sh-top"><button class="ibtn" data-a="closesheet">${ic('x')}</button><h2>${LF.isNew ? 'Zrobione!' : 'Wpis'}</h2><button class="btn pri sm" data-a="savelog">Zapisz</button></div>
  <div class="seg">${OWNERS.map(o => `<button class="${LF.owner === o ? 'on' : ''}" data-a="lf" data-k="owner" data-v="${o}">${esc(person(o).name)}</button>`).join('')}</div>
  <div class="hcard" style="--cc:${c.color}"><div class="lbl">${c.emoji} ${esc(LF.cat ? c.name : 'kategoria dobierze się sama')} · ${esc(dateShort(LF.date))}</div>
    <input class="ttl" id="l-title" data-li="title" placeholder="Co się udało?" value="${esc(LF.title)}" maxlength="120" autocomplete="off">
    ${LF.isNew && rec.length ? `<div class="sugg">${rec.map(r => `<button data-a="lsugg" data-t="${esc(r.title)}" data-c="${r.cat}">+ ${esc(r.title)}</button>`).join('')}</div>` : ''}
  </div>
  <div class="rows">
    <div class="row col"><span class="k">Kategoria</span><div class="catgrid">${cats().map(x => `<button class="chip ${LF.cat === x.id ? 'on' : ''}" style="--cc:${x.color}" data-a="lf" data-k="cat" data-v="${x.id}">${x.emoji} ${esc(x.name)}</button>`).join('')}<button class="chip" data-a="newcat2">${ic('plus', 16, 2)} Nowa</button></div></div>
    <div class="row"><label for="l-date">Dzień</label><input id="l-date" class="narrow" type="date" data-li="date" value="${esc(LF.date)}" style="max-width:170px"></div>
    ${gs.length ? `<div class="row col"><span class="k">Zalicz do celu <span class="hint">(opcjonalnie)</span></span><div class="catgrid"><button class="chip ${!LF.g ? 'on' : ''}" data-a="lf" data-k="g" data-v="">nie</button>${gs.map(g => `<button class="chip ${LF.g === g.id ? 'on' : ''}" style="--cc:${cat(g.cat).color}" data-a="lf" data-k="g" data-v="${g.id}">${cat(g.cat).emoji} ${esc(g.title)}</button>`).join('')}</div></div>` : ''}
    <div class="row col"><label for="l-note">Notatka</label><textarea id="l-note" data-li="note" placeholder="Jak było? Ile? Z kim?">${esc(LF.note || '')}</textarea></div>
  </div>
  ${LF.isNew ? '' : `<div class="hint" style="text-align:center;margin:0 0 12px">Dodane ${timeAgo(LF.c || LF.u)}${LF.by ? ' · ' + esc(person(LF.by).name) : ''}</div><button class="btn danger block" data-a="dellog">${ic('trash', 18)} Usuń wpis</button><div style="height:8px"></div>`}
  <button class="btn pri block" data-a="savelog">${ic('check', 18, 2.4)} Zapisz</button>`;
}
function saveLog() {
  const t = (LF.title || '').trim();
  if (!t) { toast('Wpisz, co się udało'); const el = $('#l-title'); if (el) el.focus(); return; }
  if (LF.isNew) {
    const keep = UI.sel; UI.sel = LF.date || today();
    addLog(LF.owner, { title: t, cat: LF.cat, note: (LF.note || '').trim(), g: LF.g });
    UI.sel = keep; render();
    if (LF.owner !== currentTab() && currentTab() !== 'stats') { UI.tab = LF.owner; render(); }
  } else {
    const l = Object.assign({}, D.logs[LF.id], { owner: LF.owner, title: t, cat: LF.cat || guessCat(t), date: LF.date || today(), note: (LF.note || '').trim(), g: LF.g || '' });
    put('logs', l);
  }
  LF = null; closeSheet();
}

/* ---------- szczegóły celu ---------- */
let DT = { id: '', tab: 'det' };
function openDetail(id) { DT = { id, tab: 'det' }; openSheet(detailHtml, { live: true }); }
function detailHtml() {
  const g = D.goals[DT.id]; if (!g || g.del) return '<div class="empty">Cel został usunięty.</div>';
  const ym = UI.month, c = cat(g.cat), p = progress(g, ym);
  let h = `<div class="sh-top"><button class="ibtn" data-a="closesheet">${ic('back')}</button><div class="pillbar"><button class="ibtn" data-a="editgoal" data-g="${g.id}" title="Edytuj">${ic('edit')}</button><button class="ibtn" data-a="delgoal2" data-g="${g.id}" title="Usuń">${ic('trash')}</button></div></div>
  <div class="seg head"><button class="${DT.tab === 'det' ? 'on' : ''}" data-a="dtab" data-v="det">Szczegóły</button><button class="${DT.tab === 'hist' ? 'on' : ''}" data-a="dtab" data-v="hist">Historia</button></div>
  <div class="hcard" style="--cc:${c.color}"><div class="lbl">Lista: ${esc(person(g.owner).name)}</div><div class="ttl">${esc(g.title)}</div></div>`;
  if (DT.tab === 'det') {
    h += `<div class="rows">
      <div class="row"><span class="k">Status</span><span class="vpill" style="color:${p.pct >= 1 ? 'var(--ok)' : p.pct > 0 ? 'var(--accent-ink)' : 'var(--muted)'}">${p.pct >= 1 ? ic('check', 16, 3) + ' ZROBIONE' : p.pct > 0 ? '◔ W TOKU' : '○ DO ZROBIENIA'}</span></div>
      <div class="row"><span class="k">Kategoria</span><span class="vpill">${c.emoji} ${esc(c.name)}</span></div>
      <div class="row"><span class="k">Rodzaj</span><span class="vpill">${g.kind === 'once' ? 'Jednorazowy' : g.kind === 'count' ? `${g.target}× w miesiącu` : ic('cal', 16) + ' ' + esc(daysLabel(g.days))}${g.time ? ' · ' + esc(g.time) : ''}</span></div>
      ${g.prio === 2 ? `<div class="row"><span class="k">Priorytet</span><span class="vpill" style="color:var(--danger)">${ic('flag', 14)} Ważny</span></div>` : ''}
      <div class="row"><span class="k">Miesiąc</span><span class="vpill">${g.repeat ? ic('repeat', 15) + ' co miesiąc od ' + monthLabel(g.month) : monthLabel(g.month)}</span></div>
    </div>`;
    if (g.kind === 'count') {
      h += `<div class="rows"><div class="row col"><span class="k">Postęp – ${monthLabel(ym)}</span><div class="bigcount"><button data-a="dec" data-g="${g.id}">${ic('minus', 24, 2)}</button><b>${p.raw}<small> / ${p.total}</small></b><button data-a="inc" data-g="${g.id}">${ic('plus', 24, 2)}</button></div><div class="bar" style="--cc:${c.color}"><i style="width:${p.pct * 100}%"></i></div></div></div>`;
    } else if (g.kind === 'days') {
      const ws = +V.weekStart, first = parseD(ym + '-01'), off = (first.getDay() - ws + 7) % 7, td = today();
      let cells = [0, 1, 2, 3, 4, 5, 6].map(i => `<span class="wd">${DSHORT[(i + ws) % 7]}</span>`).join('') + '<span></span>'.repeat(off);
      for (let i = 1; i <= dim(ym); i++) {
        const s = ym + '-' + pad(i), sch = (g.days || []).includes(parseD(s).getDay()), ok = sch && chkV(g.id + '@' + s);
        cells += sch ? `<button class="sch ${ok ? 'ok' : ''} ${s === td ? 'today' : ''} ${s > td ? 'future' : ''}" data-a="tickday" data-g="${g.id}" data-d="${s}">${i}</button>` : `<button disabled>${i}</button>`;
      }
      h += `<div class="rows"><div class="row col" style="--cc:${c.color}"><span class="k">${monthLabel(ym)} – ${p.done} z ${p.total} ${plural(p.total, 'dnia', 'dni', 'dni')}</span><div class="dgrid">${cells}</div><div class="bar"><i style="width:${p.pct * 100}%"></i></div></div></div>`;
    } else {
      const k = chk(g.id + '@' + ym);
      h += `<button class="btn ${p.pct >= 1 ? '' : 'pri'} block" data-a="tick" data-g="${g.id}" style="margin-bottom:12px">${p.pct >= 1 ? 'Cofnij odhaczenie' : ic('check', 18, 2.4) + ' Odhacz jako zrobione'}</button>`;
      if (k && k.v) h += `<div class="hint" style="text-align:center;margin:-4px 0 12px">Odhaczone ${timeAgo(k.u)}${k.by ? ' · ' + esc(person(k.by).name) : ''}</div>`;
    }
    if (g.note) h += `<div class="rows"><div class="row col"><span class="k">Notatka</span><div style="white-space:pre-wrap;overflow-wrap:anywhere">${linkify(esc(g.note))}</div></div></div>`;
    h += `<button class="btn soft block" data-a="editgoal" data-g="${g.id}">${ic('edit', 18)} Edytuj</button>`;
  } else {
    const hs = Object.values(D.checks).filter(x => x.g === g.id && !x.del && x.v > 0).sort((a, b) => b.u - a.u);
    const months = {};
    hs.forEach(x => { const m = x.id.split('@')[1].slice(0, 7); months[m] = 1; });
    h += `<div class="rows">${hs.length ? `<div class="hist">${hs.slice(0, 60).map(x => {
      const key = x.id.split('@')[1];
      return `<div class="h">${x.by ? avatar(x.by, 'sm') : ''}<span class="t">${key.length > 7 ? esc(dateLong(key)) : esc(monthLabel(key))}${g.kind === 'count' ? ` – ${x.v}×` : ''}</span><span class="w">${timeAgo(x.u)}</span></div>`;
    }).join('')}</div>` : '<div class="row"><span class="k">Jeszcze nic nie odhaczono.</span></div>'}</div>`;
    if (g.repeat) {
      let rows = '';
      for (let i = 0; i < 6; i++) { const m = addMonths(thisMonth(), -i); if (m < g.month) break; const pp = progress(g, m); rows += `<div class="cbar" style="--cc:${c.color}"><span></span><div><div class="nm" style="text-transform:capitalize">${monthLabel(m)}</div><div class="bar"><i style="width:${pp.pct * 100}%"></i></div></div><span class="vv">${Math.round(pp.pct * 100)}%</span></div>`; }
      h += `<div class="sec-title">Ostatnie miesiące</div><div class="rows">${rows}</div>`;
    }
  }
  return h;
}
function linkify(s) { return s.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener" style="color:var(--accent-ink)">$1</a>'); }

function deleteGoal(id) {
  const g = D.goals[id]; if (!g) return;
  const ym = UI.month;
  if (g.repeat && g.month < ym) {
    openSheet(() => `<div class="sh-top"><h2>Usunąć „${esc(g.title)}”?</h2></div>
      <div class="rows"><div class="row col"><div class="hint">To cel powtarzany co miesiąc. Możesz zakończyć go od ${monthLabel(ym)} (historia zostanie) albo usunąć całkowicie.</div></div></div>
      <button class="btn soft block" data-a="enddgoal" data-g="${id}">Zakończ od ${monthLabel(ym)}</button><div style="height:8px"></div>
      <button class="btn danger block" data-a="harddel" data-g="${id}">${ic('trash', 18)} Usuń całkowicie</button><div style="height:8px"></div>
      <button class="btn block" data-a="closesheet">Anuluj</button>`);
    return;
  }
  if (!confirm(`Usunąć cel „${g.title}”?`)) return;
  put('goals', Object.assign({}, g, { del: true }));
  closeSheet(); toast('Usunięto cel');
}

/* ---------- kategorie ---------- */
let CF = null;
function openCatForm(c, back) {
  CF = c ? clone(c) : { id: '', name: '', emoji: '⭐', color: PALETTE[Math.floor(Math.random() * PALETTE.length)], order: cats(true).length + 1 };
  CF.isNew = !c; CF.back = back;
  openSheet(catFormHtml, { focus: c ? null : '#c-name' });
}
function catFormHtml() {
  return `<div class="sh-top"><button class="ibtn" data-a="catback">${ic('back')}</button><h2>${CF.isNew ? 'Nowa kategoria' : 'Kategoria'}</h2><button class="btn pri sm" data-a="savecat">Zapisz</button></div>
  <div class="hcard" style="--cc:${CF.color}"><div class="lbl">Podgląd</div><div class="ttl"><span>${esc(CF.emoji)}</span> <input class="ttl" id="c-name" data-ci="name" value="${esc(CF.name)}" placeholder="Nazwa" maxlength="40" style="width:auto;display:inline;max-width:80%"></div></div>
  <div class="rows">
    <div class="row col"><span class="k">Ikona</span><div class="emojis">${EMOJIS.map(e => `<button class="${CF.emoji === e ? 'on' : ''}" data-a="cemo" data-v="${e}">${e}</button>`).join('')}</div>
      <div style="display:flex;gap:8px;align-items:center"><span class="hint">Albo wpisz własną:</span><input type="text" class="narrow" data-ci="emoji" value="${esc(CF.emoji)}" maxlength="8" style="max-width:90px;text-align:center"></div></div>
    <div class="row col"><span class="k">Kolor</span><div class="swatches" style="justify-content:flex-start">${PALETTE.map(p => `<button class="sw ${CF.color === p ? 'on' : ''}" style="--c:${p}" data-a="ccol" data-v="${p}"></button>`).join('')}<label class="sw custom" title="Własny kolor"><input type="color" data-ci="color" value="${CF.color}"></label></div></div>
    ${CF.isNew ? '' : `<div class="row"><div><label>Ukryj na liście wyboru</label><div class="hint">Stare cele zostają, kategoria znika z formularza</div></div><label class="toggle"><input type="checkbox" data-cc="hidden" ${CF.hidden ? 'checked' : ''}><span></span></label></div>`}
  </div>
  ${CF.isNew || CF.id === 'inne' ? '' : `<button class="btn danger block" data-a="delcat">${ic('trash', 18)} Usuń kategorię</button>`}`;
}
function saveCat() {
  const n = (CF.name || '').trim(); if (!n) { toast('Wpisz nazwę'); return; }
  const c = { id: CF.id || 'k' + uid(), name: n, emoji: (CF.emoji || '⭐').trim(), color: CF.color, order: CF.order, hidden: !!CF.hidden };
  put('cats', c, true);
  const back = CF.back; CF = null;
  if (back === 'log' && LF) { LF.cat = c.id; openSheet(logFormHtml); } else if (back === 'form' && F) { F.cat = c.id; openSheet(goalFormHtml); } else if (back === 'list') openCatList(); else closeSheet();
  render();
}
function openCatList() { openSheet(catListHtml, { live: true }); }
function catListHtml() {
  const cs = cats(true);
  const used = {}; Object.values(D.goals).forEach(g => { if (!g.del) used[g.cat] = (used[g.cat] || 0) + 1; });
  return `<div class="sh-top"><button class="ibtn" data-a="closesheet">${ic('back')}</button><h2>Kategorie</h2><button class="btn pri sm" data-a="addcat">${ic('plus', 16, 2)} Dodaj</button></div>
  <div class="hint" style="margin:-6px 4px 10px">Kategorie są wspólne dla obu telefonów.</div>
  <div class="rows">${cs.map((c, i) => `<div class="catrow" style="--cc:${c.color};${c.hidden ? 'opacity:.5' : ''}"><span class="e">${c.emoji}</span><span class="n" data-a="editcat" data-v="${c.id}" style="cursor:pointer">${esc(c.name)}<small>${used[c.id] || 0} ${plural(used[c.id] || 0, 'cel', 'cele', 'celów')}${c.hidden ? ' · ukryta' : ''}</small></span><span class="a"><button data-a="catmove" data-v="${c.id}" data-d="-1" ${i === 0 ? 'disabled style="opacity:.3"' : ''}>${ic('up', 18)}</button><button data-a="catmove" data-v="${c.id}" data-d="1" ${i === cs.length - 1 ? 'disabled style="opacity:.3"' : ''}>${ic('down', 18)}</button><button data-a="editcat" data-v="${c.id}">${ic('edit', 18)}</button></span></div>`).join('')}</div>`;
}

/* ---------- działy sklepu ---------- */
let GF = null;
function openGrpList() { GF = null; openSheet(grpListHtml, { live: true }); }
function grpListHtml() {
  const gs = groups(), used = {};
  Object.values(D.shop).forEach(x => { if (!x.del && !x.done) { const k = grp(x.grp).id; used[k] = (used[k] || 0) + 1; } });
  return `<div class="sh-top"><button class="ibtn" data-a="closesheet">${ic('back')}</button><h2>Działy sklepu</h2><button class="btn pri sm" data-a="grpadd">${ic('plus', 16, 2)} Dodaj</button></div>
  <div class="hint" style="margin:-6px 4px 10px">Ustaw kolejność jak w Waszym sklepie. Słowa kluczowe decydują, do którego działu produkt trafi sam. Działy są wspólne dla obu telefonów.</div>
  <div class="rows">${gs.map((g, i) => `<div class="catrow"><span class="e">${esc(g.emoji)}</span><span class="n" data-a="grpedit" data-v="${g.id}" style="cursor:pointer">${esc(g.name)}<small>${(g.kw || []).length} ${plural((g.kw || []).length, 'słowo', 'słowa', 'słów')}${used[g.id] ? ` · ${used[g.id]} na liście` : ''}</small></span><span class="a"><button data-a="grpmove" data-v="${g.id}" data-d="-1" ${i === 0 ? 'disabled style="opacity:.3"' : ''}>${ic('up', 18)}</button><button data-a="grpmove" data-v="${g.id}" data-d="1" ${i === gs.length - 1 ? 'disabled style="opacity:.3"' : ''}>${ic('down', 18)}</button><button data-a="grpedit" data-v="${g.id}">${ic('edit', 18)}</button></span></div>`).join('')}</div>
  <div style="height:10px"></div><button class="btn soft block" data-a="grpreset">Przywróć domyślne działy</button>`;
}
function openGrpForm(g, back) {
  GF = g ? { id: g.id, name: g.name, emoji: g.emoji, kw: (g.kw || []).join(', ') } : { id: '', name: '', emoji: '🛒', kw: '' };
  GF.isNew = !g; GF.back = back || 'list';
  openSheet(grpFormHtml, { focus: g ? null : '#g-name' });
}
function grpFormHtml() {
  return `<div class="sh-top"><button class="ibtn" data-a="grpback">${ic('back')}</button><h2>${GF.isNew ? 'Nowy dział' : 'Dział sklepu'}</h2><button class="btn pri sm" data-a="grpsave">Zapisz</button></div>
  <div class="hcard"><div class="lbl">Nazwa</div><div class="ttl"><span>${esc(GF.emoji)}</span> <input class="ttl" id="g-name" data-gi="name" value="${esc(GF.name)}" placeholder="np. Dla kota, Apteka" maxlength="30" style="width:auto;display:inline;max-width:80%"></div></div>
  <div class="rows">
    <div class="row col"><span class="k">Ikona</span><div class="emojis">${GRP_EMOJI.map(e => `<button class="${GF.emoji === e ? 'on' : ''}" data-a="gemo" data-v="${e}">${e}</button>`).join('')}</div>
      <div style="display:flex;gap:8px;align-items:center"><span class="hint">Albo wpisz własną:</span><input type="text" class="narrow" data-gi="emoji" value="${esc(GF.emoji)}" maxlength="8" style="max-width:90px;text-align:center"></div></div>
    ${GF.id === 'inne' ? `<div class="row"><div class="hint">Tu trafia wszystko, czego nie rozpoznają inne działy.</div></div>` : `<div class="row col"><label for="g-kw">Słowa kluczowe <span class="hint">(po przecinku; wystarczy początek słowa, np. „karm” złapie „karma dla kota”)</span></label><textarea id="g-kw" data-gi="kw" rows="4" placeholder="np. karm, żwirek, przysmak">${esc(GF.kw)}</textarea></div>`}
  </div>
  ${GF.isNew || GF.id === 'inne' ? '' : `<button class="btn danger block" data-a="grpdel">${ic('trash', 18)} Usuń dział</button>`}`;
}
function saveGrp() {
  const n = (GF.name || '').trim(); if (!n) { toast('Wpisz nazwę działu'); return; }
  const c = grpCfg();
  const kw = (GF.kw || '').split(/[,;\n]/).map(x => x.trim().toLowerCase()).filter(Boolean);
  const g = { id: GF.id || 'g' + uid(), name: n.slice(0, 30), emoji: (GF.emoji || '🛒').trim(), kw: GF.id === 'inne' ? [] : kw };
  const i = c.groups.findIndex(x => x.id === g.id);
  if (i >= 0) c.groups[i] = g; else { const j = c.groups.findIndex(x => x.id === 'inne'); c.groups.splice(j >= 0 ? j : c.groups.length, 0, g); }
  put('cfg', c, true);
  const back = GF.back; GF = null;
  if (back === 'sf' && SF) { SF.grp = g.id; openSheet(shopFormHtml); } else openGrpList();
  render();
}

/* ---------- menu ---------- */
function openMenu(btn) {
  closeMenu();
  const r = btn.getBoundingClientRect();
  const m = document.createElement('div'); m.className = 'menu'; m.id = 'menu';
  const o = currentTab();
  m.innerHTML = `
    <button data-a="msgs">${ic('bell', 20)} Wiadomość do ${esc(person(otherPerson() || 'justyna').name)}</button>
    ${V.showStats ? `<button data-a="tab" data-v="stats">${ic('chart', 20)} Bilans miesiąca</button>` : ''}
    <hr>
    <button data-a="addlog">${ic('check', 20)} Dodaj zrobione</button>
    <button data-a="addgoal">${ic('flag', 20)} Dodaj cel</button>
    ${o !== 'stats' ? `<button data-a="copyprev">${ic('copy', 20)} Kopiuj cele z poprzedniego miesiąca</button>` : ''}
    <button data-a="gotoday">${ic('cal', 20)} Wróć do dziś</button>
    <button data-a="togglecal">${ic(V.showCal ? 'eyeoff' : 'eye', 20)} ${V.showCal ? 'Ukryj kalendarz' : 'Pokaż kalendarz'}</button>
    <button data-a="cats">${ic('tag', 20)} Kategorie</button>
    <button data-a="theme">${ic(resolvedTheme() === 'dark' ? 'sparkle' : 'sparkle', 20)} Motyw: ${resolvedTheme() === 'dark' ? 'ciemny → jasny' : 'jasny → ciemny'}</button>
    <hr>
    <button data-a="syncnow">${ic('sync', 20)} Synchronizuj teraz</button>
    <button data-a="settings">${ic('gear', 20)} Ustawienia</button>`;
  document.body.appendChild(m);
  const w = m.offsetWidth;
  m.style.top = (r.bottom + 8) + 'px';
  m.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.right - w)) + 'px';
  setTimeout(() => document.addEventListener('click', closeMenu, { once: true }), 0);
}
function closeMenu() { const m = $('#menu'); if (m) m.remove(); }

function copyPrev() {
  const o = currentTab(); if (!OWNERS.includes(o)) return;
  const prev = addMonths(UI.month, -1);
  const src = goalsFor(o, prev).filter(g => !g.repeat);
  const existing = goalsFor(o, UI.month).map(g => g.title.toLowerCase());
  const todo = src.filter(g => !existing.includes(g.title.toLowerCase()));
  if (!todo.length) { toast(src.length ? 'Te cele już są w tym miesiącu' : 'W poprzednim miesiącu nie ma celów do skopiowania'); return; }
  todo.forEach((g, i) => { const n = Object.assign(clone(g), { id: uid(), month: UI.month, c: Date.now() + i, by: V.me }); delete n.u; put('goals', n, true); });
  render(); toast(`Skopiowano ${todo.length} ${plural(todo.length, 'cel', 'cele', 'celów')}`);
}

/* ---------- kim jesteś ---------- */
function openWhoAmI(first) {
  openSheet(() => `<div class="sh-top"><h2>${first ? 'Witaj! Kim jesteś?' : 'Ten telefon należy do…'}</h2>${first ? '' : `<button class="ibtn" data-a="closesheet">${ic('x')}</button>`}</div>
    <div class="hint" style="margin:-6px 4px 14px">Dzięki temu aplikacja otworzy Twoją listę i zapisze, kto co odhaczył na liście wspólnej. Imiona zmienisz w Ustawieniach.</div>
    <div class="rows">${['justyna', 'marcin'].map(o => `<div class="catrow" data-a="setme" data-v="${o}" style="cursor:pointer;padding:14px 16px">${avatar(o)}<span class="n" style="font-size:1.1em">${esc(person(o).name)}</span>${V.me === o ? `<span class="pill ok">${ic('check', 14, 3)} to ja</span>` : ''}</div>`).join('')}</div>`);
}

/* ======================================================================
   USTAWIENIA
   ====================================================================== */
function seg(key, opts, cur) { return `<div class="seg">${opts.map(([v, l]) => `<button class="${String(cur) === String(v) ? 'on' : ''}" data-a="dev" data-k="${key}" data-v="${v}">${l}</button>`).join('')}</div>`; }
function chipsel(key, opts, cur) { return `<div class="catgrid">${opts.map(([v, l]) => `<button class="chip ${String(cur) === String(v) ? 'on' : ''}" data-a="dev" data-k="${key}" data-v="${v}">${l}</button>`).join('')}</div>`; }
function tog(key, label, hint) { return `<div class="row"><div><label>${label}</label>${hint ? `<div class="hint">${hint}</div>` : ''}</div><label class="toggle"><input type="checkbox" data-dc="${key}" ${V[key] ? 'checked' : ''}><span></span></label></div>`; }

function viewSettings() {
  const st = UI.sync;
  const stPill = !V.syncUrl ? '<span class="pill off">wyłączona</span>' : st.st === 'ok' ? `<span class="pill ok">${ic('check', 14, 3)} połączono</span>` : st.st === 'busy' ? '<span class="pill busy">synchronizuję…</span>' : st.st === 'err' ? `<span class="pill err">błąd</span>` : '<span class="pill off">czeka</span>';
  const pending = Object.keys(D.dirty).length;
  return `<div class="page-h"><button class="ibtn" data-a="closesettings">${ic('back')}</button><h1>Ustawienia</h1></div>

  <div class="sec-title">Ten telefon</div>
  <div class="rows">
    <div class="row col"><span class="k">Kim jesteś na tym telefonie?</span>${seg('me', [['justyna', esc(person('justyna').name)], ['marcin', esc(person('marcin').name)]], V.me)}</div>
    <div class="row col"><span class="k">Po otwarciu pokazuj</span>${chipsel('startTab', [['me', 'Moją listę'], ['wspolne', 'Wspólne'], ['meals', 'Jadłospis'], ['shop', 'Zakupy'], ['last', 'Ostatnio otwarte']], V.startTab)}</div>
  </div>

  <div class="sec-title">Okna aplikacji</div>
  <div class="rows">
    ${tog('showMeals', 'Jadłospis', 'Plan posiłków na każdy dzień')}
    ${tog('showShop', 'Zakupy', 'Wspólna lista zakupów')}
    ${tog('showStats', 'Bilans', 'Podsumowanie miesiąca')}
    ${V.showStats && V.showMeals && V.showShop ? tog('statsInNav', 'Bilans w dolnym pasku', 'Domyślnie jest w menu ⋯, żeby pasek się nie tłoczył') : ''}
  </div>

  <div class="sec-title">Wiadomości i powiadomienia</div>
  <div class="rows">
    <div class="row click" data-a="pushhelp"><div><label>Powiadomienia na telefon (ntfy)</label><div class="hint">Sygnał i dymek, gdy druga osoba wyśle „Wracam do domu”</div></div><span class="vpill">${V.me && hasPush(V.me) ? '🔔 włączone' : 'skonfiguruj'} ${ic('right', 16)}</span></div>
    <div class="row"><div><label>Powiadomienia przy otwartej aplikacji</label><div class="hint">Systemowy dymek, gdy aplikacja działa w tle</div></div><button class="btn sm" data-a="notifperm">${'Notification' in window && Notification.permission === 'granted' ? 'włączone' : 'Zezwól'}</button></div>
    <div class="row col"><label for="qmsgs">Szybkie wiadomości <span class="hint">(jedna w linii, wspólne dla obu telefonów)</span></label><textarea id="qmsgs" data-quick="1" rows="6">${esc(quickMsgs().join('\n'))}</textarea></div>
  </div>

  ${V.showMeals ? `<div class="sec-title">Jadłospis – posiłki dnia</div>
  <div class="rows">${slots().map((x, i) => `<div class="row"><input type="text" data-slotf="${x.id}" data-f="emoji" value="${esc(x.emoji)}" maxlength="6" style="max-width:62px;text-align:center"><input type="text" data-slotf="${x.id}" data-f="name" value="${esc(x.name)}" maxlength="24"><button class="ibtn" data-a="slotmove" data-v="${x.id}" ${i === 0 ? 'disabled style="opacity:.3"' : ''}>${ic('up', 18)}</button><button class="ibtn" data-a="slotdel" data-v="${x.id}">${ic('trash', 18)}</button></div>`).join('')}
    <div class="row col"><button class="btn soft block" data-a="slotadd">${ic('plus', 18, 2)} Dodaj posiłek dnia (np. II śniadanie)</button></div></div>` : ''}

  ${V.showShop ? `<div class="sec-title">Zakupy</div>
  <div class="rows">
    ${tog('shopGroup', 'Grupuj według działów sklepu', 'Warzywa, nabiał, chemia… – kolejność jak w sklepie')}
    <div class="row click" data-a="grplist"><div><label>Działy sklepu</label><div class="hint">Dodawaj własne, zmieniaj kolejność i słowa kluczowe</div></div><span class="vpill">${groups().slice(0, 6).map(g => esc(g.emoji)).join(' ')} · ${groups().length} ${ic('right', 16)}</span></div>
    ${shopLists().map(l => `<div class="row"><input type="text" data-listf="${l.id}" data-f="emoji" value="${esc(l.emoji || '🛒')}" maxlength="6" style="max-width:62px;text-align:center"><input type="text" data-listf="${l.id}" data-f="name" value="${esc(l.name)}" maxlength="24">${shopLists().length > 1 ? `<button class="ibtn" data-a="listdel" data-v="${l.id}">${ic('trash', 18)}</button>` : ''}</div>`).join('')}
    <div class="row col"><button class="btn soft block" data-a="slistadd">${ic('plus', 18, 2)} Nowa lista (np. Drogeria, Na działkę)</button></div>
  </div>` : ''}

  <div class="sec-title">Wygląd</div>
  <div class="rows">
    <div class="row col"><span class="k">Tryb</span>${seg('theme', [['light', '☀️ Jasny'], ['dark', '🌙 Ciemny'], ['auto', 'Systemowy']], V.theme)}</div>
    <div class="row col"><span class="k">Tło</span>${chipsel('tone', [['warm', 'Ciepłe'], ['neutral', 'Neutralne'], ['cool', 'Chłodne'], ['lavender', 'Lawenda'], ['mint', 'Mięta']].concat(resolvedTheme() === 'dark' ? [['black', 'Czerń']] : []), V.tone)}</div>
    <div class="row"><span class="k">Kolor akcentu</span><div class="swatches">${PALETTE.map(p => `<button class="sw ${V.accent === p ? 'on' : ''}" style="--c:${p}" data-a="dev" data-k="accent" data-v="${p}"></button>`).join('')}<label class="sw custom ${PALETTE.includes(V.accent) ? '' : 'on'}" title="Własny"><input type="color" data-di="accent" value="${V.accent}"></label></div></div>
    <div class="row col"><span class="k">Czcionka nagłówków</span><div class="catgrid">${Object.entries({ playfair: 'Playfair', fraunces: 'Fraunces', lora: 'Lora', cormorant: 'Cormorant', inter: 'Bezszeryfowa', caveat: 'Odręczna' }).map(([k, l]) => `<button class="chip ${V.headFont === k ? 'on' : ''}" data-a="dev" data-k="headFont" data-v="${k}" style="font-family:'${FONTS_HEAD[k][0]}',${FONTS_HEAD[k][2]}">${l}</button>`).join('')}</div></div>
    <div class="row col"><span class="k">Czcionka tekstu</span>${seg('bodyFont', [['inter', 'Inter'], ['manrope', 'Manrope'], ['nunito', 'Nunito'], ['system', 'Systemowa']], V.bodyFont)}</div>
    <div class="row col"><span class="k">Wielkość tekstu</span>${seg('size', [['s', 'Mała'], ['m', 'Średnia'], ['l', 'Duża'], ['xl', 'B. duża']], V.size)}</div>
    <div class="row col"><span class="k">Zaokrąglenie kart</span>${seg('radius', [['s', 'Małe'], ['m', 'Średnie'], ['l', 'Duże']], V.radius)}</div>
    <div class="row col"><span class="k">Odstępy</span>${seg('density', [['comfy', 'Wygodne'], ['compact', 'Zwarte']], V.density)}</div>
    ${tog('catTint', 'Karty w kolorze kategorii', 'Delikatne tło karty w kolorze jej kategorii')}
  </div>

  <div class="sec-title">Dziennik „zrobione”</div>
  <div class="rows">
    <div class="row col"><span class="k">Kategorie w szybkim dodawaniu</span>${seg('quickCats', [[6, '6'], [8, '8'], [12, '12'], [0, 'Wszystkie']], V.quickCats)}</div>
    ${tog('showRecent', 'Podpowiedzi „ostatnio i często”', 'Dodawanie jednym stuknięciem rzeczy, które często robisz')}
    ${tog('cheer', 'Słowa zachęty', 'Krótki komentarz pod listą dnia')}
    ${tog('showStreak', 'Seria dni', '„🔥 5 dni z rzędu”, gdy codziennie coś zapiszesz')}
  </div>

  <div class="sec-title">Cele <span class="hint" style="font-family:var(--body)">· opcjonalne</span></div>
  <div class="rows">
    ${tog('showGoals', 'Pokazuj cele', 'Sekcja „Cele na miesiąc”, plan na dziś i zaliczanie wpisów do celów')}
    ${tog('showPct', 'Procent realizacji celów', 'Domyślnie wyłączony – mniej presji, więcej radości z tego, co zrobione')}
    ${tog('showCal', 'Kalendarz', 'Domyślnie ukryty. Zielone kropki = zrobione rzeczy, szare = plany')}
    ${V.showCal ? `<div class="row col"><span class="k">Kalendarz domyślnie jako</span>${seg('calMode', [['week', 'Tydzień'], ['month', 'Miesiąc']], V.calMode)}</div>` : ''}
    <div class="row col"><span class="k">Tydzień zaczyna się w</span>${seg('weekStart', [[1, 'Poniedziałek'], [0, 'Niedzielę']], V.weekStart)}</div>
    <div class="row col"><span class="k">Zrobione cele</span>${seg('doneMode', [['section', 'Osobno'], ['inline', 'Zostają na miejscu'], ['hide', 'Ukryj']], V.doneMode)}</div>
    <div class="row col"><span class="k">Sortowanie</span>${seg('sort', [['manual', 'Kolejność'], ['prio', 'Priorytet'], ['cat', 'Kategoria'], ['alpha', 'A–Z']], V.sort)}${seg('sort', [['time', 'Godzina'], ['progress', 'Postęp']], V.sort)}</div>
    ${tog('groupByCat', 'Grupuj według kategorii')}
    ${tog('showSearch', 'Wyszukiwarka')}
    ${tog('showChips', 'Filtry kategorii nad listą')}
    ${tog('showNotes', 'Podgląd notatek na kartach')}
    ${tog('showStats', 'Zakładka „Bilans” (podsumowanie miesiąca)')}
  </div>

  <div class="sec-title">Powitanie i efekty</div>
  <div class="rows">
    ${tog('greet', 'Powitanie na mojej liście', '„Dzień dobry, Marcin” zależnie od pory dnia')}
    ${V.greet ? `<div class="row col"><label for="gt">Własne powitanie <span class="hint">(puste = automatyczne; {imię} wstawia imię)</span></label><input id="gt" type="text" data-di="greetText" value="${esc(V.greetText)}" placeholder="np. Do dzieła, {imię}!"></div>` : ''}
    ${tog('confetti', 'Konfetti (osiągnięty cel, 5. i 10. rzecz dnia)')}
    ${tog('vibrate', 'Wibracje przy odhaczaniu')}
    ${tog('notify', 'Powiadomienia o zmianach drugiej osoby', 'Krótki komunikat, gdy ktoś odhaczy coś na innym telefonie')}
  </div>

  <div class="sec-title">Osoby i listy <span class="hint" style="font-family:var(--body)">· wspólne dla obu telefonów</span></div>
  <div class="rows">${OWNERS.map(o => { const p = person(o); return `<div class="row col"><div style="display:flex;gap:10px;align-items:center">${avatar(o)}<input type="text" data-pp="${o}" data-f="name" value="${esc(p.name)}" maxlength="24" placeholder="Nazwa"><input type="text" data-pp="${o}" data-f="emoji" value="${esc(p.emoji || '')}" maxlength="8" placeholder="emoji" style="max-width:80px;text-align:center"></div><div class="swatches" style="justify-content:flex-start">${PALETTE.map(c => `<button class="sw ${p.color === c ? 'on' : ''}" style="--c:${c}" data-a="pcol" data-o="${o}" data-v="${c}"></button>`).join('')}</div></div>`; }).join('')}</div>

  <div class="sec-title">Kategorie</div>
  <div class="rows"><div class="row click" data-a="cats"><span>${cats(true).slice(0, 8).map(c => c.emoji).join(' ')} …</span><span class="vpill">${cats(true).length} · edytuj ${ic('right', 16)}</span></div></div>

  <div class="sec-title">Synchronizacja dwóch telefonów</div>
  <div class="rows">
    <div class="row"><span class="k">Stan</span><span class="v">${stPill}${pending ? `<span class="hint">${pending} do wysłania</span>` : ''}</span></div>
    ${st.msg ? `<div class="row"><span class="hint">${esc(st.msg)}</span></div>` : ''}
    <div class="row col"><label for="su">Adres serwera (Google Apps Script, kończy się na /exec)</label><input id="su" type="url" data-di="syncUrl" value="${esc(V.syncUrl)}" placeholder="https://script.google.com/macros/s/…/exec" autocomplete="off"></div>
    <div class="row col"><label for="sk">Klucz (wspólne hasło obu telefonów)</label><input id="sk" type="text" data-di="syncKey" value="${esc(V.syncKey)}" placeholder="np. nasza-lista-2026" autocomplete="off"></div>
    <div class="row col"><span class="k">Sprawdzaj zmiany co</span>${seg('syncEvery', [[5, '5 s'], [15, '15 s'], [30, '30 s'], [60, '1 min']], V.syncEvery)}</div>
    <div class="row col">
      <button class="btn pri block" data-a="connect">${ic('sync', 18)} ${V.syncUrl ? 'Synchronizuj teraz' : 'Połącz'}</button>
      ${V.syncUrl ? `<button class="btn soft block" data-a="sharelink">${ic('share', 18)} Link dla drugiego telefonu</button>` : ''}
      <button class="btn block" data-a="copygs">${ic('copy', 18)} Kopiuj kod serwera (Kod.gs)</button>
      ${V.syncUrl ? `<button class="btn danger block" data-a="disconnect">Rozłącz ten telefon</button>` : ''}
    </div>
    <div class="row col"><span class="k">Jak to uruchomić (raz, ok. 3 min)</span><ol class="steps">
      <li>Kliknij <b>Kopiuj kod serwera</b>.</li>
      <li>Wejdź na <b>script.google.com</b> → <b>Nowy projekt</b>, wklej kod, zapisz.</li>
      <li><b>Wdróż → Nowe wdrożenie → Aplikacja internetowa</b>; wykonaj jako <b>Ja</b>, dostęp: <b>Każdy</b>. Zezwól na dostęp.</li>
      <li>Skopiuj adres <code>…/exec</code>, wklej powyżej, wymyśl klucz i kliknij <b>Połącz</b>.</li>
      <li>Na drugim telefonie otwórz <b>Link dla drugiego telefonu</b> (wyślij go SMS-em lub komunikatorem).</li>
    </ol><div class="hint">Dane leżą w pliku „odhaczone-dane.json” na Twoim Dysku Google. Bez internetu wszystko działa – zmiany wyślą się później.</div></div>
  </div>

  <div class="sec-title">Dane</div>
  <div class="rows"><div class="row col">
    <button class="btn block" data-a="export">${ic('download', 18)} Eksportuj kopię (JSON)</button>
    <button class="btn block" data-a="import">${ic('upload', 18)} Importuj z pliku</button>
    <button class="btn danger block" data-a="wipe">${ic('trash', 18)} Wyczyść dane na tym telefonie</button>
  </div></div>
  <div class="hint" style="text-align:center;margin:20px 0 10px">Odhaczone ${VERSION} · ${Object.values(D.goals).filter(g => !g.del).length} celów · ${Object.values(D.checks).filter(c => !c.del && c.v).length} odhaczeń</div>`;
}

/* ======================================================================
   SYNCHRONIZACJA (Google Apps Script)
   ====================================================================== */
let syncBusy = false, syncAgain = false, syncTimer = null, pollTimer = null, firstSync = true;
function setSync(st, msg) { UI.sync = { st, msg: msg || '', at: Date.now() }; updateSyncDots(); }
function updateSyncDots() {
  document.querySelectorAll('.ibtn .dot').forEach(d => { d.className = 'dot ' + (!V.syncUrl ? 'off' : UI.sync.st); });
  if (UI.route === 'settings' && !document.activeElement.matches('input,textarea')) render();
}
function scheduleSync(ms = 500) { if (!V.syncUrl) return; clearTimeout(syncTimer); syncTimer = setTimeout(sync, ms); }
function startPolling() {
  clearInterval(pollTimer);
  if (!V.syncUrl) return;
  pollTimer = setInterval(() => { if (document.visibilityState === 'visible') sync(); }, Math.max(5, +V.syncEvery || 15) * 1000);
}
async function sync() {
  if (!V.syncUrl) return;
  if (syncBusy) { syncAgain = true; return; }
  syncBusy = true;
  const keys = Object.keys(D.dirty);
  const sent = {};
  const ch = keys.map(k => { const [t, id] = [k.slice(0, k.indexOf('/')), k.slice(k.indexOf('/') + 1)]; const e = D[t] && D[t][id]; if (!e) return null; sent[k] = e.u; return Object.assign({ t }, e); }).filter(Boolean);
  if (ch.length) setSync('busy');
  try {
    const res = await fetch(V.syncUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ k: V.syncKey, since: D.rev, ch }), redirect: 'follow' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const j = await res.json();
    if (!j.ok) { setSync('err', j.err === 'klucz' ? 'Zły klucz – wpisz ten sam, co na pierwszym telefonie.' : 'Błąd serwera: ' + (j.err || '')); return; }
    if (j.reset) { D.rev = 0; markAllDirty(); saveData(); syncAgain = true; return; }
    Object.keys(sent).forEach(k => { if (D.dirty[k] === sent[k]) delete D.dirty[k]; });
    const changed = applyRemote(j.items || []);
    D.rev = j.rev || D.rev;
    saveData();
    setSync('ok', 'Ostatnia synchronizacja: ' + timeAgo(Date.now()));
    if (changed) { render(); refreshSheet(); }
  } catch (e) {
    setSync('err', navigator.onLine === false ? 'Brak internetu – zmiany zostaną wysłane później.' : 'Nie udało się połączyć z serwerem (' + e.message + '). Sprawdź adres i czy wdrożenie ma dostęp „Każdy”.');
  } finally {
    syncBusy = false; firstSync = false;
    if (syncAgain) { syncAgain = false; setTimeout(sync, 50); }
  }
}
function applyRemote(items) {
  let changed = false; const notes = [], incoming = [];
  items.forEach(it => {
    const t = it.t; if (!TYPES.includes(t) || !it.id) return;
    const cur = D[t][it.id];
    if (cur && (cur.u || 0) > (it.u || 0)) return;
    if (cur && cur.u === it.u) return;
    const e = Object.assign({}, it); delete e.t; delete e.r;
    if (t === 'checks' && !firstSync && e.by && e.by !== V.me && e.v > 0 && (!cur || (cur.v || 0) < e.v) && D.goals[e.g]) notes.push({ by: e.by, title: D.goals[e.g].title });
    if (t === 'logs' && !firstSync && !cur && !e.del && e.by && e.by !== V.me) notes.push({ by: e.by, title: e.title });
    if (t === 'msgs' && !firstSync && !cur && V.me && e.to === V.me && e.from !== V.me && Date.now() - (e.c || 0) < 864e5) incoming.push(e);
    if (t === 'msgs' && !firstSync && cur && !e.del && V.me && e.from === V.me) {
      if (e.re && e.re !== cur.re) notes.push({ by: e.to, msg: `${e.re} na „${e.text}”` });
      else if (e.seen && !cur.seen) notes.push({ by: e.to, msg: `przeczytane: „${e.text}”` });
    }
    D[t][it.id] = e; changed = true;
    const k = t + '/' + it.id; if (D.dirty[k] && D.dirty[k] <= e.u) delete D.dirty[k];
  });
  incoming.forEach(m => {
    toast(`${avatar(m.from, 'sm')} <span><b>${esc(person(m.from).name)}:</b> ${esc(m.text)}</span>`, 6000);
    if (navigator.vibrate && V.vibrate) try { navigator.vibrate([200, 100, 200]); } catch (e) { }
    if ('Notification' in window && Notification.permission === 'granted' && navigator.serviceWorker) navigator.serviceWorker.ready.then(r => r.showNotification(person(m.from).name, { body: m.text, icon: 'icon-192.png', badge: 'icon-192.png', tag: m.id, vibrate: [200, 100, 200] })).catch(() => { });
  });
  const mnotes = notes.filter(n => n.msg);
  mnotes.forEach(n => toast(`${avatar(n.by, 'sm')} <span><b>${esc(person(n.by).name)}</b> ${esc(n.msg)}</span>`, 3500));
  if (V.notify && notes.length > mnotes.length) {
    const nn = notes.filter(n => !n.msg), n = nn[nn.length - 1];
    toast(`${avatar(n.by, 'sm')} <span><b>${esc(person(n.by).name)}</b> – zrobione: ${esc(n.title)}${nn.length > 1 ? ` <span style="opacity:.7">(+${nn.length - 1})</span>` : ''}</span>`, 3500);
  }
  return changed;
}
function markAllDirty() { TYPES.forEach(t => Object.values(D[t]).forEach(e => { D.dirty[t + '/' + e.id] = e.u || 1; })); }
function connect() {
  V.syncUrl = (V.syncUrl || '').trim(); V.syncKey = (V.syncKey || '').trim();
  if (!/^https:\/\/script\.google(usercontent)?\.com\//.test(V.syncUrl)) { toast('Wklej adres z Apps Script (https://script.google.com/…/exec)'); return; }
  if (!V.syncKey) { toast('Wymyśl klucz – to samo hasło wpiszesz na drugim telefonie'); return; }
  saveDev(); markAllDirty(); saveData(); startPolling(); sync();
}
function shareLink() {
  const payload = btoa(unescape(encodeURIComponent(JSON.stringify({ u: V.syncUrl, k: V.syncKey }))));
  const url = location.origin + location.pathname + '#polacz=' + payload;
  if (navigator.share) navigator.share({ title: 'Odhaczone – wspólna lista', text: 'Otwórz, żeby połączyć naszą wspólną listę:', url }).catch(() => { });
  else copyText(url, 'Link skopiowany – wyślij go na drugi telefon');
}
function readHashLink() {
  const m = location.hash.match(/#polacz=([^&]+)/); if (!m) return;
  history.replaceState(null, '', location.pathname);
  try {
    const j = JSON.parse(decodeURIComponent(escape(atob(m[1]))));
    if (!j.u) return;
    if (V.syncUrl === j.u && V.syncKey === j.k) { toast('Ten telefon jest już połączony'); return; }
    if (!confirm('Połączyć ten telefon ze wspólną listą?')) return;
    V.syncUrl = j.u; V.syncKey = j.k || ''; saveDev(); markAllDirty(); saveData(); startPolling(); sync();
    toast('Połączono – pobieram listę…');
  } catch (e) { toast('Nieprawidłowy link'); }
}
function copyText(t, msg) {
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast(msg || 'Skopiowano')).catch(() => {
    const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast(msg || 'Skopiowano'); } catch (e) { prompt('Skopiuj:', t); }
    ta.remove();
  });
}

/* ======================================================================
   ZDARZENIA
   ====================================================================== */
const A = {
  tab: el => { closeMenu(); UI.tab = el.dataset.v; V.lastTab = UI.tab; UI.cat = ''; UI.q = ''; saveDev(); render(); window.scrollTo({ top: 0 }); },
  month: el => { UI.month = addMonths(UI.month, +el.dataset.v); UI.sel = UI.month === thisMonth() ? today() : UI.month + '-01'; render(); },
  gotoday: () => { closeMenu(); UI.month = thisMonth(); UI.sel = today(); render(); },
  gotoday2: el => { UI.sel = el.dataset.v; UI.month = UI.sel.slice(0, 7); UI.tab = UI.bf || V.me || 'wspolne'; render(); window.scrollTo({ top: 0 }); },
  dstep: el => { const d = parseD(UI.sel); d.setDate(d.getDate() + +el.dataset.v); UI.sel = ymd(d); UI.month = UI.sel.slice(0, 7); render(); },
  qadd: () => { const t = (UI.qa || '').trim(); if (!t) { const el = $('#qa'); if (el) el.focus(); toast('Wpisz, co się udało – albo stuknij podpowiedź'); return; } addLog(tabOwner(), { title: t, cat: UI.qcat, g: UI.qlink }); },
  qcat: el => { UI.qcat = UI.qcat === el.dataset.v ? '' : el.dataset.v; UI.qlink = ''; render(); },
  qmore: () => { UI.qmore = !UI.qmore; render(); },
  qlink: el => { UI.qlink = UI.qlink === el.dataset.v ? '' : el.dataset.v; const g = D.goals[UI.qlink]; if (g && !(UI.qa || '').trim()) UI.qa = g.title; render(); },
  rq: el => addLog(tabOwner(), { title: el.dataset.t, cat: el.dataset.c, g: UI.qlink }),
  addlog: () => { closeMenu(); openLogForm(null); },
  addgoal: () => { closeMenu(); openGoalForm(null); },
  openlog: el => { const l = D.logs[el.dataset.v]; if (l) openLogForm(l); },
  lf: el => { const k = el.dataset.k; LF[k] = el.dataset.v; if (k === 'owner') LF.g = ''; paintSheet(); },
  lsugg: el => { LF.title = el.dataset.t; if (!LF.cat) LF.cat = el.dataset.c; paintSheet(); },
  newcat2: () => openCatForm(null, 'log'),
  savelog: () => saveLog(),
  dellog: () => { if (!confirm('Usunąć ten wpis?')) return; put('logs', Object.assign({}, D.logs[LF.id], { del: true })); LF = null; closeSheet(); toast('Usunięto wpis'); },
  bf: el => { UI.bf = el.dataset.v; render(); },
  // jadłospis
  mday: el => { UI.msel = el.dataset.v; render(); },
  mday2: el => { UI.msel = el.dataset.v; UI.mmode = 'day'; render(); window.scrollTo({ top: 0 }); },
  mweek: el => { UI.msel = addDays(UI.msel, +el.dataset.v); render(); },
  mmode: el => { UI.mmode = el.dataset.v; render(); },
  madd: el => { const sl = el.dataset.v; addMeal(sl, (UI.ma || {})[sl]); UI.ma[sl] = ''; render(); const x = $('#ma-' + sl); if (x) x.focus(); },
  maddsheet: () => openMealForm(null),
  mfav: el => { const f = mealHistory().find(x => x.title === el.dataset.t); openMealForm(null, { title: el.dataset.t, slot: f ? f.m.slot : slots()[0].id, ingr: f ? f.m.ingr || '' : '', note: f ? f.m.note || '' : '' }); },
  mtick: el => { const m = D.meals[el.dataset.v]; put('meals', Object.assign({}, m, { done: !m.done, by: m.done ? '' : V.me })); buzz(12); },
  mopen: el => openMealForm(D.meals[el.dataset.v]),
  mf: el => { MF[el.dataset.k] = el.dataset.v; paintSheet(); },
  mfsugg: el => { const f = mealHistory().find(x => x.title === el.dataset.t); MF.title = el.dataset.t; if (f) { if (!MF.ingr) MF.ingr = f.m.ingr || ''; if (!MF.note) MF.note = f.m.note || ''; } paintSheet(); },
  msave: () => saveMeal(),
  mdel: () => { if (!confirm('Usunąć ten posiłek z planu?')) return; put('meals', Object.assign({}, D.meals[MF.id], { del: true })); MF = null; closeSheet(); },
  mfshop: () => { const lines = (MF.ingr || '').split('\n').filter(x => x.trim()); if (!lines.length) { toast('Najpierw wpisz składniki (jeden w linii)'); return; } ingrToShop(lines, MF.title); },
  mcopyweek: () => {
    const week = weekOf(UI.msel); let n = 0;
    week.forEach(d => { if (mealsOn(d).length) return; mealsOn(addDays(d, -7)).forEach((m, i) => { put('meals', Object.assign(clone(m), { id: uid(), date: d, done: false, by: '', c: Date.now() + n + i }), true); n++; }); });
    render(); toast(n ? `Skopiowano ${n} ${plural(n, 'posiłek', 'posiłki', 'posiłków')} (tylko do pustych dni)` : 'Brak posiłków do skopiowania (albo dni są już zaplanowane)');
  },
  mtoshop: () => { const lines = []; weekOf(UI.msel).forEach(d => mealsOn(d).filter(m => !m.done).forEach(m => (m.ingr || '').split('\n').forEach(x => { if (x.trim()) lines.push(x); }))); if (!lines.length) { toast('Posiłki w tym tygodniu nie mają wpisanych składników'); return; } ingrToShop(lines, 'jadłospis'); },
  mclearday: () => { const ms = mealsOn(UI.msel); if (!confirm(`Usunąć ${ms.length} ${plural(ms.length, 'posiłek', 'posiłki', 'posiłków')} z tego dnia?`)) return; ms.forEach(m => put('meals', Object.assign({}, m, { del: true }), true)); render(); },
  // zakupy
  sadd: () => { if (!(UI.sq || '').trim()) { const x = $('#sq'); if (x) x.focus(); return; } addShop(UI.sq); const x = $('#sq'); if (x) x.focus(); },
  sfreq: el => addShop(el.dataset.t),
  stick: el => { const x = D.shop[el.dataset.v]; put('shop', Object.assign({}, x, { done: !x.done, doneBy: x.done ? '' : V.me })); buzz(x.done ? 8 : 14); },
  sopen: el => openShopForm(D.shop[el.dataset.v]),
  sf: el => { SF[el.dataset.k] = el.dataset.v; paintSheet(); },
  ssave: () => { if (!(SF.title || '').trim()) { toast('Wpisz nazwę'); return; } const x = Object.assign({}, D.shop[SF.id], { title: SF.title.trim(), qty: (SF.qty || '').trim(), grp: SF.grp, list: SF.list || 'main', note: (SF.note || '').trim() }); put('shop', x); SF = null; closeSheet(); },
  sdel: () => { put('shop', Object.assign({}, D.shop[SF.id], { del: true })); SF = null; closeSheet(); },
  sclear: () => { const got = shopItems(UI.slist).filter(x => x.done); got.forEach(x => put('shop', Object.assign({}, x, { del: true }), true)); render(); toast(`Usunięto z koszyka: ${got.length}`); },
  sshare: () => { const items = shopItems(UI.slist).filter(x => !x.done); if (!items.length) { toast('Lista jest pusta'); return; } let t = '🛒 ' + (shopLists().find(l => l.id === UI.slist) || {}).name + '\n'; groups().forEach(g => { const xs = items.filter(x => grp(x.grp).id === g.id); if (xs.length) t += `\n${g.emoji} ${g.name}\n` + xs.map(x => `• ${x.title}${x.qty ? ' – ' + x.qty : ''}${x.note ? ' (' + x.note + ')' : ''}`).join('\n') + '\n'; }); if (navigator.share) navigator.share({ text: t }).catch(() => { }); else copyText(t, 'Lista skopiowana'); },
  slist: el => { UI.slist = el.dataset.v; render(); },
  grplist: () => openGrpList(),
  grpadd: () => openGrpForm(null, 'list'),
  grpaddsf: () => openGrpForm(null, 'sf'),
  grpedit: el => openGrpForm(grp(el.dataset.v), 'list'),
  grpback: () => { const b = GF && GF.back; GF = null; if (b === 'sf' && SF) openSheet(shopFormHtml); else openGrpList(); },
  grpsave: () => saveGrp(),
  gemo: el => { GF.emoji = el.dataset.v; paintSheet(); },
  grpmove: el => { const c = grpCfg(), i = c.groups.findIndex(g => g.id === el.dataset.v), j = i + (+el.dataset.d); if (i < 0 || j < 0 || j >= c.groups.length) return; [c.groups[i], c.groups[j]] = [c.groups[j], c.groups[i]]; put('cfg', c, true); paintSheet(); render(); },
  grpdel: () => { const g = grp(GF.id); const n = Object.values(D.shop).filter(x => !x.del && x.grp === g.id).length; if (!confirm(`Usunąć dział „${g.name}”?${n ? ` Produkty z tego działu (${n}) trafią do „Inne”.` : ''}`)) return; const c = grpCfg(); c.groups = c.groups.filter(x => x.id !== g.id); put('cfg', c, true); GF = null; openGrpList(); render(); },
  grpreset: () => { if (!confirm('Przywrócić domyślne działy sklepu? Własne działy i zmiany słów kluczowych zostaną usunięte.')) return; put('cfg', { id: 'shopgrp', groups: DEF_GROUPS.map(g => ({ id: g[0], name: g[1], emoji: g[2], kw: g[3] })) }, true); paintSheet(); render(); },
  slistadd: () => { const n = (prompt('Nazwa nowej listy (np. Drogeria, Na działkę):') || '').trim(); if (!n) return; const c = clone(D.cfg.shopcfg || { id: 'shopcfg', lists: shopLists() }); const id = 'l' + uid(); c.lists.push({ id, name: n.slice(0, 24), emoji: '🛍️' }); put('cfg', c, true); UI.slist = id; render(); },
  listdel: el => { const l = shopLists().find(x => x.id === el.dataset.v); if (!l || !confirm(`Usunąć listę „${l.name}” razem z jej produktami?`)) return; const c = clone(D.cfg.shopcfg); c.lists.find(x => x.id === l.id).del = true; put('cfg', c, true); shopItems(l.id).forEach(x => put('shop', Object.assign({}, x, { del: true }), true)); render(); },
  slotadd: () => { const n = (prompt('Nazwa posiłku dnia (np. II śniadanie, Podwieczorek):') || '').trim(); if (!n) return; const c = clone(D.cfg.mealcfg || { id: 'mealcfg', slots: slots() }); c.slots.push({ id: 's' + uid(), name: n.slice(0, 24), emoji: '🍽️' }); put('cfg', c); },
  slotdel: el => { const x = slots().find(s => s.id === el.dataset.v); if (!x || !confirm(`Usunąć „${x.name}” z jadłospisu? Zaplanowane posiłki trafią do „Inne”.`)) return; const c = clone(D.cfg.mealcfg || { id: 'mealcfg', slots: slots() }); c.slots = c.slots.filter(s => s.id !== x.id); put('cfg', c); },
  slotmove: el => { const c = clone(D.cfg.mealcfg || { id: 'mealcfg', slots: slots() }); const i = c.slots.findIndex(s => s.id === el.dataset.v); if (i > 0) { [c.slots[i - 1], c.slots[i]] = [c.slots[i], c.slots[i - 1]]; put('cfg', c); } },
  // wiadomości
  msgs: () => { closeMenu(); openMsgs(); },
  msgquick: el => sendMsg(el.dataset.t),
  msgreact: el => reactMsg(el.dataset.v, el.dataset.r),
  msgsend: () => sendMsg(UI.msgtxt),
  pushhelp: () => openSheet(pushHelpHtml, { live: true }),
  pushnew: () => { if (!V.me) { openWhoAmI(false); return; } const c = clone(ncfg()); c[V.me] = 'odhaczone-' + V.me + '-' + Math.random().toString(36).slice(2, 8) + Math.random().toString(36).slice(2, 8); put('cfg', c); refreshSheet(); },
  pushcopy: () => copyText(ncfg()[V.me], 'Nazwa kanału skopiowana – wklej ją w aplikacji ntfy'),
  pushtest: async () => { const ok = await pushNtfy(ncfg()[V.me], 'test', '🔔 Działa! Tak będą wyglądać wiadomości od drugiej osoby.'); toast(ok ? 'Wysłano test – sprawdź powiadomienie' : 'Nie udało się wysłać (brak internetu?)'); },
  pushoff: () => { if (!confirm('Wyłączyć powiadomienia na tym kanale? Druga osoba nie będzie mogła Cię „zawołać”.')) return; const c = clone(ncfg()); c[V.me] = ''; put('cfg', c); refreshSheet(); },
  notifperm: () => { if (!('Notification' in window)) { toast('Ta przeglądarka nie obsługuje powiadomień'); return; } Notification.requestPermission().then(() => render()); },
  catf: el => { UI.cat = UI.cat === el.dataset.v ? '' : el.dataset.v; render(); },
  collapse: el => { const k = el.dataset.v; V.collapsed[k] = !isClosed(k); saveDev(); render(); },
  add: () => { closeMenu(); openLogForm(null); },
  open: el => openDetail(el.dataset.g),
  tick: el => { const g = D.goals[el.dataset.g]; const k = g.id + '@' + UI.month; setCheck(g, UI.month, chkV(k) ? 0 : 1); },
  tickday: el => { const g = D.goals[el.dataset.g], d = el.dataset.d; setCheck(g, d, chkV(g.id + '@' + d) ? 0 : 1); },
  inc: el => { const g = D.goals[el.dataset.g]; setCheck(g, UI.month, chkV(g.id + '@' + UI.month) + 1); },
  dec: el => { const g = D.goals[el.dataset.g]; const v = chkV(g.id + '@' + UI.month); if (v > 0) setCheck(g, UI.month, v - 1); else if (progress(g, UI.month).raw > 0) toast('To zaliczenie pochodzi z wpisu w dzienniku – usuń wpis albo odłącz go od celu'); },
  selday: el => { UI.sel = el.dataset.v; const m = UI.sel.slice(0, 7); if (m !== UI.month) UI.month = m; render(); },
  seltoday: () => { UI.sel = today(); UI.month = thisMonth(); render(); },
  calmode: () => { UI.calOpen = (UI.calOpen || V.calMode) === 'week' ? 'month' : 'week'; render(); },
  calstep: el => {
    const n = +el.dataset.v, mode = UI.calOpen || V.calMode;
    if (mode === 'week') { const d = parseD(UI.sel); d.setDate(d.getDate() + 7 * n); UI.sel = ymd(d); UI.month = UI.sel.slice(0, 7); }
    else { UI.month = addMonths(UI.month, n); UI.sel = UI.month === thisMonth() ? today() : UI.month + '-01'; }
    render();
  },
  togglecal: () => { closeMenu(); V.showCal = !V.showCal; saveDev(); render(); toast(V.showCal ? 'Kalendarz włączony' : 'Kalendarz ukryty'); },
  menu: (el, e) => { e.stopPropagation(); openMenu(el); },
  settings: () => { closeMenu(); UI.route = 'settings'; render(); window.scrollTo({ top: 0 }); },
  closesettings: () => { UI.route = 'main'; render(); window.scrollTo({ top: 0 }); },
  theme: () => { closeMenu(); V.theme = resolvedTheme() === 'dark' ? 'light' : 'dark'; saveDev(); applyLook(); render(); },
  syncnow: () => { closeMenu(); if (!V.syncUrl) { UI.route = 'settings'; render(); toast('Najpierw skonfiguruj synchronizację'); setTimeout(() => { const el = $('#su'); if (el) el.scrollIntoView({ block: 'center' }); }, 50); return; } sync().then(() => { if (UI.sync.st === 'ok') toast('Zsynchronizowano'); else if (UI.sync.msg) toast(esc(UI.sync.msg), 4000); }); },
  whoami: () => openWhoAmI(false),
  setme: el => { V.me = el.dataset.v; if (!UI.tab) UI.tab = V.me; saveDev(); closeSheet(); render(); },
  copyprev: () => { closeMenu(); copyPrev(); },
  closesheet: () => closeSheet(),
  share: () => { const t = summaryText(UI.month); if (navigator.share) navigator.share({ text: t }).catch(() => { }); else copyText(t, 'Podsumowanie skopiowane'); },
  // formularz
  f: el => { const k = el.dataset.k; let v = el.dataset.v; if (['target', 'prio'].includes(k)) v = +v; F[k] = v; if (k === 'kind' && v === 'days' && !(F.days || []).length) { F.days = [1, 4]; if (F.isNew) F.repeat = true; } paintSheet(); },
  fday: el => { const d = +el.dataset.v; F.days = F.days || []; F.days = F.days.includes(d) ? F.days.filter(x => x !== d) : F.days.concat(d); paintSheet(); },
  fdays: el => { F.days = el.dataset.v ? el.dataset.v.split(',').map(Number) : []; paintSheet(); },
  sugg: el => { F.title = el.dataset.v; paintSheet(); },
  savegoal: () => saveGoal(),
  delgoal: () => deleteGoal(F.id),
  delgoal2: el => deleteGoal(el.dataset.g),
  enddgoal: el => { const g = D.goals[el.dataset.g]; put('goals', Object.assign({}, g, { until: addMonths(UI.month, -1) })); closeSheet(); toast('Cel zakończony'); },
  harddel: el => { const g = D.goals[el.dataset.g]; put('goals', Object.assign({}, g, { del: true })); closeSheet(); toast('Usunięto cel'); },
  editgoal: el => openGoalForm(D.goals[el.dataset.g]),
  dtab: el => { DT.tab = el.dataset.v; paintSheet(); },
  newcat: () => openCatForm(null, 'form'),
  // kategorie
  cats: () => { closeMenu(); openCatList(); },
  addcat: () => openCatForm(null, 'list'),
  editcat: el => openCatForm(D.cats[el.dataset.v], 'list'),
  catback: () => { const b = CF && CF.back; CF = null; if (b === 'log' && LF) openSheet(logFormHtml); else if (b === 'form' && F) openSheet(goalFormHtml); else if (b === 'list') openCatList(); else closeSheet(); },
  cemo: el => { CF.emoji = el.dataset.v; paintSheet(); },
  ccol: el => { CF.color = el.dataset.v; paintSheet(); },
  savecat: () => saveCat(),
  delcat: () => {
    const n = Object.values(D.goals).filter(g => !g.del && g.cat === CF.id).length;
    if (!confirm(`Usunąć kategorię „${CF.name}”?${n ? `\n${n} ${plural(n, 'cel przejdzie', 'cele przejdą', 'celów przejdzie')} do „Inne”.` : ''}`)) return;
    Object.values(D.goals).filter(g => !g.del && g.cat === CF.id).forEach(g => put('goals', Object.assign({}, g, { cat: 'inne' }), true));
    put('cats', Object.assign({}, D.cats[CF.id], { del: true }), true);
    CF = null; openCatList(); render();
  },
  catmove: el => {
    const cs = cats(true), i = cs.findIndex(c => c.id === el.dataset.v), j = i + +el.dataset.d;
    if (j < 0 || j >= cs.length) return;
    [cs[i], cs[j]] = [cs[j], cs[i]];
    cs.forEach((c, k) => { if (c.order !== k) put('cats', Object.assign({}, c, { order: k }), true); });
    paintSheet(); render();
  },
  // ustawienia
  dev: el => { const k = el.dataset.k; let v = el.dataset.v; if (typeof DEF_DEV[k] === 'number') v = +v; V[k] = v; saveDev(); applyLook(); if (k === 'syncEvery') startPolling(); if (k === 'me' && !UI.tab) UI.tab = v; render(); },
  pcol: el => { const p = clone(D.cfg.people); p[el.dataset.o].color = el.dataset.v; put('cfg', p); },
  connect: () => connect(),
  disconnect: () => { if (!confirm('Rozłączyć ten telefon? Dane zostaną na telefonie, ale przestaną się synchronizować.')) return; V.syncUrl = ''; saveDev(); clearInterval(pollTimer); setSync('off'); render(); },
  sharelink: () => shareLink(),
  copygs: () => fetch('Kod.gs').then(r => r.text()).then(t => copyText(t, 'Kod serwera skopiowany – wklej go w script.google.com')).catch(() => toast('Nie udało się pobrać Kod.gs')),
  export: () => {
    const blob = new Blob([JSON.stringify({ app: 'odhaczone', at: new Date().toISOString(), data: { cats: D.cats, goals: D.goals, checks: D.checks, cfg: D.cfg }, device: V }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'odhaczone-' + today() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  },
  import: () => {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
    inp.onchange = () => {
      const f = inp.files[0]; if (!f) return;
      f.text().then(t => {
        const j = JSON.parse(t); if (j.app !== 'odhaczone' || !j.data) throw new Error();
        if (!confirm('Wczytać kopię? Nowsze wpisy z pliku zastąpią obecne.')) return;
        TYPES.forEach(tp => Object.values(j.data[tp] || {}).forEach(e => { const cur = D[tp][e.id]; if (!cur || (e.u || 0) >= (cur.u || 0)) { D[tp][e.id] = e; D.dirty[tp + '/' + e.id] = e.u || 1; } }));
        saveData(); scheduleSync(); render(); toast('Wczytano kopię');
      }).catch(() => toast('To nie jest plik kopii Odhaczone'));
    };
    inp.click();
  },
  wipe: () => {
    if (!confirm('Usunąć wszystkie dane z TEGO telefonu? (Jeśli jest synchronizacja, lista wróci z serwera.)')) return;
    localStorage.removeItem(LS_DATA); location.reload();
  }
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]');
  if (!el || el.disabled) return;
  const fn = A[el.dataset.a];
  if (fn) { e.preventDefault(); fn(el, e); }
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.in === 'q') { UI.q = el.value; render(); return; }
  if (el.dataset.in === 'qa') { UI.qa = el.value; return; }
  if (el.dataset.in === 'ma') { const had = !!UI.ma[el.dataset.slot]; UI.ma[el.dataset.slot] = el.value; if (had !== !!el.value) render(); return; }
  if (el.dataset.in === 'sq') { UI.sq = el.value; return; }
  if (el.dataset.in === 'msgtxt') { UI.msgtxt = el.value; return; }
  if (el.dataset.mi && MF) { MF[el.dataset.mi] = el.value; return; }
  if (el.dataset.si && SF) { SF[el.dataset.si] = el.value; return; }
  if (el.dataset.gi && GF) { GF[el.dataset.gi] = el.value; if (el.dataset.gi === 'emoji') { paintSheet(); const x = $('[data-gi="emoji"]'); if (x) { x.focus(); x.setSelectionRange(99, 99); } } return; }
  if (el.dataset.li && LF) { LF[el.dataset.li] = el.value; return; }
  if (el.dataset.fi && F) { F[el.dataset.fi] = el.value; return; }
  if (el.dataset.ci && CF) { CF[el.dataset.ci] = el.value; if (el.dataset.ci === 'emoji') { paintSheet(); const x = $('[data-ci="emoji"]'); if (x) { x.focus(); x.setSelectionRange(99, 99); } } return; }
  if (el.dataset.di) { V[el.dataset.di] = el.value; saveDev(); if (el.dataset.di === 'accent') applyLook(); return; }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.mc && MF) { MF[el.dataset.mc] = el.checked; return; }
  if (el.dataset.mi === 'date' && MF) { paintSheet(); return; }
  if (el.dataset.quick) { const c = clone(ncfg()); c.quick = el.value.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 16); put('cfg', c, true); toast('Zapisano szybkie wiadomości'); return; }
  if (el.dataset.slotf) { const c = clone(D.cfg.mealcfg || { id: 'mealcfg', slots: slots() }); const x = c.slots.find(s => s.id === el.dataset.slotf); if (x && el.value.trim()) { x[el.dataset.f] = el.value.trim(); put('cfg', c, true); } return; }
  if (el.dataset.listf) { const c = clone(D.cfg.shopcfg || { id: 'shopcfg', lists: shopLists() }); const x = c.lists.find(s => s.id === el.dataset.listf); if (x && el.value.trim()) { x[el.dataset.f] = el.value.trim(); put('cfg', c, true); } return; }
  if (el.dataset.ch === 'seldate') { if (el.value) { UI.sel = el.value; UI.month = el.value.slice(0, 7); render(); } return; }
  if (el.dataset.li === 'date' && LF) { paintSheet(); return; }
  if (el.dataset.fc && F) { F[el.dataset.fc] = el.checked; return; }
  if (el.dataset.cc && CF) { CF[el.dataset.cc] = el.checked; return; }
  if (el.dataset.ci === 'color' && CF) { paintSheet(); return; }
  if (el.dataset.dc) { V[el.dataset.dc] = el.checked; saveDev(); applyLook(); render(); return; }
  if (el.dataset.di === 'accent') { render(); return; }
  if (el.dataset.pp) {
    const p = clone(D.cfg.people), o = el.dataset.pp, f = el.dataset.f;
    p[o][f] = el.value.trim() || (f === 'name' ? ({ justyna: 'Justyna', marcin: 'Marcin', wspolne: 'Wspólne' })[o] : '');
    put('cfg', p); return;
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('#menu')) closeMenu(); else if (SH) closeSheet(); }
  if (e.key === 'Enter' && e.target.id === 'qa') { e.preventDefault(); A.qadd(); }
  if (e.key === 'Enter' && e.target.id && e.target.id.startsWith('ma-')) { e.preventDefault(); A.madd({ dataset: { v: e.target.dataset.slot } }); }
  if (e.key === 'Enter' && e.target.id === 'sq') { e.preventDefault(); A.sadd(); }
  if (e.key === 'Enter' && e.target.id === 'msgtxt') { e.preventDefault(); A.msgsend(); }
  if (e.key === 'Enter' && e.target.id === 'mf-title') { e.preventDefault(); saveMeal(); }
  if (e.key === 'Enter' && e.target.id === 'l-title') { e.preventDefault(); saveLog(); }
  if (e.key === 'Enter' && e.target.id === 'f-title') { e.preventDefault(); saveGoal(); }
  if (e.key === 'Enter' && e.target.id === 'c-name') { e.preventDefault(); saveCat(); }
});
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    if (UI.month === UI._lastToday) { /* nic */ }
    const t = today(); if (UI._lastToday && UI._lastToday !== t) { UI.sel = t; UI.month = t.slice(0, 7); render(); }
    UI._lastToday = t;
    pruneMsgs();
    if (SH && SH.render === msgsHtml) markRead();
    sync();
  }
});
window.addEventListener('online', () => sync());

/* ---------- start ---------- */
UI._lastToday = today();
applyLook();
pruneMsgs();
render();
readHashLink();
if (!V.me) openWhoAmI(true);
if (V.syncUrl) { setSync('busy'); startPolling(); sync(); }
