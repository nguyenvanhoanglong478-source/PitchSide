'use strict';

const ESPN_HOSTS = [
  'https://site.api.espn.com',
  'https://site.web.api.espn.com'
];
const FALLBACK_LOGO = 'https://a.espncdn.com/i/teamlogos/soccer/500/default-team-logo-500.png';

const STORAGE_KEYS = {
  lang: 'pitchside_lang',
  tz: 'pitchside_tz',
  theme: 'pitchside_theme',
  league: 'pitchside_league',
  groupMode: 'pitchside_group_mode'
};

const LEAGUES = [
  {
    slug: 'eng.1',
    short: 'Premier League',
    names: { vi: 'Ngoại hạng Anh', en: 'Premier League', es: 'Premier League' },
    logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/23.png'
  },
  {
    slug: 'esp.1',
    short: 'LaLiga',
    names: { vi: 'LaLiga', en: 'LaLiga', es: 'LALIGA' },
    logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/15.png'
  },
  {
    slug: 'uefa.champions',
    short: 'UCL',
    names: { vi: 'Champions League', en: 'Champions League', es: 'Champions League' },
    logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2.png'
  },
  {
    slug: 'fra.1',
    short: 'Ligue 1',
    names: { vi: 'Ligue 1', en: 'Ligue 1', es: 'Ligue 1' },
    logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/9.png'
  },
  {
    slug: 'ksa.1',
    short: 'Saudi Pro League',
    names: { vi: 'Saudi Pro League', en: 'Saudi Pro League', es: 'Saudi Pro League' },
    logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2488.png'
  },
  {
    slug: 'ita.1',
    short: 'Serie A',
    names: { vi: 'Serie A', en: 'Serie A', es: 'Serie A' },
    logo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/12.png'
  }
];

const TIMEZONES = [
  { id: 'local', labelKey: 'tzLocal', off: null },
  { id: 'ict', label: 'Ho Chi Minh / Bangkok', off: 7 },
  { id: 'gmt', label: 'London (GMT / BST)', off: 0 },
  { id: 'cet', label: 'Madrid / Paris / Milan (CET)', off: 1 },
  { id: 'ast', label: 'Riyadh (AST)', off: 3 },
  { id: 'et', label: 'New York (ET)', off: -5 },
  { id: 'jst', label: 'Tokyo / Seoul (JST)', off: 9 }
];

const LANGS = {
  vi: {
    code: 'VI',
    label: 'Tiếng Việt',
    skip: 'Chuyển đến nội dung chính',
    brandSub: '6 Giải đấu hàng đầu',
    allLeagues: 'Tất cả',
    weekdays: ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
    todayBadge: 'Hôm nay',
    tomorrowBadge: 'Ngày mai',
    nav: {
      matches: 'Lịch & Kết quả',
      live: 'Trực tiếp',
      standings: 'Bảng xếp hạng'
    },
    theme: {
      dark: 'Tối',
      light: 'Sáng',
      darkTitle: 'Tối (Broadcast)',
      lightTitle: 'Sáng (Ban ngày)'
    },
    spotlight: {
      liveNow: 'Đang diễn ra',
      nextMatch: 'Trận sắp đá',
      recentMatch: 'Kết quả gần nhất',
      liveStat: 'Đang đá',
      upcomingStat: 'Sắp đá',
      doneStat: 'Đã đấu'
    },
    zones: {
      live: 'Đang diễn ra',
      upcoming: 'Sắp diễn ra',
      results: 'Đã kết thúc'
    },
    timeframe: {
      week: 'Tuần này',
      today: 'Hôm nay',
      month: 'Cả tháng',
      monthPrefix: 'Thg',
      prevMonth: 'Tháng trước',
      nextMonth: 'Tháng sau'
    },
    filters: {
      searchPlaceholder: 'Tìm đội, sân...',
      teamSearchPlaceholder: 'Tìm đội bóng...',
      clearSearch: 'Xóa tìm kiếm',
      statusAll: 'Mọi trạng thái',
      statusLive: 'Đang diễn ra',
      statusUpcoming: 'Sắp diễn ra',
      statusResults: 'Đã kết thúc',
      groupAria: 'Nhóm hiển thị',
      groupStatus: 'Theo trạng thái',
      groupDate: 'Theo ngày',
      groupLeague: 'Theo giải đấu',
      matchesCount: 'trận',
      teamsCount: 'đội'
    },
    card: {
      upcoming: 'Chưa đá',
      kickoffSoon: 'Sắp giao bóng',
      inMin: 'Còn {m}p',
      inHour: 'Còn {h}g',
      inHourMin: 'Còn {h}g {m}p',
      firstHalf: 'Hiệp 1',
      secondHalf: 'Hiệp 2',
      halftime: 'Nghỉ giữa hiệp',
      extraTime: 'Hiệp phụ',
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
      gf: 'BT',
      ga: 'BB',
      gd: 'HS',
      pts: 'Đ',
      zones: {
        ucl_r16: 'Vào thẳng Vòng 1/8',
        ucl_group: 'Dự Champions League',
        ucl_seed: 'Play-off hạt giống',
        ucl_unseed: 'Play-off nhóm dưới',
        uel: 'Dự Europa League / Vòng loại UCL',
        uecl: 'Dự Conference League',
        rel: 'Nhóm xuống hạng / Bị loại'
      }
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
      corners: 'Phạt góc',
      fouls: 'Phạm lỗi',
      offsides: 'Việt vị',
      saves: 'Cứu thua',
      yellows: 'Thẻ vàng'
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
      noMatchesDesc: 'Thử chuyển sang "Cả tháng", đổi giải đấu hoặc xóa bộ lọc.',
      noLiveTitle: 'Hiện không có trận nào đang đá',
      noLiveDesc: 'Các trận đang diễn ra ở 6 giải đấu sẽ hiện tại đây và tự động cập nhật mỗi phút.',
      showMonth: 'Xem cả tháng này',
      resetFilters: 'Đặt lại bộ lọc',
      errorTitle: 'Không thể tải dữ liệu giải đấu',
      errorDesc: 'Kiểm tra kết nối mạng rồi nhấn Thử lại.',
      standingsLoading: 'Đang tải bảng xếp hạng...'
    },
    footer: {
      source: 'Nguồn dữ liệu: ESPN Football API',
      syncing: 'Đang đồng bộ 6 giải đấu...',
      updated: 'Cập nhật lúc',
      syncError: 'Lỗi đồng bộ API'
    }
  },
  en: {
    code: 'EN',
    label: 'English',
    skip: 'Skip to main content',
    brandSub: 'Top 6 Competitions',
    allLeagues: 'All Leagues',
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    todayBadge: 'Today',
    tomorrowBadge: 'Tomorrow',
    nav: {
      matches: 'Matches',
      live: 'Live',
      standings: 'Standings'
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
      recentMatch: 'Latest Result',
      liveStat: 'Live',
      upcomingStat: 'Upcoming',
      doneStat: 'Finished'
    },
    zones: {
      live: 'Live Now',
      upcoming: 'Upcoming Fixtures',
      results: 'Finished Matches'
    },
    timeframe: {
      week: 'This Week',
      today: 'Today',
      month: 'Full Month',
      monthPrefix: '',
      prevMonth: 'Previous month',
      nextMonth: 'Next month'
    },
    filters: {
      searchPlaceholder: 'Search club or venue...',
      teamSearchPlaceholder: 'Filter club...',
      clearSearch: 'Clear search',
      statusAll: 'All Statuses',
      statusLive: 'Live Now',
      statusUpcoming: 'Upcoming',
      statusResults: 'Finished',
      groupAria: 'Group matches by',
      groupStatus: 'By Status',
      groupDate: 'By Date',
      groupLeague: 'By Competition',
      matchesCount: 'matches',
      teamsCount: 'clubs'
    },
    card: {
      upcoming: 'Scheduled',
      kickoffSoon: 'Kickoff soon',
      inMin: 'In {m}m',
      inHour: 'In {h}h',
      inHourMin: 'In {h}h {m}m',
      firstHalf: '1st Half',
      secondHalf: '2nd Half',
      halftime: 'Halftime',
      extraTime: 'Extra Time',
      ft: 'Full Time',
      aet: 'AET',
      pen: 'Penalties',
      penShort: 'pen',
      stadiumFallback: 'Stadium',
      detailsCta: 'Details'
    },
    standings: {
      team: 'Club',
      p: 'P',
      w: 'W',
      d: 'D',
      l: 'L',
      gf: 'GF',
      ga: 'GA',
      gd: 'GD',
      pts: 'Pts',
      zones: {
        ucl_r16: 'Round of 16 (Top 8)',
        ucl_group: 'Champions League',
        ucl_seed: 'Playoffs (Seeded)',
        ucl_unseed: 'Playoffs (Unseeded)',
        uel: 'Europa League / UCL Qualifiers',
        uecl: 'Conference League',
        rel: 'Relegation / Eliminated'
      }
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
      noStats: 'Match statistics are not available yet.',
      noLineups: 'Lineups have not been announced yet.'
    },
    stats: {
      possession: 'Possession (%)',
      shots: 'Shots (On Target)',
      passes: 'Passes (Accurate)',
      corners: 'Corners',
      fouls: 'Fouls',
      offsides: 'Offsides',
      saves: 'Saves',
      yellows: 'Yellow Cards'
    },
    settings: {
      title: 'Display Settings',
      lang: 'Language',
      theme: 'Appearance',
      tz: 'Kickoff Timezone',
      tzLocal: 'Device Local Time',
      refreshDone: 'All 6 leagues refreshed'
    },
    states: {
      noMatchesTitle: 'No fixtures match your filter',
      noMatchesDesc: 'Switch to Full Month, pick another competition, or clear filters.',
      noLiveTitle: 'No live matches right now',
      noLiveDesc: 'Live matches across all 6 competitions appear here and update every minute.',
      showMonth: 'View Full Month',
      resetFilters: 'Reset Filters',
      errorTitle: 'Unable to load league data',
      errorDesc: 'Check your network connection and retry.',
      standingsLoading: 'Loading table...'
    },
    footer: {
      source: 'Data source: ESPN Football API',
      syncing: 'Syncing 6 competitions...',
      updated: 'Updated',
      syncError: 'API sync failed'
    }
  },
  es: {
    code: 'ES',
    label: 'Español',
    skip: 'Ir al contenido principal',
    brandSub: '6 Grandes Ligas',
    allLeagues: 'Todas',
    weekdays: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
    todayBadge: 'Hoy',
    tomorrowBadge: 'Mañana',
    nav: {
      matches: 'Partidos',
      live: 'En vivo',
      standings: 'Tablas'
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
      recentMatch: 'Último resultado',
      liveStat: 'En vivo',
      upcomingStat: 'Próximos',
      doneStat: 'Finalizados'
    },
    zones: {
      live: 'En vivo ahora',
      upcoming: 'Próximos partidos',
      results: 'Partidos finalizados'
    },
    timeframe: {
      week: 'Semana',
      today: 'Hoy',
      month: 'Mes',
      monthPrefix: '',
      prevMonth: 'Mes anterior',
      nextMonth: 'Mes siguiente'
    },
    filters: {
      searchPlaceholder: 'Buscar club o estadio...',
      teamSearchPlaceholder: 'Filtrar club...',
      clearSearch: 'Limpiar búsqueda',
      statusAll: 'Todos',
      statusLive: 'En vivo',
      statusUpcoming: 'Próximos',
      statusResults: 'Finalizados',
      groupAria: 'Agrupar por',
      groupStatus: 'Por estado',
      groupDate: 'Por fecha',
      groupLeague: 'Por liga',
      matchesCount: 'partidos',
      teamsCount: 'equipos'
    },
    card: {
      upcoming: 'Programado',
      kickoffSoon: 'Por iniciar',
      inMin: 'En {m}m',
      inHour: 'En {h}h',
      inHourMin: 'En {h}h {m}m',
      firstHalf: '1.er Tiempo',
      secondHalf: '2.º Tiempo',
      halftime: 'Descanso',
      extraTime: 'Prórroga',
      ft: 'Final',
      aet: 'Prórroga',
      pen: 'Penaltis',
      penShort: 'pen',
      stadiumFallback: 'Estadio',
      detailsCta: 'Detalles'
    },
    standings: {
      team: 'Club',
      p: 'PJ',
      w: 'G',
      d: 'E',
      l: 'P',
      gf: 'GF',
      ga: 'GC',
      gd: 'DG',
      pts: 'Pts',
      zones: {
        ucl_r16: 'Octavos de final (Top 8)',
        ucl_group: 'Champions League',
        ucl_seed: 'Playoffs (Cabeza de serie)',
        ucl_unseed: 'Playoffs (No cabeza)',
        uel: 'Europa League / Previa UCL',
        uecl: 'Conference League',
        rel: 'Descenso / Eliminado'
      }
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
      noStats: 'Las estadísticas no están disponibles aún.',
      noLineups: 'Las alineaciones aún no están confirmadas.'
    },
    stats: {
      possession: 'Posesión (%)',
      shots: 'Remates (Al arco)',
      passes: 'Pases (Precisos)',
      corners: 'Córners',
      fouls: 'Faltas',
      offsides: 'Fueras de juego',
      saves: 'Atajadas',
      yellows: 'Tarjetas amarillas'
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
      noMatchesDesc: 'Prueba cambiar a Todo el mes, elegir otra liga o borrar los filtros.',
      noLiveTitle: 'No hay partidos en vivo ahora',
      noLiveDesc: 'Los encuentros en juego aparecerán aquí y se actualizarán cada minuto.',
      showMonth: 'Ver todo el mes',
      resetFilters: 'Restablecer filtros',
      errorTitle: 'No se pudieron cargar los datos',
      errorDesc: 'Comprueba tu conexión e inténtalo de nuevo.',
      standingsLoading: 'Cargando tabla...'
    },
    footer: {
      source: 'Fuente: ESPN Football API',
      syncing: 'Sincronizando 6 ligas...',
      updated: 'Actualizado',
      syncError: 'Error de conexión'
    }
  }
};

