'use strict';

const API_SCOREBOARD = 'https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard?dates=2026&limit=200';
const API_STANDINGS = 'https://site.api.espn.com/apis/v2/sports/soccer/fifa.world/standings';
const API_SUMMARY = 'https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/summary?event=';
const FALLBACK_LOGO = 'https://a.espncdn.com/i/teamlogos/soccer/500/default-team-logo-500.png';

const STORAGE_KEYS = {
  lang: 'wc26_lang',
  tz: 'wc26_tz',
  theme: 'wc26_theme'
};

const TIMEZONES = [
  { id: 'local', labelKey: 'tzLocal', off: null },
  { id: 'ict', label: 'Ho Chi Minh / Bangkok', off: 7 },
  { id: 'et', label: 'New York / Toronto (ET)', off: -4 },
  { id: 'cdt', label: 'Mexico City / Dallas (CDT)', off: -5 },
  { id: 'pdt', label: 'Los Angeles / Vancouver (PDT)', off: -7 },
  { id: 'gmt', label: 'London (BST / GMT)', off: 1 },
  { id: 'cet', label: 'Madrid / Paris (CEST)', off: 2 },
  { id: 'jst', label: 'Tokyo / Seoul (JST)', off: 9 }
];

const ROUND_ORDER = [
  'group-stage',
  'round-of-32',
  'round-of-16',
  'quarterfinals',
  'semifinals',
  '3rd-place-match',
  'final'
];

const LANGS = {
  vi: {
    code: 'VI',
    label: 'Tiếng Việt',
    skip: 'Chuyển đến nội dung chính',
    hosts: 'Mỹ / Canada / Mexico',
    nav: {
      matches: 'Trận đấu',
      live: 'Trực tiếp',
      standings: 'Bảng điểm',
      bracket: 'Nhánh đấu'
    },
    theme: {
      dark: 'Tối',
      light: 'Sáng',
      darkTitle: 'Tối (Broadcast)',
      lightTitle: 'Sáng (Ban ngày)'
    },
    spotlight: {
      liveNow: 'Đang diễn ra',
      nextMatch: 'Trận sắp tới',
      championMatch: 'Chung kết giải đấu',
      matchesStat: 'Trận đấu',
      teamsStat: 'Đội tuyển',
      groupsStat: 'Bảng đấu',
      openMatch: 'Xem chi tiết'
    },
    rounds: {
      all: 'Tất cả vòng',
      'group-stage': 'Vòng bảng',
      'round-of-32': 'Vòng 32',
      'round-of-16': 'Vòng 16',
      quarterfinals: 'Tứ kết',
      semifinals: 'Bán kết',
      '3rd-place-match': 'Tranh hạng 3',
      final: 'Chung kết',
      knockoutFinal: 'Chung kết & Hạng 3'
    },
    filters: {
      searchPlaceholder: 'Tìm đội tuyển, sân vận động hoặc thành phố...',
      clearSearch: 'Xóa tìm kiếm',
      statusAll: 'Mọi trạng thái',
      statusUpcoming: 'Sắp diễn ra',
      statusResults: 'Đã kết thúc',
      sortNewest: 'Mới nhất trước',
      sortOldest: 'Theo lịch thi đấu',
      allGroups: 'Tất cả 12 bảng',
      groupPrefix: 'Bảng',
      bracketFromR16: 'Từ Vòng 16',
      bracketFull: 'Từ Vòng 32',
      matchesCount: 'trận'
    },
    card: {
      upcoming: 'Chưa đá',
      ft: 'Hết giờ',
      aet: 'Hiệp phụ',
      pen: 'Luân lưu',
      penShort: 'pen',
      stadiumFallback: 'Sân vận động',
      detailsCta: 'Chi tiết'
    },
    standings: {
      team: 'Đội',
      p: 'Tr',
      w: 'T',
      d: 'H',
      l: 'B',
      gfga: 'BT:BB',
      gd: 'HS',
      pts: 'Đ',
      legendDirect: 'Vào thẳng Vòng 32 (Top 2)',
      legendThird: 'Nhóm hạng 3 đi tiếp (Top 8)',
      legendOut: 'Bị loại'
    },
    modal: {
      details: 'Chi tiết trận đấu',
      events: 'Diễn biến',
      stats: 'Thống kê',
      lineups: 'Đội hình',
      keyEventsOnly: 'Sự kiện chính',
      allEvents: 'Gồm thay người',
      goal: 'Bàn thắng',
      ownGoal: 'Phản lưới',
      penalty: 'Phạt đền',
      yellowCard: 'Thẻ vàng',
      redCard: 'Thẻ đỏ',
      sub: 'Thay người',
      assist: 'Kiến tạo',
      subOut: 'Rời sân',
      starters: 'Đội hình xuất phát',
      bench: 'Dự bị',
      formation: 'Sơ đồ',
      loading: 'Đang tải diễn biến và đội hình...',
      retry: 'Thử lại',
      fail: 'Không thể tải dữ liệu chi tiết trận đấu.',
      noEvents: 'Chưa có sự kiện ghi nhận cho trận đấu này.',
      noStats: 'Dữ liệu thống kê chi tiết chưa khả dụng.',
      noLineups: 'Danh sách thi đấu chưa được công bố.'
    },
    stats: {
      possession: 'Kiểm soát bóng (%)',
      shots: 'Tổng cú sút (Trúng đích)',
      passes: 'Đường chuyền (Chính xác)',
      passAcc: 'Tỉ lệ chuyền chính xác',
      corners: 'Phạt góc',
      fouls: 'Phạm lỗi',
      offsides: 'Việt vị',
      saves: 'Cứu thua',
      yellows: 'Thẻ vàng',
      reds: 'Thẻ đỏ'
    },
    settings: {
      title: 'Cài đặt hiển thị',
      lang: 'Ngôn ngữ',
      theme: 'Giao diện',
      tz: 'Múi giờ hiển thị',
      tzLocal: 'Theo thiết bị hiện tại',
      refreshDone: 'Đã cập nhật dữ liệu mới nhất'
    },
    states: {
      noMatchesTitle: 'Không có trận đấu phù hợp',
      noMatchesDesc: 'Thử xóa từ khóa tìm kiếm hoặc đổi bộ lọc vòng đấu.',
      noLiveTitle: 'Hiện không có trận nào đang đá',
      noLiveDesc: 'Các trận đang diễn ra sẽ tự động hiện tại đây và làm mới mỗi phút.',
      resetFilters: 'Xem tất cả trận',
      errorTitle: 'Không thể tải dữ liệu giải đấu',
      errorDesc: 'Kiểm tra kết nối mạng rồi nhấn Thử lại.',
      standingsLoading: 'Đang tải bảng xếp hạng...'
    },
    footer: {
      source: 'Nguồn dữ liệu: ESPN FIFA World Cup',
      syncing: 'Đang đồng bộ dữ liệu...',
      updated: 'Cập nhật lúc',
      syncError: 'Lỗi kết nối API'
    }
  },
  en: {
    code: 'EN',
    label: 'English',
    skip: 'Skip to main content',
    hosts: 'USA / Canada / Mexico',
    nav: {
      matches: 'Matches',
      live: 'Live',
      standings: 'Standings',
      bracket: 'Bracket'
    },
    theme: {
      dark: 'Dark',
      light: 'Light',
      darkTitle: 'Dark (Broadcast)',
      lightTitle: 'Light (Daylight)'
    },
    spotlight: {
      liveNow: 'Live Now',
      nextMatch: 'Next Kickoff',
      championMatch: 'Tournament Final',
      matchesStat: 'Matches',
      teamsStat: 'Teams',
      groupsStat: 'Groups',
      openMatch: 'Match Center'
    },
    rounds: {
      all: 'All Rounds',
      'group-stage': 'Group Stage',
      'round-of-32': 'Round of 32',
      'round-of-16': 'Round of 16',
      quarterfinals: 'Quarter-finals',
      semifinals: 'Semi-finals',
      '3rd-place-match': '3rd Place',
      final: 'Final',
      knockoutFinal: 'Final & 3rd Place'
    },
    filters: {
      searchPlaceholder: 'Search team, stadium or host city...',
      clearSearch: 'Clear search',
      statusAll: 'All Statuses',
      statusUpcoming: 'Upcoming',
      statusResults: 'Finished',
      sortNewest: 'Latest First',
      sortOldest: 'Schedule Order',
      allGroups: 'All 12 Groups',
      groupPrefix: 'Group',
      bracketFromR16: 'From Round of 16',
      bracketFull: 'Full Bracket (R32)',
      matchesCount: 'matches'
    },
    card: {
      upcoming: 'Scheduled',
      ft: 'Full Time',
      aet: 'After Extra Time',
      pen: 'Penalties',
      penShort: 'pen',
      stadiumFallback: 'Venue',
      detailsCta: 'Details'
    },
    standings: {
      team: 'Team',
      p: 'P',
      w: 'W',
      d: 'D',
      l: 'L',
      gfga: 'GF:GA',
      gd: 'GD',
      pts: 'Pts',
      legendDirect: 'Round of 32 (Top 2)',
      legendThird: 'Best 8 Third-placed',
      legendOut: 'Eliminated'
    },
    modal: {
      details: 'Match Details',
      events: 'Events',
      stats: 'Stats',
      lineups: 'Lineups',
      keyEventsOnly: 'Key Events',
      allEvents: 'Include Subs',
      goal: 'Goal',
      ownGoal: 'Own Goal',
      penalty: 'Penalty',
      yellowCard: 'Yellow Card',
      redCard: 'Red Card',
      sub: 'Substitution',
      assist: 'Assist',
      subOut: 'Off',
      starters: 'Starting XI',
      bench: 'Substitutes',
      formation: 'Formation',
      loading: 'Loading match timeline and lineups...',
      retry: 'Retry',
      fail: 'Could not load match details.',
      noEvents: 'No events recorded for this match yet.',
      noStats: 'Match statistics are not available.',
      noLineups: 'Lineups have not been announced.'
    },
    stats: {
      possession: 'Possession (%)',
      shots: 'Shots (On Target)',
      passes: 'Passes (Accurate)',
      passAcc: 'Pass Accuracy',
      corners: 'Corners',
      fouls: 'Fouls',
      offsides: 'Offsides',
      saves: 'Saves',
      yellows: 'Yellow Cards',
      reds: 'Red Cards'
    },
    settings: {
      title: 'Display Settings',
      lang: 'Language',
      theme: 'Appearance',
      tz: 'Kickoff Timezone',
      tzLocal: 'Device Local Time',
      refreshDone: 'Tournament data refreshed'
    },
    states: {
      noMatchesTitle: 'No matching fixtures',
      noMatchesDesc: 'Clear your search query or select a different tournament round.',
      noLiveTitle: 'No live matches right now',
      noLiveDesc: 'Matches currently in play appear here and refresh automatically every minute.',
      resetFilters: 'Show All Matches',
      errorTitle: 'Unable to load tournament data',
      errorDesc: 'Check your connection and try again.',
      standingsLoading: 'Loading standings...'
    },
    footer: {
      source: 'Data source: ESPN FIFA World Cup',
      syncing: 'Syncing tournament feed...',
      updated: 'Updated',
      syncError: 'API sync failed'
    }
  },
  es: {
    code: 'ES',
    label: 'Español',
    skip: 'Ir al contenido principal',
    hosts: 'EE. UU. / Canadá / México',
    nav: {
      matches: 'Partidos',
      live: 'En vivo',
      standings: 'Tablas',
      bracket: 'Cuadro'
    },
    theme: {
      dark: 'Oscuro',
      light: 'Claro',
      darkTitle: 'Oscuro (TV)',
      lightTitle: 'Claro (Día)'
    },
    spotlight: {
      liveNow: 'En juego',
      nextMatch: 'Próximo partido',
      championMatch: 'Final del torneo',
      matchesStat: 'Partidos',
      teamsStat: 'Selecciones',
      groupsStat: 'Grupos',
      openMatch: 'Ver ficha'
    },
    rounds: {
      all: 'Todas las fases',
      'group-stage': 'Fase de Grupos',
      'round-of-32': 'Dieciseisavos',
      'round-of-16': 'Octavos',
      quarterfinals: 'Cuartos',
      semifinals: 'Semifinales',
      '3rd-place-match': 'Tercer puesto',
      final: 'Final',
      knockoutFinal: 'Final y 3.er puesto'
    },
    filters: {
      searchPlaceholder: 'Buscar selección, estadio o ciudad...',
      clearSearch: 'Limpiar búsqueda',
      statusAll: 'Todos',
      statusUpcoming: 'Próximos',
      statusResults: 'Finalizados',
      sortNewest: 'Más recientes',
      sortOldest: 'Orden del calendario',
      allGroups: 'Los 12 grupos',
      groupPrefix: 'Grupo',
      bracketFromR16: 'Desde Octavos',
      bracketFull: 'Cuadro completo (32)',
      matchesCount: 'partidos'
    },
    card: {
      upcoming: 'Programado',
      ft: 'Final',
      aet: 'Prórroga',
      pen: 'Penaltis',
      penShort: 'pen',
      stadiumFallback: 'Estadio',
      detailsCta: 'Detalles'
    },
    standings: {
      team: 'Equipo',
      p: 'PJ',
      w: 'G',
      d: 'E',
      l: 'P',
      gfga: 'GF:GC',
      gd: 'DG',
      pts: 'Pts',
      legendDirect: 'Dieciseisavos (Top 2)',
      legendThird: '8 mejores terceros',
      legendOut: 'Eliminado'
    },
    modal: {
      details: 'Detalles del partido',
      events: 'Eventos',
      stats: 'Estadísticas',
      lineups: 'Alineaciones',
      keyEventsOnly: 'Eventos clave',
      allEvents: 'Incluir cambios',
      goal: 'Gol',
      ownGoal: 'Autogol',
      penalty: 'Penalti',
      yellowCard: 'Tarjeta amarilla',
      redCard: 'Tarjeta roja',
      sub: 'Cambio',
      assist: 'Asistencia',
      subOut: 'Sale',
      starters: 'Titulares',
      bench: 'Suplentes',
      formation: 'Formación',
      loading: 'Cargando eventos y alineaciones...',
      retry: 'Reintentar',
      fail: 'No se pudieron cargar los detalles.',
      noEvents: 'Aún no hay eventos registrados.',
      noStats: 'Las estadísticas no están disponibles.',
      noLineups: 'Las alineaciones aún no están confirmadas.'
    },
    stats: {
      possession: 'Posesión (%)',
      shots: 'Remates (Al arco)',
      passes: 'Pases (Precisos)',
      passAcc: 'Precisión de pase',
      corners: 'Córners',
      fouls: 'Faltas',
      offsides: 'Fueras de juego',
      saves: 'Atajadas',
      yellows: 'Tarjetas amarillas',
      reds: 'Tarjetas rojas'
    },
    settings: {
      title: 'Configuración',
      lang: 'Idioma',
      theme: 'Apariencia',
      tz: 'Zona horaria',
      tzLocal: 'Hora local del dispositivo',
      refreshDone: 'Datos actualizados'
    },
    states: {
      noMatchesTitle: 'Sin partidos coincidentes',
      noMatchesDesc: 'Prueba borrando la búsqueda o cambiando la fase.',
      noLiveTitle: 'No hay partidos en vivo ahora',
      noLiveDesc: 'Los encuentros en juego aparecerán aquí y se actualizarán cada minuto.',
      resetFilters: 'Ver todos los partidos',
      errorTitle: 'No se pudieron cargar los datos',
      errorDesc: 'Comprueba tu conexión e inténtalo de nuevo.',
      standingsLoading: 'Cargando clasificación...'
    },
    footer: {
      source: 'Fuente: ESPN FIFA World Cup',
      syncing: 'Sincronizando datos...',
      updated: 'Actualizado',
      syncError: 'Error de conexión'
    }
  }
};