function getCurrentYearMonth() {
  const now = new Date();
  return `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function shiftYearMonth(ym, deltaMonths) {
  const year = parseInt(ym.slice(0, 4), 10);
  const month = parseInt(ym.slice(4, 6), 10) - 1;
  const d = new Date(year, month + deltaMonths, 1);
  return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}`;
}

const VALID_LEAGUES = new Set(['all', ...LEAGUES.map(l => l.slug)]);
const VALID_GROUP_MODES = new Set(['status', 'date', 'league']);

const state = {
  lang: loadPref(STORAGE_KEYS.lang, 'vi', v => Boolean(LANGS[v])),
  tzId: loadPref(STORAGE_KEYS.tz, 'ict', v => TIMEZONES.some(t => t.id === v)),
  theme: loadPref(STORAGE_KEYS.theme, 'dark', v => v === 'dark' || v === 'light'),
  league: loadPref(STORAGE_KEYS.league, 'all', v => VALID_LEAGUES.has(v)),
  groupMode: loadPref(STORAGE_KEYS.groupMode, 'status', v => VALID_GROUP_MODES.has(v)),
  standingsLeague: 'eng.1',
  view: 'matches',
  activeMonth: getCurrentYearMonth(),
  timeframe: 'week',
  statusFilter: 'all',
  searchQuery: '',
  standingsQuery: '',
  monthCache: new Map(),
  standingsCache: new Map(),
  summaryCache: new Map(),
  matches: [],
  matchesLoading: true,
  matchesError: '',
  standingsLoading: false,
  standingsError: '',
  lastUpdated: null,
  activeMatchId: null,
  modalTab: 'events',
  eventsFilter: 'key',
  lineupTeamSide: 'home',
  lastFocusedEl: null
};

if (state.league !== 'all') {
  state.standingsLeague = state.league;
}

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

function getLeagueObj(slug) {
  return LEAGUES.find(l => l.slug === slug) || LEAGUES[0];
}

function getLeagueName(slug) {
  const lg = getLeagueObj(slug);
  return lg.names[state.lang] || lg.short;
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
  const weekdayIdx = shifted.getUTCDay();
  const hours = String(shifted.getUTCHours()).padStart(2, '0');
  const mins = String(shifted.getUTCMinutes()).padStart(2, '0');
  const t = getTexts();
  const weekdayName = (t.weekdays && t.weekdays[weekdayIdx]) || '';
  const dateDisplay = `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
  return {
    dateKey: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    dateDisplay,
    headingDisplay: weekdayName ? `${weekdayName}, ${dateDisplay}` : dateDisplay,
    timeDisplay: `${hours}:${mins}`,
    shortDate: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`
  };
}

function formatMonthLabel(ym) {
  const year = ym.slice(0, 4);
  const month = ym.slice(4, 6);
  return `${month}/${year}`;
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
    case 'chevLeft':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
    case 'chevRight':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>';
    case 'chevDown':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
    case 'sort':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v12m0 0-3-3m3 3 3-3"/><path d="M16 18V6m0 0-3 3m3-3 3 3"/></svg>';
    case 'pin':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>';
    case 'ball':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="12 7.5 15.8 10.3 14.3 14.7 9.7 14.7 8.2 10.3"/><path d="M12 3v4.5M20.6 9.2l-4.8 1.1M17.3 19.3l-3-4.6M6.7 19.3l3-4.6M3.4 9.2l4.8 1.1"/></svg>';
    case 'sub':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16V4m0 0-3 3m3-3 3 3"/><path d="M17 8v12m0 0 3-3m-3 3-3-3"/></svg>';
    case 'radio':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M16.24 7.76a6 6 0 0 1 0 8.48"/><path d="M7.76 16.24a6 6 0 0 1 0-8.48"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M4.93 19.07a10 10 0 0 1 0-14.14"/></svg>';
    case 'clock':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    case 'check':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.4 2.4 4.8-5.2"/></svg>';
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
    metaTheme.setAttribute('content', theme === 'light' ? '#F1F4F8' : '#070A0F');
  }
  const t = getTexts();
  const iconEl = document.getElementById('theme-icon');
  const labelEl = document.getElementById('theme-btn-label');
  if (iconEl) iconEl.innerHTML = iconSvg(theme === 'dark' ? 'sun' : 'moon');
  if (labelEl) labelEl.textContent = theme === 'dark' ? t.theme.light : t.theme.dark;
}

function parseMatchEvent(ev, leagueSlug) {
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
    leagueSlug,
    timestamp: ev.date ? new Date(ev.date).getTime() : 0,
    status,
    statusName,
    statusDesc: statusObj.description || '',
    period: Number(ev.status?.period) || 0,
    clockSeconds: Number(ev.status?.clock) || 0,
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
    venue: venueFull
  };
}