const state = {
  lang: loadPref(STORAGE_KEYS.lang, 'vi', v => Boolean(LANGS[v])),
  tzId: loadPref(STORAGE_KEYS.tz, 'ict', v => TIMEZONES.some(t => t.id === v)),
  theme: loadPref(STORAGE_KEYS.theme, 'dark', v => v === 'dark' || v === 'light'),
  view: 'matches',
  roundFilter: 'all',
  statusFilter: 'all',
  sortOrder: 'newest',
  searchQuery: '',
  groupFilter: 'all',
  bracketScope: 'r16',
  bracketMobileRound: 'final',
  matches: [],
  standings: [],
  teamGroupMap: {},
  loading: true,
  hasError: false,
  lastUpdated: null,
  activeMatchId: null,
  modalTab: 'events',
  eventsFilter: 'key',
  lineupTeamSide: 'home',
  summaryCache: new Map(),
  lastFocusedEl: null
};

function loadPref(key, fallback, validator) {
  try {
    const val = localStorage.getItem(key);
    if (val && validator(val)) return val;
  } catch (_) {}
  return fallback;
}

function savePref(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch (_) {}
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTexts() {
  return LANGS[state.lang] || LANGS.vi;
}

function getEffectiveTzOffsetHours() {
  const tz = TIMEZONES.find(item => item.id === state.tzId);
  if (!tz || tz.off === null) {
    return -(new Date().getTimezoneOffset()) / 60;
  }
  return tz.off;
}

function formatOffsetBadge(off) {
  const sign = off >= 0 ? '+' : '';
  const str = Number.isInteger(off) ? `${off}` : off.toFixed(1);
  return `${sign}${str}`;
}

function toZonedParts(timestamp) {
  const offHours = getEffectiveTzOffsetHours();
  const shifted = new Date(timestamp + offHours * 3600000);
  const year = shifted.getUTCFullYear();
  const month = shifted.getUTCMonth() + 1;
  const day = shifted.getUTCDate();
  const hours = String(shifted.getUTCHours()).padStart(2, '0');
  const mins = String(shifted.getUTCMinutes()).padStart(2, '0');
  return {
    dateKey: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    dateDisplay: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`,
    timeDisplay: `${hours}:${mins}`,
    shortDate: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`
  };
}

function iconSvg(name) {
  switch (name) {
    case 'sun':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
    case 'moon':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    case 'search':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>';
    case 'close':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
    case 'pin':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>';
    case 'ball':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="12 7.5 15.8 10.3 14.3 14.7 9.7 14.7 8.2 10.3"/><path d="M12 3v4.5M20.6 9.2l-4.8 1.1M17.3 19.3l-3-4.6M6.7 19.3l3-4.6M3.4 9.2l4.8 1.1"/></svg>';
    case 'sub':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16V4m0 0-3 3m3-3 3 3"/><path d="M17 8v12m0 0 3-3m-3 3-3-3"/></svg>';
    case 'empty':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14M3 12h18"/></svg>';
    default:
      return '';
  }
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'light' ? '#F3F5F8' : '#090C10');
  }
  const t = getTexts();
  const iconEl = document.getElementById('theme-icon');
  const labelEl = document.getElementById('theme-btn-label');
  if (iconEl) {
    iconEl.innerHTML = iconSvg(theme === 'dark' ? 'sun' : 'moon');
  }
  if (labelEl) {
    labelEl.textContent = theme === 'dark' ? t.theme.light : t.theme.dark;
  }
}

function getRoundLabel(slug, groupName) {
  const t = getTexts();
  if (slug === 'group-stage' && groupName) {
    const letter = groupName.replace(/^Group\s+/i, '').trim();
    return `${t.filters.groupPrefix} ${letter}`;
  }
  return t.rounds[slug] || slug;
}