function computeLiveProgress(m) {
  const sn = (m.statusName || '').toUpperCase();
  if (sn.includes('HALFTIME') || m.shortDetail === 'HT') return 0.5;
  if (m.clockSeconds > 0) {
    const cap = m.period >= 3 ? 7200 : 5400;
    return Math.max(0.05, Math.min(1, m.clockSeconds / cap));
  }
  const parsedMin = parseInt(String(m.clock || '').replace(/[^0-9]/g, ''), 10);
  if (Number.isFinite(parsedMin) && parsedMin > 0) {
    return Math.max(0.05, Math.min(1, parsedMin / 90));
  }
  return 0.5;
}

function getLivePeriodLabel(m) {
  const t = getTexts();
  const sn = (m.statusName || '').toUpperCase();
  if (sn.includes('HALFTIME') || m.shortDetail === 'HT') return t.card.halftime;
  if (sn.includes('FIRST_HALF') || m.period === 1) return t.card.firstHalf;
  if (sn.includes('SECOND_HALF') || m.period === 2) return t.card.secondHalf;
  if (sn.includes('EXTRA') || m.period >= 3) return t.card.extraTime;
  return t.nav.live;
}

function formatUpcomingBadge(m, nowMs) {
  const t = getTexts();
  const diffMs = m.timestamp - nowMs;
  if (diffMs <= 0) return t.card.kickoffSoon;
  if (diffMs < 3600000) {
    const mins = Math.max(1, Math.round(diffMs / 60000));
    return t.card.inMin.replace('{m}', String(mins));
  }
  if (diffMs < 24 * 3600000) {
    const hours = Math.floor(diffMs / 3600000);
    const mins = Math.floor((diffMs % 3600000) / 60000);
    return mins > 0
      ? t.card.inHourMin.replace('{h}', String(hours)).replace('{m}', String(mins))
      : t.card.inHour.replace('{h}', String(hours));
  }
  const zoned = toZonedParts(m.timestamp);
  const tomorrowKey = toZonedParts(nowMs + 86400000).dateKey;
  if (zoned.dateKey === tomorrowKey) return t.tomorrowBadge;
  return zoned.shortDate;
}

function getFinishedOutcome(m) {
  if (m.status !== 'results') return { homeWin: false, awayWin: false };
  if (m.homeWinner || m.awayWinner) {
    return { homeWin: Boolean(m.homeWinner), awayWin: Boolean(m.awayWinner) };
  }
  const h = Number(m.homeScore);
  const a = Number(m.awayScore);
  if (Number.isFinite(h) && Number.isFinite(a) && h !== a) {
    return { homeWin: h > a, awayWin: a > h };
  }
  if (m.isPens && m.homeShootout !== null && m.awayShootout !== null) {
    const hp = Number(m.homeShootout);
    const ap = Number(m.awayShootout);
    if (Number.isFinite(hp) && Number.isFinite(ap) && hp !== ap) {
      return { homeWin: hp > ap, awayWin: ap > hp };
    }
  }
  return { homeWin: false, awayWin: false };
}

function classifyStandingsNote(desc, leagueSlug) {
  const text = (desc || '').toLowerCase();
  if (!text) return null;
  if (text.includes('qualifies for round of 16')) return { css: 'ucl', key: 'ucl_r16' };
  if (text.includes('playoffs - seeded')) return { css: 'uel', key: 'ucl_seed' };
  if (text.includes('playoffs - unseeded')) return { css: 'uecl', key: 'ucl_unseed' };
  if (text.includes('relegat') || text.includes('eliminated')) return { css: 'rel', key: 'rel' };
  if (text.includes('champions league') && !text.includes('qualifying')) return { css: 'ucl', key: 'ucl_group' };
  if (text.includes('europa league') || text.includes('champions league qualifying')) return { css: 'uel', key: 'uel' };
  if (text.includes('conference league')) return { css: 'uecl', key: 'uecl' };
  return leagueSlug === 'uefa.champions' ? { css: 'uel', key: 'uel' } : null;
}

function parseStandingsResponse(data, leagueSlug) {
  const group = data?.children?.[0];
  const entries = group?.standings?.entries || [];
  const zonesFound = new Map();

  const teams = entries.map(entry => {
    const getStatNum = abbr => {
      const found = entry.stats?.find(s => s.abbreviation === abbr);
      return found ? Number(found.value) || 0 : 0;
    };
    const zone = classifyStandingsNote(entry.note?.description, leagueSlug);
    if (zone && !zonesFound.has(zone.key)) {
      zonesFound.set(zone.key, zone.css);
    }

    return {
      id: String(entry.team?.id || ''),
      name: entry.team?.shortDisplayName || entry.team?.displayName || 'Club',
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
      zoneCss: zone ? zone.css : 'none'
    };
  });

  teams.sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf);
  return {
    name: group?.name || getLeagueName(leagueSlug),
    teams,
    zones: Array.from(zonesFound.entries()).map(([key, css]) => ({ key, css }))
  };
}