function parseMatchEvent(ev) {
  const comp = ev.competitions?.[0];
  const competitors = comp?.competitors || [];
  const home = competitors.find(c => c.homeAway === 'home') || competitors[0];
  const away = competitors.find(c => c.homeAway === 'away') || competitors[1];

  const statusObj = ev.status?.type || {};
  const stateStr = statusObj.state || 'pre';
  let status = 'upcoming';
  if (stateStr === 'in') status = 'live';
  else if (stateStr === 'post') status = 'results';

  const statusName = statusObj.name || '';
  const shortDetail = statusObj.shortDetail || '';
  const isAet = shortDetail === 'AET' || statusName.includes('AET');
  const isPens = statusName.includes('PEN') || shortDetail.toUpperCase().includes('PEN') || Boolean(home?.shootoutScore || away?.shootoutScore);

  const venueName = comp?.venue?.fullName || '';
  const venueCity = comp?.venue?.address?.city || '';
  const venueFull = venueCity && venueName ? `${venueName}, ${venueCity}` : (venueName || venueCity);

  return {
    id: String(ev.id),
    timestamp: ev.date ? new Date(ev.date).getTime() : 0,
    roundSlug: ev.season?.slug || 'group-stage',
    status,
    isAet,
    isPens,
    shortDetail,
    clock: ev.status?.displayClock || shortDetail || '',
    homeId: String(home?.team?.id || ''),
    homeName: home?.team?.shortDisplayName || home?.team?.displayName || 'TBD',
    homeAbbr: home?.team?.abbreviation || '',
    homeLogo: home?.team?.logo || FALLBACK_LOGO,
    homeScore: home?.score ?? '',
    homeShootout: home?.shootoutScore ?? null,
    homeWinner: Boolean(home?.winner),
    awayId: String(away?.team?.id || ''),
    awayName: away?.team?.shortDisplayName || away?.team?.displayName || 'TBD',
    awayAbbr: away?.team?.abbreviation || '',
    awayLogo: away?.team?.logo || FALLBACK_LOGO,
    awayScore: away?.score ?? '',
    awayShootout: away?.shootoutScore ?? null,
    awayWinner: Boolean(away?.winner),
    venue: venueFull,
    groupName: ''
  };
}

function parseStandings(data) {
  if (!data || !Array.isArray(data.children)) return [];
  const teamGroupMap = {};

  const groups = data.children.map(group => {
    const entries = group.standings?.entries || [];
    const teams = entries.map(entry => {
      const getStatNum = abbr => {
        const found = entry.stats?.find(s => s.abbreviation === abbr);
        return found ? Number(found.value) || 0 : 0;
      };
      const teamId = String(entry.team?.id || '');
      if (teamId) {
        teamGroupMap[teamId] = group.name;
      }
      const noteDesc = entry.note?.description || '';
      let qualType = 'out';
      if (noteDesc.toLowerCase().includes('advance to round')) qualType = 'direct';
      else if (noteDesc.toLowerCase().includes('best 8')) qualType = 'third';

      return {
        id: teamId,
        name: entry.team?.shortDisplayName || entry.team?.displayName || 'Team',
        abbr: entry.team?.abbreviation || '',
        logo: entry.team?.logos?.[0]?.href || FALLBACK_LOGO,
        gp: getStatNum('GP'),
        w: getStatNum('W'),
        d: getStatNum('D'),
        l: getStatNum('L'),
        gf: getStatNum('F'),
        ga: getStatNum('A'),
        gd: getStatNum('GD'),
        pts: getStatNum('P'),
        qualType
      };
    });

    teams.sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf);
    return {
      name: group.name,
      letter: group.name.replace(/^Group\s+/i, '').trim(),
      teams
    };
  });

  state.teamGroupMap = teamGroupMap;
  return groups;
}

function enrichMatchGroups() {
  for (const m of state.matches) {
    if (m.roundSlug === 'group-stage') {
      m.groupName = state.teamGroupMap[m.homeId] || state.teamGroupMap[m.awayId] || '';
    }
  }
}

async function fetchAllData(isManual = false) {
  const t = getTexts();
  const syncEl = document.getElementById('footer-sync');
  if (syncEl) syncEl.textContent = t.footer.syncing;

  try {
    const [sbRes, stRes] = await Promise.all([
      fetch(API_SCOREBOARD),
      fetch(API_STANDINGS)
    ]);

    if (!sbRes.ok) throw new Error(`Scoreboard HTTP ${sbRes.status}`);
    const sbData = await sbRes.json();
    const stData = stRes.ok ? await stRes.json() : null;

    state.matches = Array.isArray(sbData.events)
      ? sbData.events.map(parseMatchEvent).sort((a, b) => a.timestamp - b.timestamp)
      : [];

    if (stData) {
      state.standings = parseStandings(stData);
    }
    enrichMatchGroups();

    const hasLiveOrUpcoming = state.matches.some(m => m.status === 'live' || m.status === 'upcoming');
    if (state.loading && !hasLiveOrUpcoming) {
      state.sortOrder = 'newest';
    } else if (state.loading) {
      state.sortOrder = 'oldest';
    }

    state.loading = false;
    state.hasError = false;
    state.lastUpdated = new Date();

    updateHeaderAndChrome();
    renderAll();

    if (isManual) {
      showToast(t.settings.refreshDone);
    }
  } catch (err) {
    console.error('Tournament fetch error:', err);
    state.loading = false;
    state.hasError = state.matches.length === 0;
    if (syncEl) syncEl.textContent = t.footer.syncError;
    renderAll();
  }
}

function updateHeaderAndChrome() {
  const t = getTexts();
  document.documentElement.lang = state.lang;

  const skipEl = document.getElementById('skip-link');
  if (skipEl) skipEl.textContent = t.skip;

  const hostsEl = document.querySelector('.brand-hosts');
  if (hostsEl) hostsEl.textContent = t.hosts;

  document.getElementById('tab-matches').textContent = t.nav.matches;
  document.getElementById('tab-live-label').textContent = t.nav.live;
  document.getElementById('tab-standings').textContent = t.nav.standings;
  document.getElementById('tab-bracket').textContent = t.nav.bracket;

  const liveCount = state.matches.filter(m => m.status === 'live').length;
  const countEl = document.getElementById('nav-live-count');
  const dotEl = document.getElementById('nav-live-dot');
  if (countEl) {
    countEl.textContent = String(liveCount);
    countEl.hidden = liveCount === 0;
  }
  if (dotEl) dotEl.classList.toggle('is-live', liveCount > 0);

  document.querySelectorAll('.nav-tab').forEach(btn => {
    const active = btn.dataset.view === state.view;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  const offStr = formatOffsetBadge(getEffectiveTzOffsetHours());
  const summaryEl = document.getElementById('settings-summary');
  if (summaryEl) summaryEl.textContent = `${t.code} / ${offStr}`;

  const footerSrc = document.getElementById('footer-source');
  if (footerSrc) footerSrc.textContent = t.footer.source;

  const syncEl = document.getElementById('footer-sync');
  if (syncEl && state.lastUpdated) {
    const hh = String(state.lastUpdated.getHours()).padStart(2, '0');
    const mm = String(state.lastUpdated.getMinutes()).padStart(2, '0');
    syncEl.textContent = `${t.footer.updated} ${hh}:${mm}`;
  }

  applyTheme(state.theme);
}

function pickSpotlightMatch() {
  if (state.matches.length === 0) return null;
  const live = state.matches.find(m => m.status === 'live');
  if (live) return { match: live, mode: 'live' };

  const upcoming = state.matches.find(m => m.status === 'upcoming');
  if (upcoming) return { match: upcoming, mode: 'upcoming' };

  const finalMatch = state.matches.find(m => m.roundSlug === 'final') || state.matches[state.matches.length - 1];
  return { match: finalMatch, mode: 'final' };
}

function renderSpotlight() {
  const host = document.getElementById('spotlight-strip');
  if (!host) return;
  const t = getTexts();

  if (state.loading && state.matches.length === 0) {
    host.innerHTML = '<div class="skeleton-line is-mid"></div>';
    return;
  }

  const pick = pickSpotlightMatch();
  if (!pick) {
    host.innerHTML = '';
    return;
  }

  const { match: m, mode } = pick;
  const zoned = toZonedParts(m.timestamp);
  const pillText = mode === 'live'
    ? t.spotlight.liveNow
    : (mode === 'upcoming' ? t.spotlight.nextMatch : t.spotlight.championMatch);

  let scoreMain = `${m.homeScore} – ${m.awayScore}`;
  let detailLabel = m.isAet ? t.card.aet : t.card.ft;
  if (m.status === 'live') {
    detailLabel = m.clock || t.nav.live;
  } else if (m.status === 'upcoming') {
    scoreMain = zoned.timeDisplay;
    detailLabel = zoned.shortDate;
  } else if (m.isPens && m.homeShootout !== null && m.awayShootout !== null) {
    detailLabel = `${m.homeShootout}–${m.awayShootout} ${t.card.penShort}`;
  }

  const totalTeams = state.standings.reduce((acc, g) => acc + g.teams.length, 0) || 48;
  const totalGroups = state.standings.length || 12;

  host.innerHTML = `
    <button type="button" class="spotlight-match-btn" data-open-match="${escapeHtml(m.id)}">
      <div class="spotlight-meta">
        <span class="spotlight-pill ${mode === 'live' ? 'is-live' : ''}">${escapeHtml(pillText)}</span>
        <span>${escapeHtml(getRoundLabel(m.roundSlug, m.groupName))}</span>
        <span>${escapeHtml(zoned.dateDisplay)}</span>
        <span>${escapeHtml(m.venue || t.card.stadiumFallback)}</span>
      </div>
      <div class="spotlight-teams">
        <div class="spotlight-side is-home">
          <span class="spotlight-team-name ${m.homeWinner ? 'is-winner' : ''}">${escapeHtml(m.homeName)}</span>
          <img class="spotlight-crest" src="${escapeHtml(m.homeLogo)}" alt="${escapeHtml(m.homeName)}" loading="lazy">
        </div>
        <div class="spotlight-score-box">
          <span class="spotlight-score">${escapeHtml(scoreMain)}</span>
          <span class="spotlight-detail ${mode === 'live' ? 'is-live' : ''}">${escapeHtml(detailLabel)}</span>
        </div>
        <div class="spotlight-side is-away">
          <img class="spotlight-crest" src="${escapeHtml(m.awayLogo)}" alt="${escapeHtml(m.awayName)}" loading="lazy">
          <span class="spotlight-team-name ${m.awayWinner ? 'is-winner' : ''}">${escapeHtml(m.awayName)}</span>
        </div>
      </div>
    </button>
    <div class="spotlight-facts">
      <div class="fact-cell">
        <span class="fact-value">${state.matches.length}</span>
        <span class="fact-label">${escapeHtml(t.spotlight.matchesStat)}</span>
      </div>
      <div class="fact-cell">
        <span class="fact-value">${totalTeams}</span>
        <span class="fact-label">${escapeHtml(t.spotlight.teamsStat)}</span>
      </div>
      <div class="fact-cell">
        <span class="fact-value">${totalGroups}</span>
        <span class="fact-label">${escapeHtml(t.spotlight.groupsStat)}</span>
      </div>
    </div>
  `;
}

function renderToolbar() {
  const host = document.getElementById('toolbar-area');
  if (!host) return;
  const t = getTexts();

  if (state.view === 'matches' || state.view === 'live') {
    const roundPills = [
      { id: 'all', label: t.rounds.all },
      { id: 'group-stage', label: t.rounds['group-stage'] },
      { id: 'round-of-32', label: t.rounds['round-of-32'] },
      { id: 'round-of-16', label: t.rounds['round-of-16'] },
      { id: 'quarterfinals', label: t.rounds.quarterfinals },
      { id: 'semifinals', label: t.rounds.semifinals },
      { id: 'final-group', label: t.rounds.knockoutFinal }
    ];

    const showStatusSelect = state.view === 'matches';
    const hasSearch = state.searchQuery.trim().length > 0;

    host.innerHTML = `
      <div class="toolbar-top">
        <div class="search-wrap">
          <span class="search-icon" aria-hidden="true">${iconSvg('search')}</span>
          <input
            type="search"
            class="search-input"
            id="match-search-input"
            value="${escapeHtml(state.searchQuery)}"
            placeholder="${escapeHtml(t.filters.searchPlaceholder)}"
            aria-label="${escapeHtml(t.filters.searchPlaceholder)}"
          >
          ${hasSearch ? `<button type="button" class="search-clear" id="clear-search-btn" aria-label="${escapeHtml(t.filters.clearSearch)}">${iconSvg('close')}</button>` : ''}
        </div>
        <div class="toolbar-right">
          ${showStatusSelect ? `
            <select class="filter-select" id="status-filter-select" aria-label="${escapeHtml(t.filters.statusAll)}">
              <option value="all" ${state.statusFilter === 'all' ? 'selected' : ''}>${escapeHtml(t.filters.statusAll)}</option>
              <option value="upcoming" ${state.statusFilter === 'upcoming' ? 'selected' : ''}>${escapeHtml(t.filters.statusUpcoming)}</option>
              <option value="results" ${state.statusFilter === 'results' ? 'selected' : ''}>${escapeHtml(t.filters.statusResults)}</option>
            </select>
          ` : ''}
          <select class="filter-select" id="sort-order-select" aria-label="${escapeHtml(t.filters.sortNewest)}">
            <option value="newest" ${state.sortOrder === 'newest' ? 'selected' : ''}>${escapeHtml(t.filters.sortNewest)}</option>
            <option value="oldest" ${state.sortOrder === 'oldest' ? 'selected' : ''}>${escapeHtml(t.filters.sortOldest)}</option>
          </select>
        </div>
      </div>
      <div class="chip-row" role="group" aria-label="${escapeHtml(t.rounds.all)}">
        ${roundPills.map(p => `
          <button type="button" class="filter-chip ${state.roundFilter === p.id ? 'is-active' : ''}" data-round-chip="${p.id}">
            ${escapeHtml(p.label)}
          </button>
        `).join('')}
      </div>
    `;
    return;
  }

  if (state.view === 'standings') {
    const groupLetters = state.standings.map(g => g.letter);
    host.innerHTML = `
      <div class="chip-row" role="group" aria-label="${escapeHtml(t.filters.allGroups)}">
        <button type="button" class="filter-chip ${state.groupFilter === 'all' ? 'is-active' : ''}" data-group-chip="all">${escapeHtml(t.filters.allGroups)}</button>
        ${groupLetters.map(l => `
          <button type="button" class="filter-chip ${state.groupFilter === l ? 'is-active' : ''}" data-group-chip="${escapeHtml(l)}">
            ${escapeHtml(t.filters.groupPrefix)} ${escapeHtml(l)}
          </button>
        `).join('')}
      </div>
    `;
    return;
  }

  if (state.view === 'bracket') {
    host.innerHTML = '';
  }
}

function getFilteredMatches() {
  let list = state.matches;

  if (state.view === 'live') {
    list = list.filter(m => m.status === 'live');
  } else if (state.statusFilter !== 'all') {
    list = list.filter(m => m.status === state.statusFilter);
  }

  if (state.roundFilter === 'final-group') {
    list = list.filter(m => m.roundSlug === 'final' || m.roundSlug === '3rd-place-match');
  } else if (state.roundFilter !== 'all') {
    list = list.filter(m => m.roundSlug === state.roundFilter);
  }

  const q = state.searchQuery.trim().toLowerCase();
  if (q) {
    list = list.filter(m =>
      m.homeName.toLowerCase().includes(q) ||
      m.awayName.toLowerCase().includes(q) ||
      m.homeAbbr.toLowerCase().includes(q) ||
      m.awayAbbr.toLowerCase().includes(q) ||
      m.venue.toLowerCase().includes(q) ||
      m.groupName.toLowerCase().includes(q)
    );
  }

  const sorted = [...list];
  sorted.sort((a, b) => state.sortOrder === 'newest' ? b.timestamp - a.timestamp : a.timestamp - b.timestamp);
  return sorted;
}

function renderMatchCard(m) {
  const t = getTexts();
  const zoned = toZonedParts(m.timestamp);
  const roundText = getRoundLabel(m.roundSlug, m.groupName);

  let badgeClass = 'is-up';
  let badgeText = t.card.upcoming;
  let scoreMain = `${zoned.timeDisplay}`;
  let scoreClass = 'is-upcoming';
  let scoreSub = zoned.shortDate;
  let subClass = '';

  if (m.status === 'live') {
    badgeClass = 'is-live';
    badgeText = m.clock || t.nav.live;
    scoreMain = `${m.homeScore} – ${m.awayScore}`;
    scoreClass = '';
    scoreSub = t.nav.live;
  } else if (m.status === 'results') {
    scoreMain = `${m.homeScore} – ${m.awayScore}`;
    scoreClass = '';
    if (m.isPens && m.homeShootout !== null && m.awayShootout !== null) {
      badgeClass = 'is-aet';
      badgeText = t.card.pen;
      scoreSub = `${m.homeShootout}–${m.awayShootout} ${t.card.penShort}`;
      subClass = 'is-pen';
    } else if (m.isAet) {
      badgeClass = 'is-aet';
      badgeText = t.card.aet;
      scoreSub = 'AET';
      subClass = 'is-pen';
    } else {
      badgeClass = 'is-done';
      badgeText = t.card.ft;
      scoreSub = zoned.shortDate;
    }
  }

  return `
    <button type="button" class="match-card ${m.status === 'live' ? 'is-live' : ''}" data-open-match="${escapeHtml(m.id)}">
      <div class="match-card-head">
        <span class="round-label">${escapeHtml(roundText)}</span>
        <span class="status-badge ${badgeClass}">${escapeHtml(badgeText)}</span>
      </div>
      <div class="match-body">
        <div class="team-cell">
          <img class="team-crest" src="${escapeHtml(m.homeLogo)}" alt="${escapeHtml(m.homeName)}" loading="lazy">
          <span class="team-name ${m.homeWinner ? 'is-winner' : ''}">${escapeHtml(m.homeName)}</span>
        </div>
        <div class="score-cell">
          <span class="score-main ${scoreClass}">${escapeHtml(scoreMain)}</span>
          <span class="score-sub ${subClass}">${escapeHtml(scoreSub)}</span>
        </div>
        <div class="team-cell">
          <img class="team-crest" src="${escapeHtml(m.awayLogo)}" alt="${escapeHtml(m.awayName)}" loading="lazy">
          <span class="team-name ${m.awayWinner ? 'is-winner' : ''}">${escapeHtml(m.awayName)}</span>
        </div>
      </div>
      <div class="match-foot">
        <span class="venue-wrap">
          ${iconSvg('pin')}
          <span class="venue-text">${escapeHtml(m.venue || t.card.stadiumFallback)}</span>
        </span>
        <span class="match-cta">${escapeHtml(t.card.detailsCta)}</span>
      </div>
    </button>
  `;
}

function renderMatchesWorkspace(workspace) {
  const t = getTexts();
  const list = getFilteredMatches();

  if (list.length === 0) {
    const isLiveView = state.view === 'live';
    workspace.innerHTML = `
      <div class="state-panel">
        <div class="state-icon" aria-hidden="true">${iconSvg('empty')}</div>
        <h2 class="state-title">${escapeHtml(isLiveView ? t.states.noLiveTitle : t.states.noMatchesTitle)}</h2>
        <p class="state-desc">${escapeHtml(isLiveView ? t.states.noLiveDesc : t.states.noMatchesDesc)}</p>
        <button type="button" class="action-btn" id="reset-filters-btn">${escapeHtml(t.states.resetFilters)}</button>
      </div>
    `;
    return;
  }

  const grouped = [];
  const bucketMap = new Map();
  for (const m of list) {
    const zoned = toZonedParts(m.timestamp);
    let bucket = bucketMap.get(zoned.dateKey);
    if (!bucket) {
      bucket = { dateDisplay: zoned.dateDisplay, items: [] };
      bucketMap.set(zoned.dateKey, bucket);
      grouped.push(bucket);
    }
    bucket.items.push(m);
  }

  workspace.innerHTML = `
    <div class="matches-feed">
      ${grouped.map(group => `
        <section class="date-section">
          <div class="date-heading-row">
            <h2 class="date-heading">${escapeHtml(group.dateDisplay)}</h2>
            <span class="date-count">${group.items.length} ${escapeHtml(t.filters.matchesCount)}</span>
          </div>
          <div class="matches-grid">
            ${group.items.map(renderMatchCard).join('')}
          </div>
        </section>
      `).join('')}
    </div>
  `;
}

function renderStandingsWorkspace(workspace) {
  const t = getTexts();
  if (state.standings.length === 0) {
    workspace.innerHTML = `
      <div class="state-panel">
        <div class="state-icon" aria-hidden="true">${iconSvg('empty')}</div>
        <h2 class="state-title">${escapeHtml(t.states.standingsLoading)}</h2>
      </div>
    `;
    return;
  }

  const groups = state.groupFilter === 'all'
    ? state.standings
    : state.standings.filter(g => g.letter === state.groupFilter);

  workspace.innerHTML = `
    <div class="standings-legend">
      <span class="legend-item"><span class="legend-swatch is-direct"></span>${escapeHtml(t.standings.legendDirect)}</span>
      <span class="legend-item"><span class="legend-swatch is-third"></span>${escapeHtml(t.standings.legendThird)}</span>
      <span class="legend-item"><span class="legend-swatch is-out"></span>${escapeHtml(t.standings.legendOut)}</span>
    </div>
    <div class="standings-grid">
      ${groups.map(group => `
        <article class="group-card">
          <div class="group-card-head">
            <h2 class="group-title">${escapeHtml(t.filters.groupPrefix)} ${escapeHtml(group.letter)}</h2>
          </div>
          <table class="std-table">
            <thead>
              <tr>
                <th scope="col">${escapeHtml(t.standings.team)}</th>
                <th scope="col">${escapeHtml(t.standings.p)}</th>
                <th scope="col">${escapeHtml(t.standings.w)}</th>
                <th scope="col">${escapeHtml(t.standings.d)}</th>
                <th scope="col">${escapeHtml(t.standings.l)}</th>
                <th scope="col" class="col-gfga">${escapeHtml(t.standings.gfga)}</th>
                <th scope="col">${escapeHtml(t.standings.gd)}</th>
                <th scope="col">${escapeHtml(t.standings.pts)}</th>
              </tr>
            </thead>
            <tbody>
              ${group.teams.map((team, idx) => {
                const rankClass = team.qualType === 'direct' ? 'is-direct' : (team.qualType === 'third' ? 'is-third' : '');
                const gdStr = team.gd > 0 ? `+${team.gd}` : String(team.gd);
                return `
                  <tr>
                    <td>
                      <div class="team-row-cell">
                        <span class="rank-pill ${rankClass}">${idx + 1}</span>
                        <img class="std-crest" src="${escapeHtml(team.logo)}" alt="${escapeHtml(team.name)}" loading="lazy">
                        <span class="std-team-name">${escapeHtml(team.name)}</span>
                      </div>
                    </td>
                    <td>${team.gp}</td>
                    <td>${team.w}</td>
                    <td>${team.d}</td>
                    <td>${team.l}</td>
                    <td class="col-gfga">${team.gf}:${team.ga}</td>
                    <td>${escapeHtml(gdStr)}</td>
                    <td class="std-pts">${team.pts}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </article>
      `).join('')}
    </div>
  `;
}

function buildAlignedBracketRounds() {
  const bySlug = {
    'round-of-32': state.matches.filter(m => m.roundSlug === 'round-of-32'),
    'round-of-16': state.matches.filter(m => m.roundSlug === 'round-of-16'),
    quarterfinals: state.matches.filter(m => m.roundSlug === 'quarterfinals'),
    semifinals: state.matches.filter(m => m.roundSlug === 'semifinals'),
    '3rd-place-match': state.matches.filter(m => m.roundSlug === '3rd-place-match'),
    final: state.matches.filter(m => m.roundSlug === 'final')
  };

  function alignChildrenToParents(parents, children) {
    if (!parents.length || !children.length) return children;
    const used = new Set();
    const ordered = [];

    for (const p of parents) {
      const topChild = children.find(c => !used.has(c.id) && (c.homeId === p.homeId || c.awayId === p.homeId));
      if (topChild) {
        used.add(topChild.id);
        ordered.push(topChild);
      }
      const bottomChild = children.find(c => !used.has(c.id) && (c.homeId === p.awayId || c.awayId === p.awayId));
      if (bottomChild) {
        used.add(bottomChild.id);
        ordered.push(bottomChild);
      }
    }

    for (const c of children) {
      if (!used.has(c.id)) ordered.push(c);
    }
    return ordered;
  }

  const finalList = bySlug.final;
  const sfOrdered = alignChildrenToParents(finalList, bySlug.semifinals);
  const qfOrdered = alignChildrenToParents(sfOrdered, bySlug.quarterfinals);
  const r16Ordered = alignChildrenToParents(qfOrdered, bySlug['round-of-16']);
  const r32Ordered = alignChildrenToParents(r16Ordered, bySlug['round-of-32']);

  return {
    'round-of-32': r32Ordered,
    'round-of-16': r16Ordered,
    quarterfinals: qfOrdered,
    semifinals: sfOrdered,
    '3rd-place-match': bySlug['3rd-place-match'],
    final: finalList
  };
}

function renderBracketCard(m, isFinal = false) {
  const t = getTexts();
  const zoned = toZonedParts(m.timestamp);

  let noteStr = zoned.shortDate;
  if (m.status === 'live') noteStr = m.clock || t.nav.live;
  else if (m.isPens && m.homeShootout !== null && m.awayShootout !== null) {
    noteStr = `${m.homeShootout}–${m.awayShootout} ${t.card.penShort}`;
  } else if (m.isAet) {
    noteStr = 'AET';
  }

  const homeScore = m.status === 'upcoming' ? '–' : m.homeScore;
  const awayScore = m.status === 'upcoming' ? '–' : m.awayScore;

  return `
    <button type="button" class="bracket-match-btn ${isFinal ? 'is-final' : ''}" data-open-match="${escapeHtml(m.id)}">
      <div class="bm-meta">
        <span>${escapeHtml(zoned.shortDate)}</span>
        <span class="bm-note">${escapeHtml(noteStr)}</span>
      </div>
      <div class="bm-team-row">
        <span class="bm-team-left">
          <img class="bm-crest" src="${escapeHtml(m.homeLogo)}" alt="${escapeHtml(m.homeName)}" loading="lazy">
          <span class="bm-name ${m.homeWinner ? 'is-winner' : ''}">${escapeHtml(m.homeName)}</span>
        </span>
        <span class="bm-score ${m.homeWinner ? 'is-winner' : ''}">${escapeHtml(homeScore)}</span>
      </div>
      <div class="bm-team-row">
        <span class="bm-team-left">
          <img class="bm-crest" src="${escapeHtml(m.awayLogo)}" alt="${escapeHtml(m.awayName)}" loading="lazy">
          <span class="bm-name ${m.awayWinner ? 'is-winner' : ''}">${escapeHtml(m.awayName)}</span>
        </span>
        <span class="bm-score ${m.awayWinner ? 'is-winner' : ''}">${escapeHtml(awayScore)}</span>
      </div>
    </button>
  `;
}

function renderBracketWorkspace(workspace) {
  const t = getTexts();
  const rounds = buildAlignedBracketRounds();

  const desktopCols = state.bracketScope === 'r32'
    ? ['round-of-32', 'round-of-16', 'quarterfinals', 'semifinals', 'final']
    : ['round-of-16', 'quarterfinals', 'semifinals', 'final'];

  const mobileTabs = [
    { id: 'final', label: t.rounds.final },
    { id: 'semifinals', label: t.rounds.semifinals },
    { id: 'quarterfinals', label: t.rounds.quarterfinals },
    { id: 'round-of-16', label: t.rounds['round-of-16'] },
    { id: 'round-of-32', label: t.rounds['round-of-32'] },
    { id: '3rd-place-match', label: t.rounds['3rd-place-match'] }
  ];

  const mobileList = rounds[state.bracketMobileRound] || [];

  workspace.innerHTML = `
    <div class="bracket-desktop-wrap">
      <div class="bracket-controls">
        <div class="bracket-round-pills" role="group" aria-label="${escapeHtml(t.nav.bracket)}">
          <button type="button" class="filter-chip ${state.bracketScope === 'r16' ? 'is-active' : ''}" data-bracket-scope="r16">${escapeHtml(t.filters.bracketFromR16)}</button>
          <button type="button" class="filter-chip ${state.bracketScope === 'r32' ? 'is-active' : ''}" data-bracket-scope="r32">${escapeHtml(t.filters.bracketFull)}</button>
        </div>
      </div>
      <div class="bracket-tree ${state.bracketScope === 'r32' ? 'is-full' : ''}">
        ${desktopCols.map(slug => `
          <div class="bracket-col">
            <h2 class="bracket-col-head">${escapeHtml(t.rounds[slug])}</h2>
            <div class="bracket-col-matches">
              ${(rounds[slug] || []).map(m => renderBracketCard(m, slug === 'final')).join('')}
              ${slug === 'final' && rounds['3rd-place-match'].length > 0 ? `
                <div class="bracket-third-card">
                  <span class="bracket-third-label">${escapeHtml(t.rounds['3rd-place-match'])}</span>
                  ${rounds['3rd-place-match'].map(m => renderBracketCard(m, false)).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="bracket-mobile-wrap">
      <div class="bracket-controls">
        <div class="bracket-round-pills" role="group" aria-label="${escapeHtml(t.nav.bracket)}">
          ${mobileTabs.map(tab => `
            <button type="button" class="filter-chip ${state.bracketMobileRound === tab.id ? 'is-active' : ''}" data-bracket-mobile="${tab.id}">${escapeHtml(tab.label)}</button>
          `).join('')}
        </div>
      </div>
      <div class="matches-grid">
        ${mobileList.map(renderMatchCard).join('')}
      </div>
    </div>
  `;
}

function renderAll() {
  renderSpotlight();
  renderToolbar();

  const workspace = document.getElementById('workspace');
  if (!workspace) return;
  const t = getTexts();

  if (state.loading && state.matches.length === 0) {
    workspace.innerHTML = `
      <div class="skeleton-grid">
        ${Array.from({ length: 6 }).map(() => `
          <div class="skeleton-card">
            <div class="skeleton-line is-short"></div>
            <div class="skeleton-line is-mid"></div>
            <div class="skeleton-line"></div>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }

  if (state.hasError && state.matches.length === 0) {
    workspace.innerHTML = `
      <div class="state-panel">
        <div class="state-icon" aria-hidden="true">${iconSvg('empty')}</div>
        <h2 class="state-title">${escapeHtml(t.states.errorTitle)}</h2>
        <p class="state-desc">${escapeHtml(t.states.errorDesc)}</p>
        <button type="button" class="action-btn" id="retry-fetch-btn">${escapeHtml(t.modal.retry)}</button>
      </div>
    `;
    return;
  }

  if (state.view === 'standings') renderStandingsWorkspace(workspace);
  else if (state.view === 'bracket') renderBracketWorkspace(workspace);
  else renderMatchesWorkspace(workspace);
}

/* =========================================================
   MATCH DETAIL MODAL (EVENTS, STATS, TACTICAL PITCH LINEUPS)
   ========================================================= */

function parseEventsHtml(summary, match) {
  const t = getTexts();
  const raw = Array.isArray(summary?.keyEvents) ? summary.keyEvents : [];

  const relevant = raw.filter(evt => {
    const typeLower = (evt.type?.text || '').toLowerCase();
    const isGoal = typeLower.includes('goal');
    const isCard = typeLower.includes('yellow') || typeLower.includes('red');
    const isSub = typeLower.includes('substitution');
    if (state.eventsFilter === 'key') return isGoal || isCard;
    return isGoal || isCard || isSub;
  });

  if (relevant.length === 0) {
    return `<div class="state-panel"><p class="state-desc">${escapeHtml(t.modal.noEvents)}</p></div>`;
  }

  const rowsHtml = relevant.map(evt => {
    const typeLower = (evt.type?.text || '').toLowerCase();
    const isHome = String(evt.team?.id || '') === match.homeId;
    const teamName = isHome ? match.homeName : match.awayName;
    const clock = evt.clock?.displayValue || '–';

    const participants = Array.isArray(evt.participants) ? evt.participants : [];
    let primaryPlayer = participants[0]?.athlete?.displayName || participants[0]?.athlete?.shortName || '';
    if (!primaryPlayer && evt.shortText) {
      primaryPlayer = evt.shortText.replace(/\s+(Goal|Yellow Card|Red Card|Substitution).*$/i, '').trim();
    }
    if (!primaryPlayer) primaryPlayer = teamName;

    let secondaryPlayer = '';
    if (participants[1]?.athlete) {
      secondaryPlayer = participants[1].athlete.displayName || participants[1].athlete.shortName || '';
    }

    let badgeClass = '';
    let badgeContent = iconSvg('ball');
    let eventLabel = t.modal.goal;
    let subLine = '';

    if (typeLower.includes('yellow')) {
      badgeContent = '<span class="event-card-rect is-yellow"></span>';
      eventLabel = t.modal.yellowCard;
    } else if (typeLower.includes('red')) {
      badgeContent = '<span class="event-card-rect is-red"></span>';
      eventLabel = t.modal.redCard;
    } else if (typeLower.includes('substitution')) {
      badgeClass = 'is-sub';
      badgeContent = iconSvg('sub');
      eventLabel = t.modal.sub;
      if (secondaryPlayer) {
        subLine = `${t.modal.subOut}: ${secondaryPlayer}`;
      }
    } else {
      badgeClass = 'is-goal';
      if (typeLower.includes('own')) eventLabel = t.modal.ownGoal;
      else if (typeLower.includes('penalty')) eventLabel = t.modal.penalty;
      if (secondaryPlayer) {
        subLine = `${t.modal.assist}: ${secondaryPlayer}`;
      }
    }

    const detailHtml = subLine
      ? `<span>${escapeHtml(eventLabel)}</span><span>${escapeHtml(subLine)}</span>`
      : `<span>${escapeHtml(eventLabel)}</span>`;

    return `
      <div class="event-row">
        <span class="event-min">${escapeHtml(clock)}</span>
        <span class="event-badge ${badgeClass}" aria-hidden="true">${badgeContent}</span>
        <div class="event-info">
          <div class="event-primary">
            <span>${escapeHtml(primaryPlayer)}</span>
            <span class="event-team-tag ${isHome ? 'is-home' : ''}">${escapeHtml(teamName)}</span>
          </div>
          <div class="event-secondary">${detailHtml}</div>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="events-toolbar">
      <div class="bracket-round-pills" role="group">
        <button type="button" class="filter-chip ${state.eventsFilter === 'key' ? 'is-active' : ''}" data-events-filter="key">${escapeHtml(t.modal.keyEventsOnly)}</button>
        <button type="button" class="filter-chip ${state.eventsFilter === 'all' ? 'is-active' : ''}" data-events-filter="all">${escapeHtml(t.modal.allEvents)}</button>
      </div>
    </div>
    <div class="events-list">${rowsHtml}</div>
  `;
}

function parseStatsHtml(summary, match) {
  const t = getTexts();
  const teams = summary?.boxscore?.teams;
  if (!Array.isArray(teams) || teams.length < 2) {
    return `<div class="state-panel"><p class="state-desc">${escapeHtml(t.modal.noStats)}</p></div>`;
  }

  const t1IsHome = String(teams[0]?.team?.id || '') === match.homeId;
  const homeStats = (t1IsHome ? teams[0] : teams[1]).statistics || [];
  const awayStats = (t1IsHome ? teams[1] : teams[0]).statistics || [];

  const getStatVal = (arr, name) => {
    const s = arr.find(x => x.name === name);
    return s ? s.displayValue : '0';
  };

  const getStatNum = (arr, name) => {
    const s = arr.find(x => x.name === name);
    if (!s) return 0;
    return parseFloat(s.value ?? s.displayValue) || 0;
  };

  const rows = [
    {
      label: t.stats.possession,
      hStr: `${getStatVal(homeStats, 'possessionPct')}%`,
      aStr: `${getStatVal(awayStats, 'possessionPct')}%`,
      hNum: getStatNum(homeStats, 'possessionPct'),
      aNum: getStatNum(awayStats, 'possessionPct')
    },
    {
      label: t.stats.shots,
      hStr: `${getStatVal(homeStats, 'totalShots')} (${getStatVal(homeStats, 'shotsOnTarget')})`,
      aStr: `${getStatVal(awayStats, 'totalShots')} (${getStatVal(awayStats, 'shotsOnTarget')})`,
      hNum: getStatNum(homeStats, 'totalShots'),
      aNum: getStatNum(awayStats, 'totalShots')
    },
    {
      label: t.stats.passes,
      hStr: `${getStatVal(homeStats, 'totalPasses')} (${getStatVal(homeStats, 'accuratePasses')})`,
      aStr: `${getStatVal(awayStats, 'totalPasses')} (${getStatVal(awayStats, 'accuratePasses')})`,
      hNum: getStatNum(homeStats, 'totalPasses'),
      aNum: getStatNum(awayStats, 'totalPasses')
    },
    {
      label: t.stats.corners,
      hStr: getStatVal(homeStats, 'wonCorners'),
      aStr: getStatVal(awayStats, 'wonCorners'),
      hNum: getStatNum(homeStats, 'wonCorners'),
      aNum: getStatNum(awayStats, 'wonCorners')
    },
    {
      label: t.stats.fouls,
      hStr: getStatVal(homeStats, 'foulsCommitted'),
      aStr: getStatVal(awayStats, 'foulsCommitted'),
      hNum: getStatNum(homeStats, 'foulsCommitted'),
      aNum: getStatNum(awayStats, 'foulsCommitted')
    },
    {
      label: t.stats.offsides,
      hStr: getStatVal(homeStats, 'offsides'),
      aStr: getStatVal(awayStats, 'offsides'),
      hNum: getStatNum(homeStats, 'offsides'),
      aNum: getStatNum(awayStats, 'offsides')
    },
    {
      label: t.stats.saves,
      hStr: getStatVal(homeStats, 'saves'),
      aStr: getStatVal(awayStats, 'saves'),
      hNum: getStatNum(homeStats, 'saves'),
      aNum: getStatNum(awayStats, 'saves')
    },
    {
      label: t.stats.yellows,
      hStr: getStatVal(homeStats, 'yellowCards'),
      aStr: getStatVal(awayStats, 'yellowCards'),
      hNum: getStatNum(homeStats, 'yellowCards'),
      aNum: getStatNum(awayStats, 'yellowCards')
    }
  ];

  return `
    <div class="stats-list">
      ${rows.map(r => {
        const max = Math.max(r.hNum, r.aNum, 1);
        const hRatio = Math.min(1, r.hNum / max).toFixed(3);
        const aRatio = Math.min(1, r.aNum / max).toFixed(3);
        return `
          <div class="stat-row">
            <div class="stat-values">
              <span class="stat-val ${r.hNum > r.aNum ? 'is-leading' : ''}">${escapeHtml(r.hStr)}</span>
              <span class="stat-label">${escapeHtml(r.label)}</span>
              <span class="stat-val is-away ${r.aNum > r.hNum ? 'is-leading' : ''}">${escapeHtml(r.aStr)}</span>
            </div>
            <div class="stat-track">
              <div class="stat-half"><div class="stat-fill is-home" style="transform:scaleX(${hRatio})"></div></div>
              <div class="stat-half"><div class="stat-fill is-away" style="transform:scaleX(${aRatio})"></div></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function getTacticalRank(posAbbr) {
  const abbr = (posAbbr || '').toUpperCase();
  const map = {
    G: [0, 0], GK: [0, 0],
    LB: [20, -8], LWB: [25, -8], 'CD-L': [20, -3], LCB: [20, -3], CD: [20, 0], CB: [20, 0], D: [20, 0], 'CD-R': [20, 3], RCB: [20, 3], RB: [20, 8], RWB: [25, 8],
    'DM-L': [40, -3], LDM: [40, -3], DM: [40, 0], CDM: [40, 0], 'DM-R': [40, 3], RDM: [40, 3],
    LM: [55, -8], 'CM-L': [55, -3], LCM: [55, -3], CM: [55, 0], M: [55, 0], 'CM-R': [55, 3], RCM: [55, 3], RM: [55, 8],
    'AM-L': [72, -7], LAM: [72, -7], LW: [75, -8], AM: [72, 0], CAM: [72, 0], 'AM-R': [72, 7], RAM: [72, 7], RW: [75, 8],
    'CF-L': [90, -3], LF: [90, -4], F: [90, 0], CF: [90, 0], ST: [90, 0], 'CF-R': [90, 3], RF: [90, 4]
  };
  return map[abbr] || [55, 0];
}

function shortPitchName(name) {
  const parts = String(name || '').trim().split(/\s+/);
  if (parts.length <= 1) return parts[0] || '';
  const last = parts[parts.length - 1];
  return last.length > 11 ? last.slice(0, 10) + '.' : last;
}

function buildPitchSvg(rosterList, formationStr, sideClass) {
  const starters = (rosterList || []).filter(p => p.starter);
  if (starters.length === 0) return '';

  const parsedLines = String(formationStr || '')
    .split('-')
    .map(n => parseInt(n, 10))
    .filter(n => Number.isFinite(n) && n > 0);
  const outfieldSum = parsedLines.reduce((a, b) => a + b, 0);
  const lines = outfieldSum === 10 ? [1, ...parsedLines] : [1, 4, 4, 2];

  const ranked = [...starters].sort((a, b) => {
    const [dA, sA] = getTacticalRank(a.position?.abbreviation);
    const [dB, sB] = getTacticalRank(b.position?.abbreviation);
    return dA - dB || sA - sB || (Number(a.formationPlace) || 99) - (Number(b.formationPlace) || 99);
  });

  const nodes = [];
  let cursor = 0;
  const totalRows = lines.length;

  lines.forEach((count, rowIdx) => {
    const slice = ranked.slice(cursor, cursor + count);
    cursor += count;
    slice.sort((a, b) => {
      const [, sA] = getTacticalRank(a.position?.abbreviation);
      const [, sB] = getTacticalRank(b.position?.abbreviation);
      return sA - sB;
    });

    const yPos = totalRows === 1
      ? 310
      : Math.round(310 - (rowIdx / (totalRows - 1)) * 258);

    slice.forEach((player, colIdx) => {
      const xPos = Math.round(((colIdx + 1) / (slice.length + 1)) * 320);
      const jersey = player.jersey || '-';
      const surname = shortPitchName(player.athlete?.shortName || player.athlete?.displayName);
      const labelW = Math.max(46, Math.min(82, surname.length * 6.4 + 12));
      nodes.push({ x: xPos, y: yPos, jersey, surname, labelW, subOut: Boolean(player.subbedOut) });
    });
  });

  return `
    <svg class="pitch-svg" viewBox="0 0 320 350" role="img" aria-label="${escapeHtml(formationStr || '4-4-2')}">
      <rect x="0" y="0" width="320" height="350" class="pitch-turf"/>
      <rect x="0" y="44" width="320" height="44" class="pitch-stripe"/>
      <rect x="0" y="132" width="320" height="44" class="pitch-stripe"/>
      <rect x="0" y="220" width="320" height="44" class="pitch-stripe"/>
      <rect x="0" y="308" width="320" height="42" class="pitch-stripe"/>

      <rect x="14" y="14" width="292" height="322" class="pitch-line"/>
      <line x1="14" y1="175" x2="306" y2="175" class="pitch-line"/>
      <circle cx="160" cy="175" r="34" class="pitch-line"/>
      <rect x="82" y="14" width="156" height="50" class="pitch-line"/>
      <rect x="116" y="14" width="88" height="20" class="pitch-line"/>
      <rect x="82" y="286" width="156" height="50" class="pitch-line"/>
      <rect x="116" y="316" width="88" height="20" class="pitch-line"/>

      ${nodes.map(n => `
        <g transform="translate(${n.x}, ${n.y})">
          <circle cx="0" cy="0" r="13" class="pitch-node-circle ${sideClass}"/>
          <text x="0" y="0" class="pitch-node-num ${sideClass}">${escapeHtml(jerseySafe(n.jersey))}</text>
          ${n.subOut ? '<circle cx="10" cy="-10" r="4" class="pitch-sub-dot"/>' : ''}
          <rect x="${-n.labelW / 2}" y="16" width="${n.labelW}" height="15" rx="4" class="pitch-name-bg"/>
          <text x="0" y="27" class="pitch-name-txt">${escapeHtml(n.surname)}</text>
        </g>
      `).join('')}
    </svg>
  `;
}

function jerseySafe(val) {
  return val === undefined || val === null || val === '' ? '-' : String(val);
}

function parseLineupsHtml(summary, match) {
  const t = getTexts();
  const rosters = summary?.rosters;
  if (!Array.isArray(rosters) || rosters.length < 2) {
    return `<div class="state-panel"><p class="state-desc">${escapeHtml(t.modal.noLineups)}</p></div>`;
  }

  const r1IsHome = String(rosters[0]?.team?.id || '') === match.homeId;
  const homeObj = r1IsHome ? rosters[0] : rosters[1];
  const awayObj = r1IsHome ? rosters[1] : rosters[0];

  const activeSide = state.lineupTeamSide === 'away' ? 'away' : 'home';
  const activeObj = activeSide === 'home' ? homeObj : awayObj;
  const activeName = activeSide === 'home' ? match.homeName : match.awayName;
  const formation = activeObj.formation || '4-4-2';

  const renderRosterColumn = (teamName, rosterObj) => {
    const list = Array.isArray(rosterObj.roster) ? rosterObj.roster : [];
    const starters = list.filter(p => p.starter);
    const bench = list.filter(p => !p.starter);

    return `
      <div class="roster-column">
        <div class="roster-team-head">
          <span>${escapeHtml(teamName)}</span>
          <span class="formation-pill">${escapeHtml(rosterObj.formation || '')}</span>
        </div>
        <div class="roster-group-label">${escapeHtml(t.modal.starters)}</div>
        <div>
          ${starters.map(p => `
            <div class="player-row">
              <span class="player-num">${escapeHtml(jerseySafe(p.jersey))}</span>
              <span class="player-name">${escapeHtml(p.athlete?.displayName || p.athlete?.shortName || 'Player')}</span>
              <span class="player-pos">${escapeHtml(p.position?.abbreviation || '')}</span>
            </div>
          `).join('')}
        </div>
        ${bench.length > 0 ? `
          <div class="roster-group-label">${escapeHtml(t.modal.bench)}</div>
          <div>
            ${bench.map(p => `
              <div class="player-row is-bench">
                <span class="player-num">${escapeHtml(jerseySafe(p.jersey))}</span>
                <span class="player-name">${escapeHtml(p.athlete?.displayName || p.athlete?.shortName || 'Player')}</span>
                <span class="player-pos">${escapeHtml(p.position?.abbreviation || '')}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  };

  return `
    <div class="lineups-wrap">
      <div class="pitch-switcher" role="group">
        <button type="button" class="choice-btn ${activeSide === 'home' ? 'is-selected' : ''}" data-lineup-side="home">${escapeHtml(match.homeName)}</button>
        <button type="button" class="choice-btn ${activeSide === 'away' ? 'is-selected' : ''}" data-lineup-side="away">${escapeHtml(match.awayName)}</button>
      </div>
      <div class="pitch-panel">
        <div class="pitch-meta-bar">
          <span>${escapeHtml(activeName)}</span>
          <span class="formation-pill">${escapeHtml(t.modal.formation)}: ${escapeHtml(formation)}</span>
        </div>
        ${buildPitchSvg(activeObj.roster, formation, activeSide === 'home' ? 'is-home' : 'is-away')}
      </div>
      <div class="rosters-cols">
        ${renderRosterColumn(match.homeName, homeObj)}
        ${renderRosterColumn(match.awayName, awayObj)}
      </div>
    </div>
  `;
}

function renderMatchModalBody(summary, match) {
  const scrollEl = document.getElementById('match-modal-scroll');
  if (!scrollEl) return;

  if (state.modalTab === 'events') scrollEl.innerHTML = parseEventsHtml(summary, match);
  else if (state.modalTab === 'stats') scrollEl.innerHTML = parseStatsHtml(summary, match);
  else scrollEl.innerHTML = parseLineupsHtml(summary, match);
}

async function openMatchModal(matchId) {
  const match = state.matches.find(m => m.id === matchId);
  if (!match) return;

  state.lastFocusedEl = document.activeElement;
  state.activeMatchId = matchId;
  state.modalTab = 'events';
  state.lineupTeamSide = 'home';

  const t = getTexts();
  const backdrop = document.getElementById('modal-match');
  const panel = document.getElementById('modal-match-panel');
  const zoned = toZonedParts(match.timestamp);

  let scoreText = match.status === 'upcoming' ? zoned.timeDisplay : `${match.homeScore} – ${match.awayScore}`;
  let subText = t.card.upcoming;
  if (match.status === 'live') subText = match.clock || t.nav.live;
  else if (match.status === 'results') {
    if (match.isPens && match.homeShootout !== null && match.awayShootout !== null) {
      subText = `${t.card.pen}: ${match.homeShootout} – ${match.awayShootout}`;
    } else if (match.isAet) {
      subText = t.card.aet;
    } else {
      subText = t.card.ft;
    }
  }

  panel.innerHTML = `
    <div class="match-modal-sticky">
      <div class="modal-head">
        <h2 class="modal-heading" id="modal-match-title">${escapeHtml(getRoundLabel(match.roundSlug, match.groupName))}</h2>
        <button type="button" class="close-btn" id="close-match-btn" aria-label="Close">
          ${iconSvg('close')}
        </button>
      </div>
      <div class="match-scoreboard">
        <div class="match-scoreboard-meta">
          <span>${escapeHtml(zoned.dateDisplay)}</span>
          <span>${escapeHtml(zoned.timeDisplay)}</span>
          <span>${escapeHtml(match.venue || t.card.stadiumFallback)}</span>
        </div>
        <div class="match-scoreboard-teams">
          <div class="ms-team">
            <img class="ms-crest" src="${escapeHtml(match.homeLogo)}" alt="${escapeHtml(match.homeName)}">
            <span class="ms-name">${escapeHtml(match.homeName)}</span>
          </div>
          <div class="ms-center">
            <span class="ms-score">${escapeHtml(scoreText)}</span>
            <span class="ms-sub ${match.status === 'live' ? 'is-live' : ''}">${escapeHtml(subText)}</span>
          </div>
          <div class="ms-team">
            <img class="ms-crest" src="${escapeHtml(match.awayLogo)}" alt="${escapeHtml(match.awayName)}">
            <span class="ms-name">${escapeHtml(match.awayName)}</span>
          </div>
        </div>
      </div>
      <div class="modal-tabs" role="tablist">
        <button type="button" role="tab" class="modal-tab is-active" data-modal-tab="events" aria-selected="true">${escapeHtml(t.modal.events)}</button>
        <button type="button" role="tab" class="modal-tab" data-modal-tab="stats" aria-selected="false">${escapeHtml(t.modal.stats)}</button>
        <button type="button" role="tab" class="modal-tab" data-modal-tab="lineups" aria-selected="false">${escapeHtml(t.modal.lineups)}</button>
      </div>
    </div>
    <div class="modal-scroll" id="match-modal-scroll">
      <div class="state-panel"><p class="state-desc">${escapeHtml(t.modal.loading)}</p></div>
    </div>
  `;

  backdrop.hidden = false;
  document.body.classList.add('modal-open');
  document.getElementById('close-match-btn')?.focus();

  if (state.summaryCache.has(matchId)) {
    renderMatchModalBody(state.summaryCache.get(matchId), match);
    return;
  }

  try {
    const res = await fetch(`${API_SUMMARY}${encodeURIComponent(matchId)}`);
    if (!res.ok) throw new Error(`Summary HTTP ${res.status}`);
    const summary = await res.json();
    state.summaryCache.set(matchId, summary);
    if (state.activeMatchId === matchId) {
      renderMatchModalBody(summary, match);
    }
  } catch (err) {
    console.error('Match summary error:', err);
    if (state.activeMatchId === matchId) {
      const scrollEl = document.getElementById('match-modal-scroll');
      if (scrollEl) {
        scrollEl.innerHTML = `
          <div class="state-panel">
            <p class="state-desc">${escapeHtml(t.modal.fail)}</p>
            <button type="button" class="action-btn" data-retry-match="${escapeHtml(matchId)}">${escapeHtml(t.modal.retry)}</button>
          </div>
        `;
      }
    }
  }
}

function openSettingsModal() {
  state.lastFocusedEl = document.activeElement;
  renderSettingsModal();
  const backdrop = document.getElementById('modal-settings');
  backdrop.hidden = false;
  document.body.classList.add('modal-open');
  document.getElementById('close-settings-btn')?.focus();
}

function renderSettingsModal() {
  const t = getTexts();
  document.getElementById('settings-modal-title').textContent = t.settings.title;
  document.getElementById('set-lang-label').textContent = t.settings.lang;
  document.getElementById('set-theme-label').textContent = t.settings.theme;
  document.getElementById('set-tz-label').textContent = t.settings.tz;

  document.getElementById('lang-options').innerHTML = Object.keys(LANGS).map(k => `
    <button type="button" class="choice-btn ${state.lang === k ? 'is-selected' : ''}" data-set-lang="${k}">
      ${escapeHtml(LANGS[k].label)}
    </button>
  `).join('');

  document.getElementById('theme-options').innerHTML = `
    <button type="button" class="choice-btn ${state.theme === 'dark' ? 'is-selected' : ''}" data-set-theme="dark">
      <span class="tool-icon" aria-hidden="true">${iconSvg('moon')}</span>
      <span>${escapeHtml(t.theme.darkTitle)}</span>
    </button>
    <button type="button" class="choice-btn ${state.theme === 'light' ? 'is-selected' : ''}" data-set-theme="light">
      <span class="tool-icon" aria-hidden="true">${iconSvg('sun')}</span>
      <span>${escapeHtml(t.theme.lightTitle)}</span>
    </button>
  `;

  document.getElementById('tz-options').innerHTML = TIMEZONES.map(tz => {
    const label = tz.labelKey ? t.settings[tz.labelKey] : tz.label;
    const offVal = tz.off === null ? -(new Date().getTimezoneOffset()) / 60 : tz.off;
    const offsetStr = `UTC${formatOffsetBadge(offVal)}`;
    return `
      <button type="button" class="tz-btn ${state.tzId === tz.id ? 'is-selected' : ''}" data-set-tz="${tz.id}">
        <span>${escapeHtml(label)}</span>
        <span class="tz-offset">${escapeHtml(offsetStr)}</span>
      </button>
    `;
  }).join('');
}

function closeModals() {
  const matchModal = document.getElementById('modal-match');
  const settingsModal = document.getElementById('modal-settings');
  const wasOpen = !matchModal.hidden || !settingsModal.hidden;
  matchModal.hidden = true;
  settingsModal.hidden = true;
  state.activeMatchId = null;
  document.body.classList.remove('modal-open');
  if (wasOpen && state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
    state.lastFocusedEl.focus();
    state.lastFocusedEl = null;
  }
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}

/* =========================================================
   EVENT DELEGATION & INITIALIZATION
   ========================================================= */

function bindEvents() {
  document.getElementById('main-tablist')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-view]');
    if (!btn) return;
    state.view = btn.dataset.view;
    updateHeaderAndChrome();
    renderToolbar();
    const workspace = document.getElementById('workspace');
    if (workspace) {
      if (state.view === 'standings') renderStandingsWorkspace(workspace);
      else if (state.view === 'bracket') renderBracketWorkspace(workspace);
      else renderMatchesWorkspace(workspace);
    }
  });

  document.getElementById('brand-home')?.addEventListener('click', e => {
    e.preventDefault();
    state.view = 'matches';
    state.roundFilter = 'all';
    state.statusFilter = 'all';
    state.searchQuery = '';
    updateHeaderAndChrome();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('theme-btn')?.addEventListener('click', () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    savePref(STORAGE_KEYS.theme, next);
    applyTheme(next);
    if (!document.getElementById('modal-settings').hidden) {
      renderSettingsModal();
    }
  });

  document.getElementById('settings-btn')?.addEventListener('click', openSettingsModal);
  document.getElementById('close-settings-btn')?.addEventListener('click', closeModals);

  document.getElementById('refresh-btn')?.addEventListener('click', async () => {
    const glyph = document.getElementById('refresh-glyph');
    glyph?.classList.add('is-spinning');
    await fetchAllData(true);
    setTimeout(() => glyph?.classList.remove('is-spinning'), 450);
  });

  document.addEventListener('click', e => {
    const openMatchBtn = e.target.closest('[data-open-match]');
    if (openMatchBtn) {
      openMatchModal(openMatchBtn.dataset.openMatch);
      return;
    }

    if (e.target.closest('#close-match-btn')) {
      closeModals();
      return;
    }

    if (e.target.id === 'modal-match' || e.target.id === 'modal-settings') {
      closeModals();
      return;
    }

    const roundChip = e.target.closest('[data-round-chip]');
    if (roundChip) {
      state.roundFilter = roundChip.dataset.roundChip;
      renderToolbar();
      renderMatchesWorkspace(document.getElementById('workspace'));
      return;
    }

    const groupChip = e.target.closest('[data-group-chip]');
    if (groupChip) {
      state.groupFilter = groupChip.dataset.groupChip;
      renderToolbar();
      renderStandingsWorkspace(document.getElementById('workspace'));
      return;
    }

    const bracketScopeBtn = e.target.closest('[data-bracket-scope]');
    if (bracketScopeBtn) {
      state.bracketScope = bracketScopeBtn.dataset.bracketScope;
      renderBracketWorkspace(document.getElementById('workspace'));
      return;
    }

    const bracketMobileBtn = e.target.closest('[data-bracket-mobile]');
    if (bracketMobileBtn) {
      state.bracketMobileRound = bracketMobileBtn.dataset.bracketMobile;
      renderBracketWorkspace(document.getElementById('workspace'));
      return;
    }

    if (e.target.closest('#clear-search-btn')) {
      state.searchQuery = '';
      renderToolbar();
      renderMatchesWorkspace(document.getElementById('workspace'));
      document.getElementById('match-search-input')?.focus();
      return;
    }

    if (e.target.closest('#reset-filters-btn')) {
      state.view = 'matches';
      state.roundFilter = 'all';
      state.statusFilter = 'all';
      state.searchQuery = '';
      updateHeaderAndChrome();
      renderAll();
      return;
    }

    if (e.target.closest('#retry-fetch-btn')) {
      state.loading = true;
      state.hasError = false;
      renderAll();
      fetchAllData();
      return;
    }

    const retryMatch = e.target.closest('[data-retry-match]');
    if (retryMatch) {
      openMatchModal(retryMatch.dataset.retryMatch);
      return;
    }

    const modalTab = e.target.closest('[data-modal-tab]');
    if (modalTab && state.activeMatchId) {
      state.modalTab = modalTab.dataset.modalTab;
      document.querySelectorAll('.modal-tab').forEach(tab => {
        const active = tab.dataset.modalTab === state.modalTab;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      const match = state.matches.find(m => m.id === state.activeMatchId);
      const summary = state.summaryCache.get(state.activeMatchId);
      if (match && summary) {
        renderMatchModalBody(summary, match);
        document.getElementById('match-modal-scroll')?.scrollTo({ top: 0 });
      }
      return;
    }

    const eventsFilterBtn = e.target.closest('[data-events-filter]');
    if (eventsFilterBtn && state.activeMatchId) {
      state.eventsFilter = eventsFilterBtn.dataset.eventsFilter;
      const match = state.matches.find(m => m.id === state.activeMatchId);
      const summary = state.summaryCache.get(state.activeMatchId);
      if (match && summary) renderMatchModalBody(summary, match);
      return;
    }

    const lineupSideBtn = e.target.closest('[data-lineup-side]');
    if (lineupSideBtn && state.activeMatchId) {
      state.lineupTeamSide = lineupSideBtn.dataset.lineupSide;
      const match = state.matches.find(m => m.id === state.activeMatchId);
      const summary = state.summaryCache.get(state.activeMatchId);
      if (match && summary) renderMatchModalBody(summary, match);
      return;
    }

    const langBtn = e.target.closest('[data-set-lang]');
    if (langBtn) {
      state.lang = langBtn.dataset.setLang;
      savePref(STORAGE_KEYS.lang, state.lang);
      updateHeaderAndChrome();
      renderSettingsModal();
      renderAll();
      return;
    }

    const themeBtn = e.target.closest('[data-set-theme]');
    if (themeBtn) {
      const next = themeBtn.dataset.setTheme;
      savePref(STORAGE_KEYS.theme, next);
      applyTheme(next);
      renderSettingsModal();
      return;
    }

    const tzBtn = e.target.closest('[data-set-tz]');
    if (tzBtn) {
      state.tzId = tzBtn.dataset.setTz;
      savePref(STORAGE_KEYS.tz, state.tzId);
      updateHeaderAndChrome();
      renderSettingsModal();
      renderAll();
    }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'match-search-input') {
      state.searchQuery = e.target.value;
      const clearBtn = document.getElementById('clear-search-btn');
      if (state.searchQuery.trim().length > 0 && !clearBtn) {
        const cursor = e.target.selectionStart;
        renderToolbar();
        const freshInput = document.getElementById('match-search-input');
        if (freshInput) {
          freshInput.focus();
          freshInput.setSelectionRange(cursor, cursor);
        }
      } else if (state.searchQuery.trim().length === 0 && clearBtn) {
        renderToolbar();
        document.getElementById('match-search-input')?.focus();
      }
      renderMatchesWorkspace(document.getElementById('workspace'));
    }
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'status-filter-select') {
      state.statusFilter = e.target.value;
      renderMatchesWorkspace(document.getElementById('workspace'));
    } else if (e.target.id === 'sort-order-select') {
      state.sortOrder = e.target.value;
      renderMatchesWorkspace(document.getElementById('workspace'));
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModals();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);
  updateHeaderAndChrome();
  bindEvents();
  renderAll();
  fetchAllData();
  setInterval(() => fetchAllData(false), 60000);
});