async function fetchJsonWithTimeout(url, timeoutMs = 12000) {
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    if (err && err.name === 'AbortError') {
      throw new Error('Request timeout');
    }
    throw err;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function fetchJsonResilient(paths, timeoutMs = 12000) {
  let lastErr = null;
  for (const path of paths) {
    for (const host of ESPN_HOSTS) {
      try {
        return await fetchJsonWithTimeout(`${host}${path}`, timeoutMs);
      } catch (err) {
        lastErr = err;
      }
    }
  }
  throw lastErr || new Error('Network error');
}

async function fetchMonthScoreboards(ym, bypassCache = false) {
  if (!bypassCache && state.monthCache.has(ym)) {
    state.matches = state.monthCache.get(ym);
    state.matchesError = '';
    return;
  }

  const isCurrentMonth = ym === getCurrentYearMonth();
  const merged = [];
  let succeeded = 0;
  let lastErrorMsg = '';

  // Stagger requests in pairs so mobile networks are not saturated with 6+ simultaneous large payloads
  const batchSize = 2;
  for (let i = 0; i < LEAGUES.length; i += batchSize) {
    const batch = LEAGUES.slice(i, i + batchSize);
    const results = await Promise.allSettled(
      batch.map(async lg => {
        const paths = isCurrentMonth
          ? [
              `/apis/site/v2/sports/soccer/${lg.slug}/scoreboard?dates=${ym}&limit=200`,
              `/apis/site/v2/sports/soccer/${lg.slug}/scoreboard`
            ]
          : [`/apis/site/v2/sports/soccer/${lg.slug}/scoreboard?dates=${ym}&limit=200`];

        const data = await fetchJsonResilient(paths, 12000);
        const liveLogo = data.leagues?.[0]?.logos?.[0]?.href;
        if (liveLogo) lg.logo = liveLogo;
        return (data.events || []).map(ev => parseMatchEvent(ev, lg.slug));
      })
    );

    for (const r of results) {
      if (r.status === 'fulfilled') {
        succeeded += 1;
        merged.push(...r.value);
      } else {
        lastErrorMsg = r.reason?.message || String(r.reason || 'Failed to fetch');
      }
    }

    if (succeeded > 0 && state.activeMonth === ym) {
      merged.sort((a, b) => a.timestamp - b.timestamp);
      state.matches = [...merged];
      state.matchesError = '';
      if (state.view !== 'standings') {
        updateHeaderAndChrome();
        renderAll();
      }
    }
  }

  if (succeeded === 0) {
    throw new Error(lastErrorMsg || 'All 6 league scoreboard requests failed');
  }

  merged.sort((a, b) => a.timestamp - b.timestamp);
  state.monthCache.set(ym, merged);
  if (state.activeMonth === ym) {
    state.matches = merged;
  }
}

async function ensureStandingsLoaded(slug, bypassCache = false) {
  if (!bypassCache && state.standingsCache.has(slug)) {
    state.standingsLoading = false;
    state.standingsError = '';
    if (state.view === 'standings') renderStandingsWorkspace(document.getElementById('workspace'));
    return;
  }

  state.standingsLoading = true;
  state.standingsError = '';
  if (state.view === 'standings') renderStandingsWorkspace(document.getElementById('workspace'));

  try {
    const data = await fetchJsonResilient([`/apis/v2/sports/soccer/${slug}/standings`], 12000);
    state.standingsCache.set(slug, parseStandingsResponse(data, slug));
    state.standingsLoading = false;
    state.standingsError = '';
    state.lastUpdated = new Date();
    updateHeaderAndChrome();
  } catch (err) {
    console.error(`Standings error (${slug}):`, err);
    state.standingsLoading = false;
    state.standingsError = err?.message || 'Failed to fetch';
  }

  if (state.view === 'standings') {
    renderStandingsWorkspace(document.getElementById('workspace'));
  }
}

async function loadInitialOrRefresh(isManual = false) {
  const t = getTexts();
  const syncEl = document.getElementById('footer-sync');
  if (syncEl) syncEl.textContent = t.footer.syncing;

  if (state.view === 'standings') {
    await ensureStandingsLoaded(state.standingsLeague, isManual);
    if (isManual && !state.standingsError) showToast(t.settings.refreshDone);
    // Refresh matches silently in background without blocking standings
    fetchMonthScoreboards(state.activeMonth, isManual).catch(() => {});
    return;
  }

  const wasInitial = state.matchesLoading;
  try {
    await fetchMonthScoreboards(state.activeMonth, isManual);

    if (wasInitial && state.activeMonth === getCurrentYearMonth()) {
      const weekCount = filterByTimeframe(getLeagueScopedMatches(), 'week').length;
      if (weekCount === 0) state.timeframe = 'month';
    }

    state.matchesLoading = false;
    state.matchesError = '';
    state.lastUpdated = new Date();
    updateHeaderAndChrome();
    renderAll();

    if (isManual) showToast(t.settings.refreshDone);
  } catch (err) {
    console.error('League sync error:', err);
    state.matchesLoading = false;
    state.matchesError = err?.message || 'Failed to fetch';
    if (syncEl) syncEl.textContent = t.footer.syncError;
    renderAll();
  }
}

async function switchMonth(delta) {
  const nextYm = shiftYearMonth(state.activeMonth, delta);
  state.activeMonth = nextYm;
  state.timeframe = nextYm === getCurrentYearMonth() ? 'week' : 'month';

  if (state.monthCache.has(nextYm)) {
    state.matches = state.monthCache.get(nextYm);
    state.matchesError = '';
    renderAll();
    return;
  }

  state.matchesLoading = true;
  state.matchesError = '';
  state.matches = [];
  renderAll();
  try {
    await fetchMonthScoreboards(nextYm, false);
    state.matchesLoading = false;
    state.matchesError = '';
  } catch (err) {
    console.error('Month switch error:', err);
    state.matchesLoading = false;
    state.matchesError = err?.message || 'Failed to fetch';
  }
  renderAll();
}

function updateHeaderAndChrome() {
  const t = getTexts();
  document.documentElement.lang = state.lang;

  const skipEl = document.getElementById('skip-link');
  if (skipEl) skipEl.textContent = t.skip;

  const subEl = document.getElementById('brand-sub');
  if (subEl) subEl.textContent = t.brandSub;

  document.getElementById('tab-matches').textContent = t.nav.matches;
  document.getElementById('tab-live-label').textContent = t.nav.live;
  document.getElementById('tab-standings').textContent = t.nav.standings;

  const currentLivePool = state.monthCache.get(getCurrentYearMonth()) || state.matches;
  const liveCount = currentLivePool.filter(m => m.status === 'live').length;
  const countEl = document.getElementById('nav-live-count');
  const dotEl = document.getElementById('nav-live-dot');
  if (countEl) {
    countEl.textContent = String(liveCount);
    countEl.hidden = liveCount === 0;
  }
  if (dotEl) dotEl.classList.toggle('is-live', liveCount > 0);

  const tablist = document.getElementById('main-tablist');
  if (tablist) {
    const activeIdx = state.view === 'live' ? '1' : (state.view === 'standings' ? '2' : '0');
    tablist.dataset.activeIdx = activeIdx;
  }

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

function renderLeagueBar() {
  const host = document.getElementById('league-bar');
  if (!host) return;
  const t = getTexts();
  const isStandings = state.view === 'standings';
  const activeSlug = isStandings ? state.standingsLeague : state.league;
  host.classList.toggle('is-standings', isStandings);

  host.innerHTML = `
    <div class="league-rail" role="tablist" aria-label="${escapeHtml(t.brandSub)}">
      ${!isStandings ? `
        <button type="button" role="tab" class="league-pill is-text-only ${activeSlug === 'all' ? 'is-active' : ''}" data-select-league="all" aria-selected="${activeSlug === 'all' ? 'true' : 'false'}">
          <span class="league-pill-text">${escapeHtml(t.allLeagues)}</span>
        </button>
      ` : ''}
      ${LEAGUES.map(lg => {
        const isActive = activeSlug === lg.slug;
        return `
          <button type="button" role="tab" class="league-pill ${isActive ? 'is-active' : ''}" data-select-league="${escapeHtml(lg.slug)}" aria-selected="${isActive ? 'true' : 'false'}">
            <span class="league-crest-box" aria-hidden="true">
              <img class="league-crest-img" src="${escapeHtml(lg.logo)}" alt="" loading="eager">
            </span>
            <span class="league-pill-text">${escapeHtml(lg.names[state.lang] || lg.short)}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;
}

function getLeagueScopedMatches() {
  if (state.league === 'all') return state.matches;
  return state.matches.filter(m => m.leagueSlug === state.league);
}

function filterByTimeframe(list, timeframe) {
  if (timeframe === 'month') return list;
  const todayKey = toZonedParts(Date.now()).dateKey;
  if (timeframe === 'today') {
    return list.filter(m => toZonedParts(m.timestamp).dateKey === todayKey);
  }
  if (timeframe === 'week') {
    const now = Date.now();
    const minTs = now - 3 * 86400000;
    const maxTs = now + 4 * 86400000;
    return list.filter(m => m.timestamp >= minTs && m.timestamp <= maxTs);
  }
  return list;
}

function pickSpotlightMatch(pool) {
  if (!pool || pool.length === 0) return null;

  const live = pool.find(m => m.status === 'live');
  if (live) return { match: live, mode: 'live' };

  const now = Date.now();
  const upcoming = pool.filter(m => m.status === 'upcoming' && m.timestamp >= now - 3600000);
  if (upcoming.length > 0) {
    upcoming.sort((a, b) => a.timestamp - b.timestamp);
    return { match: upcoming[0], mode: 'upcoming' };
  }

  const finished = pool.filter(m => m.status === 'results');
  if (finished.length > 0) {
    finished.sort((a, b) => b.timestamp - a.timestamp);
    return { match: finished[0], mode: 'recent' };
  }

  return { match: pool[0], mode: 'upcoming' };
}

function renderSpotlight() {
  const host = document.getElementById('spotlight-strip');
  if (!host) return;
  const t = getTexts();

  if (state.view === 'standings') {
    host.hidden = true;
    host.classList.remove('is-live-stage');
    host.innerHTML = '';
    return;
  }

  if (state.matchesLoading && state.matches.length === 0) {
    host.hidden = false;
    host.classList.remove('is-live-stage');
    host.innerHTML = '<div class="skeleton-line is-mid"></div>';
    return;
  }

  const leagueScoped = getLeagueScopedMatches();
  const tilePool = state.view === 'live'
    ? leagueScoped
    : filterByTimeframe(leagueScoped, state.timeframe);

  const pick = pickSpotlightMatch(tilePool.length > 0 ? tilePool : leagueScoped);
  if (!pick) {
    host.hidden = true;
    host.classList.remove('is-live-stage');
    host.innerHTML = '';
    return;
  }

  host.hidden = false;

  const { match: m, mode } = pick;
  host.classList.toggle('is-live-stage', mode === 'live');

  const nowMs = Date.now();
  const zoned = toZonedParts(m.timestamp);
  const lg = getLeagueObj(m.leagueSlug);
  const { homeWin, awayWin } = getFinishedOutcome(m);

  let pillHtml = escapeHtml(t.spotlight.recentMatch);
  let pillClass = '';
  if (mode === 'live') {
    const liveClock = m.clock ? ` ${m.clock}` : '';
    pillHtml = `<span class="live-pill-dot" aria-hidden="true"></span>${escapeHtml(t.spotlight.liveNow)}${escapeHtml(liveClock)}`;
    pillClass = 'is-live';
  } else if (mode === 'upcoming') {
    pillHtml = escapeHtml(t.spotlight.nextMatch);
    pillClass = 'is-upcoming';
  }

  let scoreMain = `${m.homeScore} – ${m.awayScore}`;
  let detailLabel = m.isAet ? t.card.aet : t.card.ft;
  let progressHtml = '';
  if (m.status === 'live') {
    detailLabel = getLivePeriodLabel(m);
    const pct = computeLiveProgress(m).toFixed(3);
    progressHtml = `<div class="live-progress-track" aria-hidden="true"><div class="live-progress-fill" style="transform:scaleX(${pct})"></div></div>`;
  } else if (m.status === 'upcoming') {
    scoreMain = zoned.timeDisplay;
    detailLabel = formatUpcomingBadge(m, nowMs);
  } else if (m.isPens && m.homeShootout !== null && m.awayShootout !== null) {
    detailLabel = `${m.homeShootout}–${m.awayShootout} ${t.card.penShort}`;
  }

  const liveCount = tilePool.filter(x => x.status === 'live').length;
  const upCount = tilePool.filter(x => x.status === 'upcoming').length;
  const doneCount = tilePool.filter(x => x.status === 'results').length;

  const isLiveTileActive = state.view === 'live' || (state.view === 'matches' && state.statusFilter === 'live');
  const isUpTileActive = state.view === 'matches' && state.statusFilter === 'upcoming';
  const isDoneTileActive = state.view === 'matches' && state.statusFilter === 'results';

  host.innerHTML = `
    <button type="button" class="stage-match-btn" data-open-match="${escapeHtml(m.id)}">
      <div class="stage-meta">
        <span class="stage-pill ${pillClass}">${pillHtml}</span>
        <span class="stage-league-tag">
          <span class="stage-league-mini" aria-hidden="true"><img src="${escapeHtml(lg.logo)}" alt=""></span>
          <span>${escapeHtml(getLeagueName(m.leagueSlug))}</span>
        </span>
        <span>${escapeHtml(zoned.dateDisplay)}</span>
        <span>${escapeHtml(m.venue || t.card.stadiumFallback)}</span>
      </div>
      <div class="stage-teams">
        <div class="stage-side is-home">
          <span class="stage-team-name ${homeWin ? 'is-winner' : ''}">${escapeHtml(m.homeName)}</span>
          <img class="stage-crest" src="${escapeHtml(m.homeLogo)}" alt="${escapeHtml(m.homeName)}" loading="eager">
        </div>
        <div class="stage-center">
          <span class="stage-score">${escapeHtml(scoreMain)}</span>
          <span class="stage-detail ${mode === 'live' ? 'is-live' : ''}">${escapeHtml(detailLabel)}</span>
          ${progressHtml}
        </div>
        <div class="stage-side is-away">
          <img class="stage-crest" src="${escapeHtml(m.awayLogo)}" alt="${escapeHtml(m.awayName)}" loading="eager">
          <span class="stage-team-name ${awayWin ? 'is-winner' : ''}">${escapeHtml(m.awayName)}</span>
        </div>
      </div>
    </button>
    <div class="status-tiles" role="group" aria-label="${escapeHtml(t.filters.statusAll)}">
      <button type="button" class="status-tile-btn is-live-tile ${liveCount > 0 ? 'has-live' : ''} ${isLiveTileActive ? 'is-active' : ''}" data-status-tile="live" aria-pressed="${isLiveTileActive ? 'true' : 'false'}">
        <span class="status-tile-val">${liveCount}</span>
        <span class="status-tile-lbl">${escapeHtml(t.spotlight.liveStat)}</span>
      </button>
      <button type="button" class="status-tile-btn is-up-tile ${isUpTileActive ? 'is-active' : ''}" data-status-tile="upcoming" aria-pressed="${isUpTileActive ? 'true' : 'false'}">
        <span class="status-tile-val">${upCount}</span>
        <span class="status-tile-lbl">${escapeHtml(t.spotlight.upcomingStat)}</span>
      </button>
      <button type="button" class="status-tile-btn ${isDoneTileActive ? 'is-active' : ''}" data-status-tile="results" aria-pressed="${isDoneTileActive ? 'true' : 'false'}">
        <span class="status-tile-val">${doneCount}</span>
        <span class="status-tile-lbl">${escapeHtml(t.spotlight.doneStat)}</span>
      </button>
    </div>
  `;
}

function renderToolbar() {
  const host = document.getElementById('toolbar-area');
  if (!host) return;
  const t = getTexts();

  if (state.view === 'standings') {
    host.hidden = true;
    host.innerHTML = '';
    return;
  }

  host.hidden = false;
  const hasSearch = state.searchQuery.trim().length > 0;
  const isCurrentMonth = state.activeMonth === getCurrentYearMonth();
  const timeframeChips = isCurrentMonth
    ? [
        { id: 'week', label: t.timeframe.week },
        { id: 'today', label: t.timeframe.today },
        { id: 'month', label: t.timeframe.month }
      ]
    : [{ id: 'month', label: t.timeframe.month }];

  const showStatus = state.view === 'matches';

  host.innerHTML = `
    <div class="control-panel">
      <div class="segmented-control ${timeframeChips.length === 1 ? 'is-single' : ''}" role="group" aria-label="Timeframe">
        ${timeframeChips.map(c => `
          <button type="button" class="seg-btn ${state.timeframe === c.id ? 'is-active' : ''}" data-timeframe-chip="${c.id}">
            ${escapeHtml(c.label)}
          </button>
        `).join('')}
      </div>

      <div class="control-pair ${showStatus ? '' : 'is-single-col'}">
        <div class="month-stepper">
          <button type="button" class="month-step-btn" id="prev-month-btn" aria-label="${escapeHtml(t.timeframe.prevMonth)}">${iconSvg('chevLeft')}</button>
          <span class="month-label">${escapeHtml(formatMonthLabel(state.activeMonth))}</span>
          <button type="button" class="month-step-btn" id="next-month-btn" aria-label="${escapeHtml(t.timeframe.nextMonth)}">${iconSvg('chevRight')}</button>
        </div>

        ${showStatus ? `
          <div class="select-wrap">
            <select class="filter-select" id="status-filter-select" aria-label="${escapeHtml(t.filters.statusAll)}">
              <option value="all" ${state.statusFilter === 'all' ? 'selected' : ''}>${escapeHtml(t.filters.statusAll)}</option>
              <option value="live" ${state.statusFilter === 'live' ? 'selected' : ''}>${escapeHtml(t.filters.statusLive)}</option>
              <option value="upcoming" ${state.statusFilter === 'upcoming' ? 'selected' : ''}>${escapeHtml(t.filters.statusUpcoming)}</option>
              <option value="results" ${state.statusFilter === 'results' ? 'selected' : ''}>${escapeHtml(t.filters.statusResults)}</option>
            </select>
            <span class="select-chevron" aria-hidden="true">${iconSvg('chevDown')}</span>
          </div>
        ` : ''}
      </div>

      <div class="search-row">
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
        ${showStatus ? `
          <div class="select-wrap group-mode-select">
            <select class="filter-select" id="group-mode-select" aria-label="${escapeHtml(t.filters.groupAria)}">
              <option value="status" ${state.groupMode === 'status' ? 'selected' : ''}>${escapeHtml(t.filters.groupStatus)}</option>
              <option value="date" ${state.groupMode === 'date' ? 'selected' : ''}>${escapeHtml(t.filters.groupDate)}</option>
              <option value="league" ${state.groupMode === 'league' ? 'selected' : ''}>${escapeHtml(t.filters.groupLeague)}</option>
            </select>
            <span class="select-chevron" aria-hidden="true">${iconSvg('chevDown')}</span>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function getFilteredMatches() {
  let list = getLeagueScopedMatches();

  if (state.view === 'live') {
    list = list.filter(m => m.status === 'live');
  } else {
    list = filterByTimeframe(list, state.timeframe);
    if (state.statusFilter !== 'all') {
      list = list.filter(m => m.status === state.statusFilter);
    }
  }

  const q = state.searchQuery.trim().toLowerCase();
  if (q) {
    list = list.filter(m =>
      m.homeName.toLowerCase().includes(q) ||
      m.awayName.toLowerCase().includes(q) ||
      m.homeAbbr.toLowerCase().includes(q) ||
      m.awayAbbr.toLowerCase().includes(q) ||
      m.venue.toLowerCase().includes(q) ||
      getLeagueName(m.leagueSlug).toLowerCase().includes(q)
    );
  }

  return [...list];
}

function renderMatchCard(m, nowMs = Date.now()) {
  const t = getTexts();
  const zoned = toZonedParts(m.timestamp);
  const lg = getLeagueObj(m.leagueSlug);
  const leagueLabel = getLeagueName(m.leagueSlug);

  let cardStateClass = 'is-upcoming';
  let badgeClass = 'is-up';
  let badgeHtml = escapeHtml(formatUpcomingBadge(m, nowMs));
  let homeCellClass = '';
  let awayCellClass = '';
  let centerHtml = '';

  if (m.status === 'live') {
    cardStateClass = 'is-live';
    badgeClass = 'is-live';
    badgeHtml = `<span class="live-pill-dot" aria-hidden="true"></span>${escapeHtml(m.clock || t.nav.live)}`;
    const pct = computeLiveProgress(m).toFixed(3);
    centerHtml = `
      <div class="score-board">
        <span class="score-num">${escapeHtml(m.homeScore)}</span>
        <span class="score-sep">–</span>
        <span class="score-num">${escapeHtml(m.awayScore)}</span>
      </div>
      <span class="score-sub is-live">${escapeHtml(getLivePeriodLabel(m))}</span>
      <div class="live-progress-track" aria-hidden="true">
        <div class="live-progress-fill" style="transform:scaleX(${pct})"></div>
      </div>
    `;
  } else if (m.status === 'results') {
    cardStateClass = 'is-finished';
    const { homeWin, awayWin } = getFinishedOutcome(m);
    if (homeWin) {
      homeCellClass = 'is-winner';
      awayCellClass = 'is-loser';
    } else if (awayWin) {
      homeCellClass = 'is-loser';
      awayCellClass = 'is-winner';
    }

    let scoreSub = zoned.timeDisplay;
    let subClass = '';
    if (m.isPens && m.homeShootout !== null && m.awayShootout !== null) {
      badgeClass = 'is-aet';
      badgeHtml = escapeHtml(t.card.pen);
      scoreSub = `${m.homeShootout}–${m.awayShootout} ${t.card.penShort}`;
      subClass = 'is-pen';
    } else if (m.isAet) {
      badgeClass = 'is-aet';
      badgeHtml = escapeHtml(t.card.aet);
      scoreSub = 'AET';
      subClass = 'is-pen';
    } else {
      badgeClass = 'is-done';
      badgeHtml = escapeHtml(t.card.ft);
    }

    centerHtml = `
      <div class="score-board">
        <span class="score-num ${awayWin ? 'is-loser' : ''}">${escapeHtml(m.homeScore)}</span>
        <span class="score-sep">–</span>
        <span class="score-num ${homeWin ? 'is-loser' : ''}">${escapeHtml(m.awayScore)}</span>
      </div>
      <span class="score-sub ${subClass}">${escapeHtml(scoreSub)}</span>
    `;
  } else {
    centerHtml = `
      <div class="kickoff-capsule">
        <span class="kickoff-clock">${escapeHtml(zoned.timeDisplay)}</span>
        <span class="kickoff-vs">VS</span>
      </div>
    `;
  }

  return `
    <button type="button" class="match-card ${cardStateClass}" data-open-match="${escapeHtml(m.id)}">
      <div class="match-card-head">
        <span class="league-tag">
          <span class="league-tag-icon" aria-hidden="true"><img src="${escapeHtml(lg.logo)}" alt="" loading="lazy"></span>
          <span class="league-tag-text">${escapeHtml(leagueLabel)}</span>
        </span>
        <span class="status-badge ${badgeClass}">${badgeHtml}</span>
      </div>
      <div class="match-body">
        <div class="team-cell ${homeCellClass}">
          <img class="team-crest" src="${escapeHtml(m.homeLogo)}" alt="${escapeHtml(m.homeName)}" loading="lazy">
          <span class="team-name">${escapeHtml(m.homeName)}</span>
        </div>
        <div class="score-cell">
          ${centerHtml}
        </div>
        <div class="team-cell ${awayCellClass}">
          <img class="team-crest" src="${escapeHtml(m.awayLogo)}" alt="${escapeHtml(m.awayName)}" loading="lazy">
          <span class="team-name">${escapeHtml(m.awayName)}</span>
        </div>
      </div>
      <div class="match-foot">
        <span class="venue-wrap">
          ${iconSvg('pin')}
          <span class="venue-text">${escapeHtml(m.venue || t.card.stadiumFallback)}</span>
        </span>
        <span class="card-chevron" aria-hidden="true">${iconSvg('chevRight')}</span>
      </div>
    </button>
  `;
}

function renderDateSubgroups(items, todayKey, tomorrowKey, nowMs, t) {
  const grouped = [];
  const bucketMap = new Map();
  for (const m of items) {
    const zoned = toZonedParts(m.timestamp);
    let bucket = bucketMap.get(zoned.dateKey);
    if (!bucket) {
      bucket = {
        dateKey: zoned.dateKey,
        headingDisplay: zoned.headingDisplay,
        isToday: zoned.dateKey === todayKey,
        isTomorrow: zoned.dateKey === tomorrowKey,
        items: []
      };
      bucketMap.set(zoned.dateKey, bucket);
      grouped.push(bucket);
    }
    bucket.items.push(m);
  }

  return grouped.map(group => `
    <div class="date-section">
      <div class="date-heading-row">
        <div class="date-heading-left">
          <h3 class="date-heading">${escapeHtml(group.headingDisplay)}</h3>
          ${group.isToday ? `<span class="today-badge">${escapeHtml(t.todayBadge)}</span>` : ''}
          ${!group.isToday && group.isTomorrow ? `<span class="tomorrow-badge">${escapeHtml(t.tomorrowBadge)}</span>` : ''}
        </div>
        <span class="date-count">${group.items.length} ${escapeHtml(t.filters.matchesCount)}</span>
      </div>
      <div class="matches-grid">
        ${group.items.map(item => renderMatchCard(item, nowMs)).join('')}
      </div>
    </div>
  `).join('');
}

function renderMatchesWorkspace(workspace) {
  if (!workspace) return;
  const t = getTexts();

  if (state.matchesLoading && state.matches.length === 0) {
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

  if (state.matchesError && state.matches.length === 0) {
    workspace.innerHTML = `
      <div class="state-panel">
        <div class="state-icon" aria-hidden="true">${iconSvg('empty')}</div>
        <h2 class="state-title">${escapeHtml(t.states.errorTitle)}</h2>
        <p class="state-desc">${escapeHtml(t.states.errorDesc)}</p>
        <code class="state-error-detail">${escapeHtml(state.matchesError)}</code>
        <button type="button" class="action-btn" id="retry-fetch-btn">${escapeHtml(t.modal.retry)}</button>
      </div>
    `;
    return;
  }

  const list = getFilteredMatches();

  if (list.length === 0) {
    const isLiveView = state.view === 'live';
    const canExpandMonth = !isLiveView && state.timeframe !== 'month' && !state.searchQuery.trim() && state.statusFilter === 'all';
    workspace.innerHTML = `
      <div class="state-panel">
        <div class="state-icon" aria-hidden="true">${iconSvg('empty')}</div>
        <h2 class="state-title">${escapeHtml(isLiveView ? t.states.noLiveTitle : t.states.noMatchesTitle)}</h2>
        <p class="state-desc">${escapeHtml(isLiveView ? t.states.noLiveDesc : t.states.noMatchesDesc)}</p>
        ${canExpandMonth
          ? `<button type="button" class="action-btn" id="expand-month-btn">${escapeHtml(t.states.showMonth)}</button>`
          : `<button type="button" class="action-btn" id="reset-filters-btn">${escapeHtml(t.states.resetFilters)}</button>`}
      </div>
    `;
    return;
  }

  const nowMs = Date.now();
  const todayKey = toZonedParts(nowMs).dateKey;
  const tomorrowKey = toZonedParts(nowMs + 86400000).dateKey;

  if (state.view === 'live') {
    const sortedLive = [...list].sort((a, b) => a.timestamp - b.timestamp);
    workspace.innerHTML = `
      <div class="matches-feed">
        <section class="status-zone">
          <div class="zone-header is-live-zone">
            <div class="zone-title-wrap">
              <span class="zone-icon" aria-hidden="true">${iconSvg('radio')}</span>
              <h2 class="zone-heading">${escapeHtml(t.zones.live)}</h2>
            </div>
            <span class="zone-count-pill">${sortedLive.length} ${escapeHtml(t.filters.matchesCount)}</span>
          </div>
          <div class="matches-grid">
            ${sortedLive.map(m => renderMatchCard(m, nowMs)).join('')}
          </div>
        </section>
      </div>
    `;
    return;
  }

  if (state.groupMode === 'date') {
    const activeOrFuture = list.filter(m => m.status !== 'results' || toZonedParts(m.timestamp).dateKey >= todayKey);
    const past = list.filter(m => m.status === 'results' && toZonedParts(m.timestamp).dateKey < todayKey);
    activeOrFuture.sort((a, b) => a.timestamp - b.timestamp);
    past.sort((a, b) => b.timestamp - a.timestamp);
    const ordered = state.activeMonth === getCurrentYearMonth()
      ? [...activeOrFuture, ...past]
      : [...list].sort((a, b) => a.timestamp - b.timestamp);

    workspace.innerHTML = `
      <div class="matches-feed">
        ${renderDateSubgroups(ordered, todayKey, tomorrowKey, nowMs, t)}
      </div>
    `;
    return;
  }

  if (state.groupMode === 'league') {
    const statusWeight = s => (s === 'live' ? 0 : (s === 'upcoming' ? 1 : 2));
    const sections = LEAGUES.map(lg => {
      const items = list.filter(m => m.leagueSlug === lg.slug);
      if (items.length === 0) return '';
      items.sort((a, b) => {
        const w = statusWeight(a.status) - statusWeight(b.status);
        if (w !== 0) return w;
        if (a.status === 'results') return b.timestamp - a.timestamp;
        return a.timestamp - b.timestamp;
      });
      const hasLive = items.some(m => m.status === 'live');
      return `
        <section class="status-zone">
          <div class="zone-header ${hasLive ? 'is-live-zone' : ''}">
            <div class="zone-title-wrap">
              <span class="league-crest-box" aria-hidden="true"><img class="league-crest-img" src="${escapeHtml(lg.logo)}" alt="" loading="eager"></span>
              <h2 class="zone-heading">${escapeHtml(getLeagueName(lg.slug))}</h2>
            </div>
            <span class="zone-count-pill">${items.length} ${escapeHtml(t.filters.matchesCount)}</span>
          </div>
          <div class="matches-grid">
            ${items.map(m => renderMatchCard(m, nowMs)).join('')}
          </div>
        </section>
      `;
    }).filter(Boolean).join('');

    workspace.innerHTML = `<div class="matches-feed">${sections}</div>`;
    return;
  }

  // Default Smart Status Zones: Live -> Upcoming (Soonest First) -> Finished (Newest First)
  const liveList = list.filter(m => m.status === 'live').sort((a, b) => a.timestamp - b.timestamp);
  const upcomingList = list.filter(m => m.status === 'upcoming').sort((a, b) => a.timestamp - b.timestamp);
  const finishedList = list.filter(m => m.status === 'results').sort((a, b) => b.timestamp - a.timestamp);

  const zonesHtml = [];

  if (liveList.length > 0) {
    zonesHtml.push(`
      <section class="status-zone">
        <div class="zone-header is-live-zone">
          <div class="zone-title-wrap">
            <span class="zone-icon" aria-hidden="true">${iconSvg('radio')}</span>
            <h2 class="zone-heading">${escapeHtml(t.zones.live)}</h2>
          </div>
          <span class="zone-count-pill">${liveList.length} ${escapeHtml(t.filters.matchesCount)}</span>
        </div>
        <div class="matches-grid">
          ${liveList.map(m => renderMatchCard(m, nowMs)).join('')}
        </div>
      </section>
    `);
  }

  if (upcomingList.length > 0) {
    zonesHtml.push(`
      <section class="status-zone">
        <div class="zone-header is-up-zone">
          <div class="zone-title-wrap">
            <span class="zone-icon" aria-hidden="true">${iconSvg('clock')}</span>
            <h2 class="zone-heading">${escapeHtml(t.zones.upcoming)}</h2>
          </div>
          <span class="zone-count-pill">${upcomingList.length} ${escapeHtml(t.filters.matchesCount)}</span>
        </div>
        <div class="zone-subgroups">
          ${renderDateSubgroups(upcomingList, todayKey, tomorrowKey, nowMs, t)}
        </div>
      </section>
    `);
  }

  if (finishedList.length > 0) {
    zonesHtml.push(`
      <section class="status-zone">
        <div class="zone-header">
          <div class="zone-title-wrap">
            <span class="zone-icon" aria-hidden="true">${iconSvg('check')}</span>
            <h2 class="zone-heading">${escapeHtml(t.zones.results)}</h2>
          </div>
          <span class="zone-count-pill">${finishedList.length} ${escapeHtml(t.filters.matchesCount)}</span>
        </div>
        <div class="zone-subgroups">
          ${renderDateSubgroups(finishedList, todayKey, tomorrowKey, nowMs, t)}
        </div>
      </section>
    `);
  }

  workspace.innerHTML = `<div class="matches-feed">${zonesHtml.join('')}</div>`;
}

function buildStandingsRowsHtml(tableData) {
  const q = state.standingsQuery.trim().toLowerCase();
  const rowsWithRank = tableData.teams
    .map((team, idx) => ({ team, rank: idx + 1 }))
    .filter(({ team }) => !q || team.name.toLowerCase().includes(q) || team.abbr.toLowerCase().includes(q));

  const html = rowsWithRank.map(({ team, rank }) => {
    const rankClass = team.zoneCss !== 'none' ? `is-${team.zoneCss}` : '';
    const gdStr = team.gd > 0 ? `+${team.gd}` : String(team.gd);
    const gdClass = team.gd > 0 ? 'gd-pos' : (team.gd < 0 ? 'gd-neg' : '');
    return `
      <tr>
        <td>
          <div class="team-row-cell">
            <span class="rank-pill ${rankClass}">${rank}</span>
            <img class="std-crest" src="${escapeHtml(team.logo)}" alt="${escapeHtml(team.name)}" loading="lazy">
            <span class="std-team-name">${escapeHtml(team.name)}</span>
          </div>
        </td>
        <td>${team.gp}</td>
        <td>${team.w}</td>
        <td>${team.d}</td>
        <td>${team.l}</td>
        <td class="col-gf-ga">${team.gf}</td>
        <td class="col-gf-ga">${team.ga}</td>
        <td class="${gdClass}">${escapeHtml(gdStr)}</td>
        <td class="std-pts">${team.pts}</td>
      </tr>
    `;
  }).join('');

  return { html, count: rowsWithRank.length };
}

function renderStandingsWorkspace(workspace) {
  if (!workspace) return;
  const t = getTexts();
  const slug = state.standingsLeague;
  const lg = getLeagueObj(slug);
  const tableData = state.standingsCache.get(slug);

  if (!tableData && state.standingsLoading) {
    workspace.innerHTML = `
      <div class="standings-shell">
        <div class="skeleton-card">
          <div class="skeleton-line is-short"></div>
          <div class="skeleton-line is-mid"></div>
          <div class="skeleton-line"></div>
        </div>
      </div>
    `;
    return;
  }

  if (!tableData && state.standingsError) {
    workspace.innerHTML = `
      <div class="standings-shell">
        <div class="state-panel">
          <div class="state-icon" aria-hidden="true">${iconSvg('empty')}</div>
          <h2 class="state-title">${escapeHtml(t.states.errorTitle)}</h2>
          <p class="state-desc">${escapeHtml(t.states.errorDesc)}</p>
          <code class="state-error-detail">${escapeHtml(state.standingsError)}</code>
          <button type="button" class="action-btn" id="retry-standings-btn">${escapeHtml(t.modal.retry)}</button>
        </div>
      </div>
    `;
    return;
  }

  if (!tableData) {
    workspace.innerHTML = `
      <div class="standings-shell">
        <div class="state-panel">
          <div class="state-icon" aria-hidden="true">${iconSvg('empty')}</div>
          <h2 class="state-title">${escapeHtml(t.states.standingsLoading)}</h2>
        </div>
      </div>
    `;
    return;
  }

  const { html: rowsHtml, count } = buildStandingsRowsHtml(tableData);
  const hasSearch = state.standingsQuery.trim().length > 0;

  workspace.innerHTML = `
    <div class="standings-shell">
      ${tableData.zones.length > 0 ? `
        <div class="standings-legend">
          ${tableData.zones.map(z => `
            <span class="legend-item">
              <span class="legend-swatch is-${z.css}"></span>
              <span>${escapeHtml(t.standings.zones[z.key] || z.key)}</span>
            </span>
          `).join('')}
        </div>
      ` : ''}
      <article class="standings-card">
        <div class="standings-head">
          <div class="standings-title-wrap">
            <span class="league-crest-box" aria-hidden="true"><img class="league-crest-img" src="${escapeHtml(lg.logo)}" alt=""></span>
            <h2 class="standings-title">${escapeHtml(getLeagueName(slug))}</h2>
            <span class="standings-count" id="standings-count">${count} ${escapeHtml(t.filters.teamsCount)}</span>
          </div>
          <div class="standings-head-right">
            <div class="search-wrap">
              <span class="search-icon" aria-hidden="true">${iconSvg('search')}</span>
              <input
                type="search"
                class="search-input"
                id="standings-search-input"
                value="${escapeHtml(state.standingsQuery)}"
                placeholder="${escapeHtml(t.filters.teamSearchPlaceholder)}"
                aria-label="${escapeHtml(t.filters.teamSearchPlaceholder)}"
              >
              <button type="button" class="search-clear" id="clear-standings-search-btn" aria-label="${escapeHtml(t.filters.clearSearch)}" ${hasSearch ? '' : 'hidden'}>${iconSvg('close')}</button>
            </div>
          </div>
        </div>
        <table class="std-table">
          <thead>
            <tr>
              <th scope="col">${escapeHtml(t.standings.team)}</th>
              <th scope="col">${escapeHtml(t.standings.p)}</th>
              <th scope="col">${escapeHtml(t.standings.w)}</th>
              <th scope="col">${escapeHtml(t.standings.d)}</th>
              <th scope="col">${escapeHtml(t.standings.l)}</th>
              <th scope="col" class="col-gf-ga">${escapeHtml(t.standings.gf)}</th>
              <th scope="col" class="col-gf-ga">${escapeHtml(t.standings.ga)}</th>
              <th scope="col">${escapeHtml(t.standings.gd)}</th>
              <th scope="col">${escapeHtml(t.standings.pts)}</th>
            </tr>
          </thead>
          <tbody id="standings-tbody">
            ${rowsHtml}
          </tbody>
        </table>
      </article>
    </div>
  `;
}

function renderBackdropMarquee() {
  const wall = document.getElementById('bg-marquee-wall');
  if (!wall || wall.dataset.ready === '1') return;
  wall.dataset.ready = '1';

  const rowConfigs = [
    { dir: 'is-left', dur: '56s', shift: 0, offset: false },
    { dir: 'is-right', dur: '64s', shift: 2, offset: true },
    { dir: 'is-left', dur: '72s', shift: 4, offset: false },
    { dir: 'is-right', dur: '60s', shift: 1, offset: true },
    { dir: 'is-left', dur: '68s', shift: 3, offset: false }
  ];

  const rowsHtml = rowConfigs.map(cfg => {
    const rotated = LEAGUES.map((_, i) => LEAGUES[(i + cfg.shift) % LEAGUES.length]);
    const repeated = [...rotated, ...rotated, ...rotated];
    const itemsHtml = repeated.map(lg => `
      <div class="bg-crest-tile" data-bg-league="${escapeHtml(lg.slug)}">
        <img src="${escapeHtml(lg.logo)}" alt="" loading="eager" decoding="async">
      </div>
    `).join('');

    return `
      <div class="bg-marquee-row ${cfg.offset ? 'is-offset' : ''}">
        <div class="bg-marquee-track ${cfg.dir}" style="--row-dur:${cfg.dur}">
          <div class="bg-marquee-group">${itemsHtml}</div>
          <div class="bg-marquee-group" aria-hidden="true">${itemsHtml}</div>
        </div>
      </div>
    `;
  }).join('');

  wall.innerHTML = rowsHtml;
}

function syncBackdropLeague() {
  const wall = document.getElementById('bg-marquee-wall');
  const activeSlug = state.view === 'standings' ? state.standingsLeague : state.league;
  const hasFocus = activeSlug !== 'all';
  if (wall) wall.classList.toggle('has-focus', hasFocus);
  document.querySelectorAll('.bg-crest-tile').forEach(tile => {
    tile.classList.toggle('is-focused', hasFocus && tile.dataset.bgLeague === activeSlug);
  });
}

function renderAll() {
  renderLeagueBar();
  syncBackdropLeague();
  renderSpotlight();
  renderToolbar();

  const workspace = document.getElementById('workspace');
  if (!workspace) return;

  if (state.view === 'standings') renderStandingsWorkspace(workspace);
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
      if (secondaryPlayer) subLine = `${t.modal.subOut}: ${secondaryPlayer}`;
    } else {
      badgeClass = 'is-goal';
      if (typeLower.includes('own')) eventLabel = t.modal.ownGoal;
      else if (typeLower.includes('penalty')) eventLabel = t.modal.penalty;
      if (secondaryPlayer) subLine = `${t.modal.assist}: ${secondaryPlayer}`;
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
      <div class="segmented-control" role="group">
        <button type="button" class="seg-btn ${state.eventsFilter === 'key' ? 'is-active' : ''}" data-events-filter="key">${escapeHtml(t.modal.keyEventsOnly)}</button>
        <button type="button" class="seg-btn ${state.eventsFilter === 'all' ? 'is-active' : ''}" data-events-filter="all">${escapeHtml(t.modal.allEvents)}</button>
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

function jerseySafe(val) {
  return val === undefined || val === null || val === '' ? '-' : String(val);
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
          ${rosterObj.formation ? `<span class="formation-pill">${escapeHtml(rosterObj.formation)}</span>` : ''}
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
  const lg = getLeagueObj(match.leagueSlug);
  const backdrop = document.getElementById('modal-match');
  const panel = document.getElementById('modal-match-panel');
  const zoned = toZonedParts(match.timestamp);

  const scoreText = match.status === 'upcoming' ? zoned.timeDisplay : `${match.homeScore} – ${match.awayScore}`;
  let subText = formatUpcomingBadge(match, Date.now());
  let modalProgressHtml = '';
  if (match.status === 'live') {
    const periodLbl = getLivePeriodLabel(match);
    subText = match.clock ? `${match.clock} ${periodLbl}` : periodLbl;
    const pct = computeLiveProgress(match).toFixed(3);
    modalProgressHtml = `<div class="live-progress-track" aria-hidden="true"><div class="live-progress-fill" style="transform:scaleX(${pct})"></div></div>`;
  } else if (match.status === 'results') {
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
        <div class="modal-heading-group">
          <span class="league-crest-box" aria-hidden="true"><img class="league-crest-img" src="${escapeHtml(lg.logo)}" alt=""></span>
          <h2 class="modal-heading" id="modal-match-title">${escapeHtml(getLeagueName(match.leagueSlug))}</h2>
        </div>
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
            ${modalProgressHtml}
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

  const cacheKey = `${match.leagueSlug}:${matchId}`;
  if (state.summaryCache.has(cacheKey)) {
    renderMatchModalBody(state.summaryCache.get(cacheKey), match);
    return;
  }

  try {
    const summary = await fetchJsonResilient([
      `/apis/site/v2/sports/soccer/${encodeURIComponent(match.leagueSlug)}/summary?event=${encodeURIComponent(matchId)}`
    ], 12000);
    state.summaryCache.set(cacheKey, summary);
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
            <code class="state-error-detail">${escapeHtml(err?.message || 'Network error')}</code>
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
    if (state.view === 'standings' && state.league !== 'all') {
      state.standingsLeague = state.league;
    }
    updateHeaderAndChrome();
    renderAll();
    if (state.view === 'standings') {
      ensureStandingsLoaded(state.standingsLeague, false);
    } else if (state.matches.length === 0 && !state.matchesLoading) {
      state.matchesLoading = true;
      state.matchesError = '';
      renderAll();
      loadInitialOrRefresh(false);
    }
  });

  document.getElementById('brand-home')?.addEventListener('click', e => {
    e.preventDefault();
    state.view = 'matches';
    state.league = 'all';
    state.activeMonth = getCurrentYearMonth();
    state.timeframe = 'week';
    state.statusFilter = 'all';
    state.searchQuery = '';
    savePref(STORAGE_KEYS.league, 'all');
    state.matches = state.monthCache.get(state.activeMonth) || state.matches;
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
    await loadInitialOrRefresh(true);
    setTimeout(() => glyph?.classList.remove('is-spinning'), 450);
  });

  document.addEventListener('click', e => {
    const leagueBtn = e.target.closest('[data-select-league]');
    if (leagueBtn) {
      const slug = leagueBtn.dataset.selectLeague;
      if (state.view === 'standings') {
        state.standingsLeague = slug;
        state.league = slug;
        savePref(STORAGE_KEYS.league, slug);
        renderAll();
        ensureStandingsLoaded(slug, false);
      } else {
        state.league = slug;
        if (slug !== 'all') state.standingsLeague = slug;
        savePref(STORAGE_KEYS.league, slug);
        renderAll();
      }
      return;
    }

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

    const statusTileBtn = e.target.closest('[data-status-tile]');
    if (statusTileBtn) {
      const target = statusTileBtn.dataset.statusTile;
      if (state.view === 'live') {
        if (target !== 'live') {
          state.view = 'matches';
          state.statusFilter = target;
          updateHeaderAndChrome();
          renderAll();
        }
      } else {
        state.statusFilter = state.statusFilter === target ? 'all' : target;
        renderSpotlight();
        renderToolbar();
        renderMatchesWorkspace(document.getElementById('workspace'));
      }
      return;
    }

    const timeframeBtn = e.target.closest('[data-timeframe-chip]');
    if (timeframeBtn) {
      state.timeframe = timeframeBtn.dataset.timeframeChip;
      renderSpotlight();
      renderToolbar();
      renderMatchesWorkspace(document.getElementById('workspace'));
      return;
    }

    if (e.target.closest('#prev-month-btn')) {
      switchMonth(-1);
      return;
    }

    if (e.target.closest('#next-month-btn')) {
      switchMonth(1);
      return;
    }

    if (e.target.closest('#clear-search-btn')) {
      state.searchQuery = '';
      renderToolbar();
      renderMatchesWorkspace(document.getElementById('workspace'));
      document.getElementById('match-search-input')?.focus();
      return;
    }

    if (e.target.closest('#clear-standings-search-btn')) {
      state.standingsQuery = '';
      const input = document.getElementById('standings-search-input');
      if (input) {
        input.value = '';
        input.focus();
      }
      const clearBtn = document.getElementById('clear-standings-search-btn');
      if (clearBtn) clearBtn.hidden = true;
      const tableData = state.standingsCache.get(state.standingsLeague);
      if (tableData) {
        const { html, count } = buildStandingsRowsHtml(tableData);
        const tbody = document.getElementById('standings-tbody');
        const countEl = document.getElementById('standings-count');
        if (tbody) tbody.innerHTML = html;
        if (countEl) countEl.textContent = `${count} ${getTexts().filters.teamsCount}`;
      }
      return;
    }

    if (e.target.closest('#expand-month-btn')) {
      state.timeframe = 'month';
      renderSpotlight();
      renderToolbar();
      renderMatchesWorkspace(document.getElementById('workspace'));
      return;
    }

    if (e.target.closest('#reset-filters-btn')) {
      state.view = 'matches';
      state.league = 'all';
      state.timeframe = 'month';
      state.statusFilter = 'all';
      state.searchQuery = '';
      savePref(STORAGE_KEYS.league, 'all');
      updateHeaderAndChrome();
      renderAll();
      return;
    }

    if (e.target.closest('#retry-fetch-btn')) {
      state.matchesLoading = true;
      state.matchesError = '';
      renderAll();
      loadInitialOrRefresh(true);
      return;
    }

    if (e.target.closest('#retry-standings-btn')) {
      ensureStandingsLoaded(state.standingsLeague, true);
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
      const summary = state.summaryCache.get(`${match?.leagueSlug}:${state.activeMatchId}`);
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
      const summary = state.summaryCache.get(`${match?.leagueSlug}:${state.activeMatchId}`);
      if (match && summary) renderMatchModalBody(summary, match);
      return;
    }

    const lineupSideBtn = e.target.closest('[data-lineup-side]');
    if (lineupSideBtn && state.activeMatchId) {
      state.lineupTeamSide = lineupSideBtn.dataset.lineupSide;
      const match = state.matches.find(m => m.id === state.activeMatchId);
      const summary = state.summaryCache.get(`${match?.leagueSlug}:${state.activeMatchId}`);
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
    } else if (e.target.id === 'standings-search-input') {
      state.standingsQuery = e.target.value;
      const clearBtn = document.getElementById('clear-standings-search-btn');
      if (clearBtn) clearBtn.hidden = state.standingsQuery.trim().length === 0;
      const tableData = state.standingsCache.get(state.standingsLeague);
      if (tableData) {
        const { html, count } = buildStandingsRowsHtml(tableData);
        const tbody = document.getElementById('standings-tbody');
        const countEl = document.getElementById('standings-count');
        if (tbody) tbody.innerHTML = html;
        if (countEl) countEl.textContent = `${count} ${getTexts().filters.teamsCount}`;
      }
    }
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'status-filter-select') {
      state.statusFilter = e.target.value;
      renderSpotlight();
      renderMatchesWorkspace(document.getElementById('workspace'));
    } else if (e.target.id === 'group-mode-select') {
      state.groupMode = e.target.value;
      savePref(STORAGE_KEYS.groupMode, state.groupMode);
      renderMatchesWorkspace(document.getElementById('workspace'));
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModals();
  });

  document.addEventListener('visibilitychange', () => {
    document.getElementById('stadium-backdrop')?.classList.toggle('is-paused', document.hidden);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);
  renderBackdropMarquee();
  updateHeaderAndChrome();
  bindEvents();
  renderAll();
  loadInitialOrRefresh(false);
  setInterval(() => loadInitialOrRefresh(false), 60000);
});
