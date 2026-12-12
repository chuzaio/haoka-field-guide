const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const IS_EN = (document.documentElement.lang || '').toLowerCase().startsWith('en');
const DATA_FILE = IS_EN ? 'data.en.json' : 'data.json';
const CONTINENTS = IS_EN
  ? ['Asia', 'Americas', 'Europe', 'Africa', 'Oceania']
  : ['亚洲', '美洲', '欧洲', '非洲', '大洋洲'];
const ALL_MODES = IS_EN ? ['eSIM', 'Physical SIM'] : ['eSIM', '实体 SIM'];

const T = IS_EN ? {
  fxSource: '2026-12-12 Static Reference Rates (Built-in)',
  fxTitle: src => `Estimated using ${src}, for reference only`,
  fxSummaryPrefix: 'Est. ~',
  fxToggleOn: 'USD Est.: ON',
  fxToggleOff: 'USD Est.: OFF',
  fxModalStatus: src => `Baseline: <strong>${esc(src)}</strong> · Covers 77 currencies (zero external requests)`,
  fxModalDisclaimer: 'This is a 100% static site. Currency estimates are computed locally in your browser using built-in reference rates with zero external API calls. Dollar and yen symbols are automatically disambiguated by country (USD, HKD, TWD, MOP, SGD, AUD, CAD, NZD, MXN, BRL, CLP, COP, FJD, JPY). Figures are for rough comparison only; actual charges follow your card issuer or payment gateway.',
  modeNoInfo: 'No info',
  modeNoRef: 'No verified reference info yet',
  modeVerified: m => `${m} (Verified)`,
  modeUnavail: (m, r) => `${m} (${r})`,
  modeJoin: ' / ',
  statusReviewedPartial: 'Reviewed · Partial TBD',
  statusPartial: 'Needs Review',
  statusConditional: 'Conditional Number',
  statusVerified: 'Official Sources',
  quickLabel: 'Quick Focus:',
  allCountries: 'All Countries',
  allContinents: 'All Regions',
  sidebarDirectory: 'List',
  sidebarEmpty: 'No matching countries under current filters',
  mobAll: n => `All (${n})`,
  hostNetPrefix: 'Network: ',
  priceLabel: 'Price (Local)',
  validityLabel: 'Validity',
  keepHead: 'Key Keep-Number Rule',
  keepCount: n => `${n} ${n === 1 ? 'rule' : 'rules'}`,
  cardMeta: (checked, n) => `Checked ${checked} · ${n} ${n === 1 ? 'source' : 'sources'}`,
  comparedBtn: '✓ Added',
  compareBtn: '+ Compare',
  detailStepsBtn: 'Details & Setup →',
  thCountryProd: 'Country / Product',
  thModes: 'Card Format',
  thPrice: 'Local Price',
  thKeep: 'Key Keep-Number Rule',
  thStatus: 'Status',
  thOps: 'Actions',
  tableDetailBtn: 'Details →',
  resultStatus: (c, ct, r, rt) => `Showing ${c} / ${ct} countries · ${r} / ${rt} profiles`,
  focusBanner: (name, r, t) => `Focused on: ${name} (showing ${r} of ${t} profiles)`,
  emptyTitle: 'No matching entries found',
  emptyDesc: 'Try another country, carrier, or fewer filters. Omission here does not mean no local service exists.',
  emptyReset: 'Reset All Filters',
  countPill: (cur, tot) => `${cur}${tot !== cur ? ` / ${tot}` : ''} ${cur === 1 ? 'profile' : 'profiles'}`,
  countrySub: cont => `${cont} · Organized by carrier`,
  fallbackStep: 'This card format is not verified; no reference activation steps available.',
  drawerModesLabel: 'Card Formats (eSIM / Physical SIM)',
  drawerNumberLabel: 'Phone Number & Features',
  drawerPriceLabel: 'Plan Price (Local Currency)',
  drawerValidityLabel: 'Validity Period',
  drawerNetworkLabel: 'Host Network',
  drawerIncludesLabel: 'Main Allowances',
  drawerKeepTitle: 'Full Keep-Number Rules',
  drawerStepsTitle: 'Activation Steps (Both Formats)',
  drawerReviewAria: 'Review notes',
  drawerReviewHead: d => `Verification Notes · ${d}`,
  drawerReviewPending: 'Still to confirm: ',
  drawerReviewJoin: '; ',
  drawerNotesTitle: 'Important Notes',
  drawerSourcesTitle: d => `Official Sources (Checked ${d} · Specific to this product)`,
  compareCount: n => `${n}/3 Selected`,
  removeCompareAria: 'Remove from comparison',
  cmpFields: [
    'Country / Region', 'Card Formats', 'Verification Status', 'Number & Features',
    'Local Price', 'Validity', 'Key Keep-Number Rule', 'Host Network',
    'Main Allowances', 'Carrier Type', 'Official Sources'
  ],
  cmpHeader: 'Attribute',
  cmpSources: (n, d) => `${n} ${n === 1 ? 'source' : 'sources'} (Checked ${d})`,
  retTags: ['', 'Top-Up Renewal', 'Active Usage', 'Monthly Plan', 'Tourist Limit'],
  retAllTag: 'All Types',
  retEmpty: 'No matching keep-number rules found',
  tipsShow: 'Show 3 principles',
  tipsHide: 'Hide',
  copied: 'Copied ✓',
  urlUpdated: 'URL updated',
  copyLink: 'Copy Link',
  csvHeaders: [
    'Region', 'Country / Territory', 'Carrier / Product', 'Card Formats', 'Number & Features',
    'Carrier Type', 'Host Network', 'Price (Local)', 'Validity', 'Allowances',
    'Keep-Number Rules', 'Activation Steps', 'Notes', 'Status', 'Number Capability',
    'Last Checked', 'Review Summary', 'Pending Items', 'Official Sources'
  ],
  csvNumConditional: 'Conditional / Verify First',
  csvNumDirect: 'Voice & SMS Listed',
  csvFilename: d => `haoka-field-guide-${d}.csv`,
  loadFailedStatus: 'Directory unavailable',
  loadFailedTitle: 'Failed to load dataset',
  loadFailedDesc: `Please open this site via an HTTP server or Cloudflare Pages, or inspect <a href="${DATA_FILE}">the raw dataset (${DATA_FILE})</a> directly.`
} : {
  fxSource: '2026-12-12 基准参考汇率（纯静态内置）',
  fxTitle: src => `按当前${src}估算，仅供参考`,
  fxSummaryPrefix: '约合人民币 ',
  fxToggleOn: '人民币换算：开',
  fxToggleOff: '人民币换算：关',
  fxModalStatus: src => `当前基准：<strong>${esc(src)}</strong> · 覆盖全站 77 种货币（零外部请求）`,
  fxModalDisclaimer: '本站为纯静态页面，汇率采用内置参考基准在浏览器本地计算，不调用外部动态汇率接口。系统会根据国家自动区分各地货币符号（如区分美元 / 港币 / 澳元 / 加元 / 新币 / 纽币 / 比索，以及日本 ¥ 与人民币），结果仅供快速比价参考，实际扣款以发卡行及支付渠道实时结算汇率为准。',
  modeNoInfo: '暂无资料',
  modeNoRef: '暂无可参考资料',
  modeVerified: m => `${m}（已核实支持）`,
  modeUnavail: (m, r) => `${m}（${r}）`,
  modeJoin: ' ／ ',
  statusReviewedPartial: '已复核·部分待确认',
  statusPartial: '资料需复核',
  statusConditional: '号码有限制',
  statusVerified: '附官方依据',
  quickLabel: '快捷聚焦：',
  allCountries: '全部国家',
  allContinents: '全部大洲',
  sidebarDirectory: '名录',
  sidebarEmpty: '当前筛选下无匹配国家',
  mobAll: n => `全部 (${n}国)`,
  hostNetPrefix: '母网：',
  priceLabel: '套餐价格（原币）',
  validityLabel: '有效时间',
  keepHead: '保号先看这一条',
  keepCount: n => `${n} 条细则`,
  cardMeta: (checked, n) => `核验 ${checked} · ${n} 处来源`,
  comparedBtn: '✓ 已对比',
  compareBtn: '+ 对比',
  detailStepsBtn: '详情与开卡 →',
  thCountryProd: '国家／产品',
  thModes: '卡型',
  thPrice: '原币价格',
  thKeep: '保号先看',
  thStatus: '状态',
  thOps: '操作',
  tableDetailBtn: '详情 →',
  resultStatus: (c, ct, r, rt) => `显示 ${c} / ${ct} 国 · ${r} / ${rt} 份资料`,
  focusBanner: (name, r, t) => `当前聚焦查看：${name}（显示 ${r} / 该地区共 ${t} 份产品资料）`,
  emptyTitle: '暂未找到符合条件的条目',
  emptyDesc: '试试其他国家、运营商或更少的筛选条件。未收录不代表当地没有该服务。',
  emptyReset: '重置全部筛选',
  countPill: (cur, tot) => `${cur}${tot !== cur ? ` / ${tot}` : ''} 份资料`,
  countrySub: cont => `${cont} · 按运营商逐家整理`,
  fallbackStep: '暂未核实此卡型，暂无可参考的开卡流程。',
  drawerModesLabel: '卡片形式（eSIM / 实体 SIM）',
  drawerNumberLabel: '号码与功能',
  drawerPriceLabel: '套餐价格（原币）',
  drawerValidityLabel: '有效时间',
  drawerNetworkLabel: '母网',
  drawerIncludesLabel: '主要权益',
  drawerKeepTitle: '完整保号规则',
  drawerStepsTitle: '开卡流程（双卡型对照）',
  drawerReviewAria: '本轮复核结果',
  drawerReviewHead: d => `本轮复核记录 · ${d}`,
  drawerReviewPending: '仍待确认：',
  drawerReviewJoin: '；',
  drawerNotesTitle: '注意事项',
  drawerSourcesTitle: d => `官方来源（核验于 ${d} · 适用本条指定产品）`,
  compareCount: n => `已选 ${n}/3`,
  removeCompareAria: '移除对比',
  cmpFields: [
    '国家／地区', '卡片形式', '资料状态', '号码与功能',
    '原币价格', '有效时间', '保号核心规则', '母网',
    '主要权益', '运营商类型', '官方来源'
  ],
  cmpHeader: '对比项',
  cmpSources: (n, d) => `${n} 处（核验 ${d}）`,
  retTags: ['', '充值延号', '活跃使用', '月租维持', '游客受限'],
  retAllTag: '全部类型',
  retEmpty: '未找到匹配的保号规则',
  tipsShow: '展开 3 条原则',
  tipsHide: '收起',
  copied: '已复制 ✓',
  urlUpdated: '已更新地址栏',
  copyLink: '复制链接',
  csvHeaders: [
    '洲', '国家地区', '运营商产品', '卡片形式', '号码功能', '运营商类型', '母网',
    '价格', '有效期', '权益', '保号规则', '开卡流程', '注意事项', '资料状态',
    '号码功能状态', '核验日期', '复核结论', '待确认项目', '官方来源'
  ],
  csvNumConditional: '功能待确认',
  csvNumDirect: '已列通话短信功能',
  csvFilename: d => `号卡地理志-${d}.csv`,
  loadFailedStatus: '目录暂时无法载入',
  loadFailedTitle: '资料载入失败',
  loadFailedDesc: '请通过 HTTP 服务或 Cloudflare Pages 打开本站，或直接查看 <a href="data.json">完整资料文件（data.json）</a>。'
};

const ISO_META = {
  jp: { code: 'JP', dial: '+81',  accent: '#be123c' },
  th: { code: 'TH', dial: '+66',  accent: '#1d4ed8' },
  hk: { code: 'HK', dial: '+852', accent: '#1552df' },
  tw: { code: 'TW', dial: '+886', accent: '#0e7490' },
  my: { code: 'MY', dial: '+60',  accent: '#b45309' },
  sg: { code: 'SG', dial: '+65',  accent: '#b91c1c' },
  ph: { code: 'PH', dial: '+63',  accent: '#1d4ed8' },
  qa: { code: 'QA', dial: '+974', accent: '#881337' },
  kr: { code: 'KR', dial: '+82',  accent: '#1e40af' },
  us: { code: 'US', dial: '+1',   accent: '#1d4ed8' },
  ca: { code: 'CA', dial: '+1',   accent: '#dc2626' },
  mx: { code: 'MX', dial: '+52',  accent: '#15803d' },
  br: { code: 'BR', dial: '+55',  accent: '#16a34a' },
  uk: { code: 'UK', dial: '+44',  accent: '#1e3a8a' },
  fr: { code: 'FR', dial: '+33',  accent: '#1d4ed8' },
  de: { code: 'DE', dial: '+49',  accent: '#b45309' },
  es: { code: 'ES', dial: '+34',  accent: '#c2410c' },
  ch: { code: 'CH', dial: '+41',  accent: '#dc2626' },
  za: { code: 'ZA', dial: '+27',  accent: '#15803d' },
  au: { code: 'AU', dial: '+61',  accent: '#0f766e' },
  nz: { code: 'NZ', dial: '+64',  accent: '#1e3a8a' },
  id: { code: 'ID', dial: '+62',  accent: '#dc2626' },
  lk: { code: 'LK', dial: '+94',  accent: '#b45309' },
  it: { code: 'IT', dial: '+39',  accent: '#15803d' },
  ie: { code: 'IE', dial: '+353', accent: '#16a34a' },
  ma: { code: 'MA', dial: '+212', accent: '#b91c1c' },
  tr: { code: 'TR', dial: '+90',  accent: '#dc2626' },
  ar: { code: 'AR', dial: '+54',  accent: '#0284c7' },
  om: { code: 'OM', dial: '+968', accent: '#b91c1c' },
  pl: { code: 'PL', dial: '+48',  accent: '#dc2626' },
  fi: { code: 'FI', dial: '+358', accent: '#1d4ed8' },
  no: { code: 'NO', dial: '+47',  accent: '#b91c1c' },
  se: { code: 'SE', dial: '+46',  accent: '#0369a1' },
  nl: { code: 'NL', dial: '+31',  accent: '#ea580c' },
  sa: { code: 'SA', dial: '+966', accent: '#15803d' },
  mu: { code: 'MU', dial: '+230', accent: '#0284c7' },
  ng: { code: 'NG', dial: '+234', accent: '#15803d' },
  be: { code: 'BE', dial: '+32',  accent: '#b45309' },
  mo: { code: 'MO', dial: '+853', accent: '#0f766e' },
  jo: { code: 'JO', dial: '+962', accent: '#15803d' },
  ae: { code: 'AE', dial: '+971', accent: '#b91c1c' },
  kh: { code: 'KH', dial: '+855', accent: '#1d4ed8' },
  bd: { code: 'BD', dial: '+880', accent: '#0f766e' },
  bh: { code: 'BH', dial: '+973', accent: '#be123c' },
  la: { code: 'LA', dial: '+856', accent: '#1e40af' },
  np: { code: 'NP', dial: '+977', accent: '#b91c1c' },
  vn: { code: 'VN', dial: '+84',  accent: '#dc2626' },
  at: { code: 'AT', dial: '+43',  accent: '#dc2626' },
  pt: { code: 'PT', dial: '+351', accent: '#15803d' },
  hu: { code: 'HU', dial: '+36',  accent: '#15803d' },
  cz: { code: 'CZ', dial: '+420', accent: '#1d4ed8' },
  ro: { code: 'RO', dial: '+40',  accent: '#1d4ed8' },
  lu: { code: 'LU', dial: '+352', accent: '#0284c7' },
  mt: { code: 'MT', dial: '+356', accent: '#be123c' },
  bg: { code: 'BG', dial: '+359', accent: '#15803d' },
  sk: { code: 'SK', dial: '+421', accent: '#1d4ed8' },
  hr: { code: 'HR', dial: '+385', accent: '#dc2626' },
  dk: { code: 'DK', dial: '+45',  accent: '#be123c' },
  gr: { code: 'GR', dial: '+30',  accent: '#0284c7' },
  si: { code: 'SI', dial: '+386', accent: '#1d4ed8' },
  cl: { code: 'CL', dial: '+56',  accent: '#1d4ed8' },
  co: { code: 'CO', dial: '+57',  accent: '#b45309' },
  pe: { code: 'PE', dial: '+51',  accent: '#dc2626' },
  ke: { code: 'KE', dial: '+254', accent: '#15803d' },
  fj: { code: 'FJ', dial: '+679', accent: '#0284c7' },
  ee: { code: 'EE', dial: '+372', accent: '#1d4ed8' },
  cy: { code: 'CY', dial: '+357', accent: '#d97706' },
  is: { code: 'IS', dial: '+354', accent: '#1d4ed8' },
  rs: { code: 'RS', dial: '+381', accent: '#b91c1c' },
  lt: { code: 'LT', dial: '+370', accent: '#15803d' },
  pk: { code: 'PK', dial: '+92',  accent: '#15803d' },
  uy: { code: 'UY', dial: '+598', accent: '#0284c7' },
  eg: { code: 'EG', dial: '+20',  accent: '#b91c1c' },
  cr: { code: 'CR', dial: '+506', accent: '#1d4ed8' },
  gt: { code: 'GT', dial: '+502', accent: '#0284c7' },
  sv: { code: 'SV', dial: '+503', accent: '#1d4ed8' },
  do: { code: 'DO', dial: '+1-809', accent: '#1d4ed8' },
  bo: { code: 'BO', dial: '+591', accent: '#15803d' },
  py: { code: 'PY', dial: '+595', accent: '#dc2626' },
  ao: { code: 'AO', dial: '+244', accent: '#b91c1c' },
  gh: { code: 'GH', dial: '+233', accent: '#b45309' },
  bw: { code: 'BW', dial: '+267', accent: '#0284c7' },
  hn: { code: 'HN', dial: '+504', accent: '#0284c7' },
  ni: { code: 'NI', dial: '+505', accent: '#1d4ed8' },
  pa: { code: 'PA', dial: '+507', accent: '#dc2626' },
  bb: { code: 'BB', dial: '+1-246', accent: '#1d4ed8' },
  aw: { code: 'AW', dial: '+297', accent: '#0284c7' },
  jm: { code: 'JM', dial: '+1-876', accent: '#15803d' },
  tt: { code: 'TT', dial: '+1-868', accent: '#b91c1c' },
  sr: { code: 'SR', dial: '+597', accent: '#15803d' },
  bs: { code: 'BS', dial: '+1-242', accent: '#0e7490' },
  mk: { code: 'MK', dial: '+389', accent: '#dc2626' },
  am: { code: 'AM', dial: '+374', accent: '#dc2626' },
  az: { code: 'AZ', dial: '+994', accent: '#0284c7' },
  gd: { code: 'GD', dial: '+1-473', accent: '#15803d' },
  lc: { code: 'LC', dial: '+1-758', accent: '#0284c7' },
  vc: { code: 'VC', dial: '+1-784', accent: '#15803d' },
  ag: { code: 'AG', dial: '+1-268', accent: '#dc2626' },
  gy: { code: 'GY', dial: '+592', accent: '#15803d' },
  ht: { code: 'HT', dial: '+509', accent: '#1d4ed8' },
  ky: { code: 'KY', dial: '+1-345', accent: '#1e3a8a' }
};

const QUICK_RETENTION = [
  ['hk-hello', '充值延号', '指定30日本地卡：充值HK$20起，从充值日起延180天；初始号码90天。', '另有HK$2／30日行政费；零／负余额且连续3个月无使用可终止。'],
  ['hk-barkadahan', '充值延号', '4.5G按量卡：每个M-date周期累计充值HK$50；不套用WOW SIM。', '14天临时通话宽待仍需补充值，不代表保证保留号码。'],
  ['hk-sahabat', '充值延号', '4.5G按量卡：每个M-date周期累计充值HK$50；初始30天。', 'WOW SIM的180天及其他宽限规则不适用于本按量版本。'],
  ['hk-abc-local', '充值延号', '新本地卡初始90天；充值HK$50起从充值日起延180天。', '另扣行政费；零／负余额且连续3个月无使用可终止，赠送365天数据不等于号码一年。'],
  ['hk-abc-annual', '充值延号', '38／120GB年卡初始365天；普通充值HK$50起只另列180天。', '另扣行政费；原较长卡期如何保留须核账户，不默认相加。'],
  ['hk-hkmobi', '充值延号', '指定365日本地卡：充值HK$20／50／100均从充值日起延365天。', '不适用其他MD品牌；零／负余额且连续3个月无使用可终止。'],
  ['hk-haha', '充值延号', '当前FAQ：App充值HK$10起延365天；购买数据包不能延号。', '到期14天内可申请尝试重启，须获批并重新实名；超过14天不能申请原号重启。'],
  ['hk-clubsim', '充值延号', '当前总条款：在最后购服务组合日起365日内再次订购。', '逾期永久终止并可回收号码；旧FAQ的到期日起算表述不同。'],
  ['hk-yourmobile', '充值延号', '启用指定3年通行证延至启用日起1,096日；单充HK$50起另列180天。', '另查零／负余额及连续3个月无使用条件；原较长卡期如何保留须核账户。'],
  ['hk-supreme', '充值延号', '指定充值表：HK$50—399延365天，HK$400起730天，从充值日算。', '原395天卡期如何保留待核，不直接相加；到期未充号码及余额失效。'],
  ['tw-cht-prepaid', '充值延号', '普通如意卡：到期前充值主账户通信费，从充值日起重设180天。', '到期未充门号失效；观光卡不适用。'],
  ['tw-twm-prepaid', '充值延号', '普通预付当前正文六个月，同一促销说明另写185天。', '期限口径尚有差异，到期前续充并核账户；外国人有签证门槛。'],
  ['tw-fet-prepaid', '充值延号', '本5G详细条款：开通／每次合格储值日起六个月有效。', '到期号码收回；不把六个月换成180天，余额保管不是额外保号期。'],
  ['tw-ibon', '充值延号', '官方有NT$50语音充值档；正文写六个月，价图另写185天。', '以账户截止日确认；到期失号，预付不支持国际漫游。'],
  ['fi', '充值延号', 'Super：首次激活180天前充值，此后最后充值365天前续充以避免受限。', '合同195／380天终止，末15天受限；Rajaton期限不同。'],
  ['no', '充值延号', '每年至少充值NOK50。', '官网未明确超期最终恢复／回收期限；eSIM有BankID门槛。'],
  ['se', '充值延号', '12个月内再次充值。', '超过期限卡失效，号码不能重新激活。'],
  ['nl', '活跃使用', '每半年一次合格拨出、短信、移动数据、买包或充值。', 'eSIM有居民住址与付款门槛，接收短信未列为合格动作。'],
  ['mu', '游客受限', '游客SIM有效30天。', '未用权益到期失效；充值延长游客线路未核实。'],
  ['be', '充值延号', '充值周期12个月；部分网上身份登记另有18个月期限。', '不充值超期卡停用；还需按通知完成身份复核。'],
  ['pl', '充值延号', 'Orange Free有效且可拨出账户：39 PLN增加365天，START365至8002。', '须余额足够；账户延期不等于购买全年套餐，条款截至2027-02-28。'],
  ['om', '游客受限', '游客条款规定线路仅有效30天。', '普通充值是否能延长未核实；不能套用 Hala 普通卡期限。'],
  ['it', '游客受限', 'Digital 套餐30天；指定资费表中的 SIM 激活60天后自动停用。', '不可恢复，不适合作为无限续费保号产品。'],
  ['id', '游客受限', '先核对28／30天版本差异；号码回收期限未确认。', '手机 IMEI 登记及流量续费不等于长期保号。'],
  ['lk', '充值延号', '普通预付有效期按充值金额决定，任一时点最长365天。', '宽限期由运营商决定；游客是否另有限制须开卡确认。'],
  ['hk', '充值延号', '每次充值 ≥HK$20，卡有效期从充值日起延长365天；另查零余额／闲置条件。', '零余额且连续3个月无使用，可被终止。'],
  ['uk', '活跃使用', '每6个月至少一次合格拨出、移动数据、充值或买包。', '停用30天内可申请 PAC 转出；SIM 本身不能重启。'],
  ['us', '月租维持', '有效月套餐或有效 PAYG 余额；月包按30天续费。', '月包结束有30天补救期；PAYG 到期后宽限7天。'],
  ['es', '充值延号', '每6个月内充值；消费不等于充值。', '6个月受限；7个月不充值失去号码。'],
  ['de', '活跃使用', '避免超过90天无使用，并留意运营商解约短信。', '收到解约通知后有4周提出保留异议。'],
  ['ch', '活跃使用', '避免连续12个月不使用服务。', 'SIM／eSIM 失效、余额作废、号码归还。'],
  ['au', '充值延号', '充值权益到期后，在6个月内完成新充值。', '超过期限停用并失去号码。'],
  ['nz', '充值延号', '最后充值起360天内再次充值。', '账户不活跃，失去号码及余额。'],
  ['ca', '月租维持', '每月足额付费；余额不足停用后及时补缴。', '停用120天后注销，重新开通分配新号码。'],
  ['my', '游客受限', 'Travel 卡续购受首次激活起90天上限限制。', '不能套用普通预付卡长期续期规则。'],
  ['sg', '游客受限', '护照登记30天内换用合资格本地证件重新登记。', '单纯充值不能突破游客登记期限。'],
  ['ph', '游客受限', '游客登记30天；延期须提交获批签证延期材料。', '到期自动停用，须提前办理延期。'],
  ['tw', '游客受限', '短天期观光卡不能靠充值延长门号。', '按产品期限结束；长期留号应另选产品。'],
  ['qa', '充值延号', '线路初始1个月，以适用充值产品延长。', '7天套餐和1个月线路是两个期限。'],
  ['jp', '月租维持', '当前语音版本持续付费；不支持暂停套餐。', '取消后号码丢失，不能作为临时停用。'],
  ['fr', '充值延号', '实名登记后，在上次套餐结束未满6个月时可续费。', '充值新包天数替换剩余天数，不能相加。'],
  ['za', '活跃使用', '现行条款写超过110天无使用可断开，同时括号写4个月。', '文本不一致；不应按旧攻略等待120天。'],
  ['uk-ee-payg', '活跃使用', '180天内至少一次计费活动（通话、短信、上网或充值）；160天发短信提醒。', '180天进入休眠，仍有90天可致电恢复；270天后关户失号与清零余额。'],
  ['uk-lebara-payg', '活跃使用', '每90天须完成一次计费活动，否则临时停用并清零余额。', '90天停用后再给365天充值恢复期；逾期永久过期须换新卡。'],
  ['uk-three-payg', '活跃使用', '每180天至少一次计费活动（使用余额／Data Pack、充值或网内通话短信上网）。', '超过180天可能暂停或停机断号并清零余额。'],
  ['uk-o2-payg', '活跃使用', '每6个月至少一次充值、购Bolt On或付费通话／短信（纯收短信不算）。', '满6个月无计费活动即停机注销、余额清零且号码不可恢复。'],
  ['uk-smarty', '活跃使用', '无活跃续订计划约180天发邮件提醒，须购新包恢复。', '连续220天完全无活动将自动终止账户并永久失号。'],
  ['uk-voxi', '活跃使用', '90天无计费活动发提醒短信；180天内须有计费通话、短信、上网或购包。', '连续180天无计费活动即永久断线，无法重新激活。'],
  ['uk-lycamobile-payg', '活跃使用', '连续90–120天无计费活动自动停用；可拨*139*9999#付£15／年休眠保号。', '逾期停用失去号码与余额，通常无法恢复。'],
  ['uk-tesco-payg', '活跃使用', '连续6个月（180天）无计费活动可能面临停机断号。', '停机后失去号码与余额，须留意账户通知。'],
  ['us-mint-mobile', '月租维持', '按3／6／12个月预付续订或开启自动续订。', '到期未续费暂停仅保留60天，逾期注销并回收号码。'],
  ['us-visible', '月租维持', '按月预付维持；扣费失败即暂停服务。', '暂停后约50–60天未补缴将自动取消账户并永久释号。'],
  ['us-ultra-mobile', '月租维持', '按1／3／6／12个月周期预付续订。', '到期未续进入暂停约60天（特定情形至多约90天），逾期销号。'],
  ['us-cricket', '月租维持', '按月付费或12个月预付维持线路。', '逾期停机须在上次付款日起60天内补缴（单线恢复费$5），否则销号。'],
  ['us-google-fi', '月租维持', '按月订阅；可单次暂停服务最长3个月（90天），期满自动恢复。', '永久取消须先携出；分期设备取消时需结清余额。'],
  ['us-tmobile-connect', '月租维持', '按月预付（$15起）；无合约。', '未付款进入暂停满120天后自动取消并回收号码。'],
  ['us-metro-tmobile', '月租维持', '按月预付维持。', '欠费暂停取消周期较短，约30天后即自动取消并释号。'],
  ['ca-public-mobile', '月租维持', '按月预付或开启自动续费。', '老号欠费暂停保留90天，首月新号仅58天，逾期永久关户失号。'],
  ['ca-chatr', '月租维持', '每30天周期充值或开启Auto-Pay。', '欠费暂停约90天宽限期，逾期销户失号。'],
  ['ca-fizz', '月租维持', '按月付款维持；扣费失败暂停30天。', '30天未解决即取消计划，停用后再保留号码60天，超期永久丢失。'],
  ['jp-sakura-monthly', '月租维持', 'Voice+Data月租可提前至前月25日前申请暂停（220 JPY／月）保留号码。', '暂停期间不可使用服务；欠费则终止合约，纯流量与游客卡不可用此选项。'],
  ['jp-iijmio-giga', '月租维持', '持续支付音声月租（2GB 850円起）；外国人须持有在留卡与日本信用卡。', '不提供低价暂停保号档，取消即失去号码。'],
  ['mo-ctm-online', '充值延号', '激活起卡有效180天，到期前充值可再延180天。', '过期余额不退、号码不保留且不补发。'],
  ['sg-m1-tourist', '游客受限', '护照登记仅30天有效；长期保留须30天内于App更新为NRIC／FIN。', '未换本地证件到期停用。'],
  ['sg-starhub-tourist', '游客受限', '新加坡IMDA规定护照登记默认30天有效（勿选Data Only版）。', '超过30天留号须持本地合资格证件重新登记。'],
  ['th-true-dtac-tourist', '游客受限', '游客Infinite卡按8／15／30天档，条款规定有效期不得超过60天。', '非长期充值保号产品，须护照登记（每品牌限3张）。'],
  ['my-celcomdigi-tourist', '游客受限', '7／14／30／90天Tourist Pass，不支持普通reload。', 'Pass到期后服务自动停用，须再购Tourist Pass。'],
  ['au-vodafone-prepaid', '充值延号', '按7–365天充值档；My Credit有效至上次充值到期或充值日起90天较晚者。', '停止充值超宽限期按澳洲规则停机回收。'],
  ['au-optus-prepaid', '充值延号', '按28天等周期充值续计划。', '停充后按澳洲行业规范一般最长约6个月隔离期，逾期回收。'],
  ['au-boost-prepaid', '充值延号', '到期前充值续期（使用完整Telstra网络）。', '到期后一般提供约6个月（180天）续充恢复窗，超期停用失号。'],
  ['at-a1-bfree', '活跃使用', '12周未主动使用，第13周起每月从余额扣€1.20保号费；每年须充值。', '距上次充值满12个月未使用的B.free号码自动删除。'],
  ['de-congstar-prepaid', '充值延号', '定期小额充值或使用（Telekom网络）。', '连续约15个月无充值／使用可能系统解约（自充余额可退）。'],
  ['de-aldi-talk', '充值延号', '活跃期按充值额：€5=4月、€15=12月、€30+=24月（开卡12月）。', '到期后2个月仅被动接听宽限，逾期解约停卡（自充余额可退）。'],
  ['fr-sfr-lacarte', '充值延号', '信用或预付包到期后，线路有效期仍保留6个月。', '6个月内未再充值则永久停用并注销号码。'],
  ['nl-kpn-prepaid', '活跃使用', '每6个月须至少一次计费拨出、短信或上网（纯收短信不算）。', '满6个月先冻结，再给3个月充值恢复窗；合计9个月永久失效。'],
  ['ch-sunrise-prepaid', '活跃使用', '每12个月至少一次计费使用。', '满12个月可暂停，再有6个月申请恢复期（合计18个月回收号码）。'],
  ['es-movistar-prepago', '充值延号', '末次充值或激活起有效6个月（180天）。', '到期后40天内充值自动恢复，超54天（约7.5个月）彻底销号。'],
  ['es-orange-prepago', '充值延号', '末次充值或余额消费起主有效3个月。', '到期后1个月仅接听宽限，满4个月彻底注销失号。'],
  ['es-digi-prepago', '活跃使用', '连续6个月须有充值或计费使用。', '第7–9个月仅接听宽限，满9个月解约失号（余额可退）。'],
  ['pt-nos-visiting', '充值延号', '上次充值起SIM最长约180天有效。', '超期停用；选购时须避开纯数据档。'],
  ['be-lycamobile', '活跃使用', '至少每4个月拨打电话、发送短信或充值一次。', '连续4个月无活动冻结，期末仍无动作则关闭账户并损失余额。'],
  ['gr-vodafone-prepaid', '充值延号', '不充值SIM有效期13个月；充值≤€24.99余额有效60天、≥€25为120天。', '90天未充值开始限制呼入呼出（再充解锁），13个月失效。'],
  ['it-tim-card', '充值延号', '激活或末次充值／计费事件起有效12个月。', '之后1个月仅接听（共13个月停用），停用后11个月内可免费申请重开。'],
  ['it-vodafone-ricaricabile', '充值延号', '初始12个月，每次充值再延续12个月。', '12个月无充值SIM停用，号码另关联保留12个月，逾期不可重开。'],
  ['cz-tmobile-twist', '充值延号', '每次充值延长卡有效期12个月；信用≤499 Kč有效6月、≥500 Kč有效12月。', '信用过期余额作废，不可靠事后充值恢复旧信用。'],
  ['ro-digi-prepaid', '充值延号', '初始信用活跃约60天，其后宽限约180天（仅接听／收短信）。', '宽限期内须充值才能继续花剩余信用及付费业务。'],
  ['sk-telekom-easy', '充值延号', '购卡起始信用约30天，充值所得信用有效约180天。', '须在信用有效期内再充值以延续可用余额。'],
  ['sk-o2-volnost', '充值延号', '每次充值后信用最长可用12个月。', '到期前须再充值以延续服务。'],
  ['fi-elisa-prepaid', '充值延号', '自激活或末次充值起有效12个月。', '满12个月未再充值则失效。'],
  ['no-telenor-kontant', '充值延号', '卡与余额自末次充值起有效12个月。', '逾期未充值则余额清零且号码被锁定。'],
  ['id-telkomsel-simpati', '充值延号', '充值或购包延长masa aktif。', '过期30天宽限→60天锁卡（可*888*89#解锁）→hangus→不少于60天回收间隔。'],
  ['bd-grameenphone', '充值延号', '充值20–149塔卡延30天、150–299延60天、300及以上延365天。', '到期可暂停60天（仅接听与收短信），超期销号。'],
  ['cl-claro-prepago', '活跃使用', '须在180天内充值或在90天内有主叫／被叫。', '同时满足180天无充值且90天无通话，Claro可回收号码。'],
  ['mx-telcel-amigo', '充值延号', '余额到期后119天仅接听→246天完全停机→约5天冷却。', '合计约370天未充值彻底注销并回收号码。'],
  ['br-tim-prepago', '充值延号', '保持按时充值（按巴西Anatel预付监管周期）。', '余额到期通知15天后部分暂停，持续暂停60天（约75天起）可解约回收。'],
  ['ae-eand-visitor', '游客受限', 'Visitor Line有效期与入境签证有效期一致。', '长期留阿联酋须携Emirates ID到厅转为Wasel或后付。'],
  ['ae-du-tourist', '游客受限', 'Tourist SIM基础有效90天，拨*135#可再延长90天。', '超出延期后按运营商规则停用。'],
  ['de-blau-prepaid', '充值延号', 'Prepaid 9 Cent资费自末次充值起满1年未充自动停用。', '选项余额不足暂停，足额充值可恢复；停用后可依德国法规退还自充余额。'],
  ['ee-telia-super', '充值延号', '激活起可用180天；一般充值≥€3延卡期（部分起步包须≥€5延流量期）。', '期满后再给30天仅接听／充值宽限期，逾期关闭号码并清零余额。'],
  ['ee-tele2-konekaart', '充值延号', '充值信用有效6个月（180天），须在7个月（210天）内再次充值。', '满180天未用余额清零，连续210天未充值关闭号码。'],
  ['ee-elisa-konekaart', '充值延号', '不充值约可保持7个月；每次充值≥€3再延长7个月。', '逾期未充值号码停用；建议每7个月内至少充值€3。'],
  ['cy-cyta-soeasy', '充值延号', '新开卡初始90天；信用充值档（€5–€50）有效365天。', '到期主叫中断，保留来电7天后再给15天宽限，逾期永久终止并失号。'],
  ['my-umobile-tourist', '充值延号', '15天Active＋60天Passive；每充值RM1延Active 1天（与原15天取较长）。', 'Passive期内无法使用服务，期满未充值自动销户失号。'],
  ['cl-entel-prepago', '活跃使用', '余额有效90天；须在180天内充值或产生主被叫／短信／数据活动。', '连续180天完全无活动，短信通知约10天后销户回收号码。'],
  ['rs-mts-pripejd', '充值延号', '卡有效期12个月（普通充值再延12个月）；余额有效90天，充≥200 RSD延90天。', 'Express／Friendly充值不延卡期；余额过期清零且限制呼出，卡到期失号。'],
  ['au-aldi-mobile', '充值延号', '末次充值起基础有效期365天，到期前续充任意档或PAYG余额再延365天。', '过期<90天仅接听、90–120天断网可充、120–180天购新卡致电找回、满180天永久失号。'],
  ['au-kogan-mobile', '充值延号', '套餐到期后须在120天内完成续充。', '过期期间服务受限，满120天未充值断开服务并可能失去号码。'],
  ['ch-yallo-prepaid', '活跃使用', '每12个月至少一次主动使用（主叫、发短信、数据、充值或购包；收短信／接听不算）。', '连续12个月无有效使用永久停用，余额作废，号码退回Sunrise。'],
  ['pl-nju-mobile', '充值延号', '首次充值后账户有效期官方标注为不限期（bezterminowa ważność konta）。', '无需为保号周期性充值，仍须按套餐规章付费及遵守异常条款。'],
  ['pl-plus-nakarte', '充值延号', '按「1 zł = 1天」随充值额延长账户／套餐有效期（如充30 zł延30天）。', '无宽限期：续包日余额<1 zł则套餐不续且累计流量清零。'],
  ['cz-vodafone-prepaid', '充值延号', '预付信用自末次充值起有效12个月。', '期满后再给1个月被动充值恢复期，合计13个月未充值彻底销号。'],
  ['uk-asda-mobile', '活跃使用', '每180天内须至少一次计费通话、短信、数据或充值／买包（Vodafone网络）。', '满180天限制呼出，270天全停并清零余额，360天永久断网注销号码。'],
  ['fi-telia-prepaid', '充值延号', '自启用起3个月，或自最近一次充值起12个月有效。', '逾期未充值号码失效，须在期限内至少充值一次。'],
  ['nl-odido-prepaid', '活跃使用', '每6个月至少一次主动使用（接通主叫、留言、发短信、移动数据或充值）。', '连续6个月无主动使用先封锁30天，仍未充值30天后断开网络。'],
  ['us-lycamobile-prepaid', '活跃使用', '每60天内须有通话或短信活动（含呼入呼出／收发短信）。', '超过60天无通话且无短信，SIM自动停用并永久回收号码。'],
  ['ph-dito-prepaid', '充值延号', '保持主余额≥₱1.00或持有活跃Promo，避免零余额闲置满90天。', '余额<₱1且无活跃套餐满90天，SIM／eSIM永久停用并回收号码。'],
  ['ca-pc-mobile', '充值延号', '账户信用余额到期后须在90天内再次充值。', '超过90天未充值服务断开并失去原号，重开将分配新号码。'],
  ['ca-speakout', '月租维持', '保持有效月包或360天年包，勿连续90天无活跃套餐。', '连续90天无有效套餐将取消账户、停用号码且余额作废。'],
  ['pl-lycamobile', '活跃使用', '每90天内须至少拨打电话或发送短信一次。', '超过90天无主叫或发短信，SIM自动停用且不可再激活，号码失效。'],
  ['my-hotlink-prepaid', '充值延号', '常规卡开卡约5天Active＋50天Inactive，每次充值延长活跃期。', 'Inactive期内余额冻结仅接听／收短信，逾期销户失号（游客卡90天无宽限）。'],
  ['my-unifi-prepaid', '活跃使用', '每90天内须充值、购包或产生计费通话／短信／付费流量（每充RM1延Active约1天）。', '连续90天无合格活动SIM终止，余额作废，号码退回号池不可恢复。'],
  ['se-telia-kontantkort', '充值延号', 'Saldo余额有效365天；每12个月内须有充值或计费活动。', '连续12个月无充值且无计费活动进入1个月暂停期，期满未充注销号码。'],
  ['cl-wom-prepago', '活跃使用', '所有充值有效180天；须在180天内充值或产生语音／短信／数据流量。', '连续180天无流量且未充值，WOM可依法规终止服务并回收号码。'],
  ['si-telekom-mobi', '充值延号', '每90天充值／开包，或开通自动延期（第89天余额≥€1.99自动续期）。', '未充值且未满足自动延期条件将暂停并最终停用账户。'],
  ['lt-labas-prepaid', '充值延号', '激活或末次充值（通常≥€3）起账户有效90天（Bitė网络）。', '期满后30天仅接收宽限期，逾期未充值永久封锁销号。'],
  ['jp-povo2', '活跃使用', '开通或末个付费topping到期起180天内须购付费topping（或话费+短信税前超600円）。', '满180天预告后停机，停机后再30天未购付费topping将自动解约失号。'],
  ['pl-virgin-mobile', '充值延号', '激活后主叫30天＋接听60天；每次充值≥5 zł延主叫期365天＋60天仅接听。', '逾期后无法呼出并按规章停用回收。'],
  ['pl-tmobile-nakarte', '充值延号', '充值5–49 PLN延5–31天、50+ PLN延100–150天；可拨*508*1#购365天账户延期。', '逾期限制呼出并进入被动回收期，须及时充值或购Rok ważności konta。'],
  ['de-lycamobile-prepaid', '活跃使用', '不用服务通常可保号约210天；可拨*139*9999#付15€／年保号约1年。', '逾期未用或未办休眠保号则自动停用并失去号码。'],
  ['it-ho-mobile', '充值延号', '末次充值起SIM有效12个月，任意金额充值再延长12个月。', '第11个月起进入预过期仅接听，满12个月未充值永久停用无法自行恢复。'],
  ['it-postemobile', '充值延号', '每12个月至少完成一次充值或服务活动（2026年已迁至TIM母网）。', '满12个月进入30天仅接收宽限期，期满仍未充值正式停用销号。'],
  ['th-ais-super-social', '充值延号', '常规本地预付卡每次小额充值（如฿10–20）一般延30天，累计上限365天（*121#查询）。', '逾期停用回收；区别于60天游客卡实名重验限制。'],
  ['us-h2o-wireless', '充值延号', 'Unlimited按月续费，PAYG余额90／365天有效，勿让余额归零或套餐过期满30天。', '余额$0或套餐到期连续30天未续，账户与号码将被永久注销。'],
  ['pk-zong-prepaid', '活跃使用', '按PTA规定预付充值最低有效180天；须在180天内产生使用或充值。', '连续180天完全闲置，运营商有权停机并回收手机号码。'],
  ['tr-turkcell-hazirkart', '充值延号', '新开60天内须充／购≥200 TL，此后每185天须再达≥200 TL维持全功能。', '逾期进入95天（新户）或180天（老户）仅被叫半活跃期，期满未充注销号码。'],
  ['uy-antel-prepago', '充值延号', '连续365天内须至少产生一笔高于$99（乌拉圭比索）的可计费充值。', '连续365天无>$99充值，Antel将销户并收回号码。'],
  ['pt-lycamobile', '活跃使用', '超过60天无通话／短信／数据且无充值将停用；可拨*139*9990#付15€／年保号1年。', '超60天停用后号码另行分配不可恢复、余额不退。'],
  ['ch-lycamobile', '活跃使用', '不使用通常可保号约180天；可拨*139*9999#付CHF 10／年保号约1年。', '逾期停用后失去号码与余额。'],
  ['at-lycamobile', '活跃使用', '每4个月须至少拨打电话或发送短信一次。', '超过4个月无通话／短信，SIM自动停用且不可再激活，号码失效。'],
  ['se-lycamobile', '活跃使用', '每90天须至少拨打电话或发送短信一次。', '超过90天开始停用不可连接，再过30天号码永久不可再用。'],
  ['no-lycamobile', '活跃使用', '每90天须至少拨打电话或发送短信一次。', '超过90天无通话／短信，SIM自动停用且号码不可再用。'],
  ['gh-mtn-prepaid', '活跃使用', '新卡30天内及此后每90天须一次计费活动；可拨*550#订Number for Life保号12–24月。', '超90天无计费活动且未订保号服务将被停机回收号码。'],
  ['ch-coop-mobile', '活跃使用', '每12个月至少使用一次（余额在SIM有效期内不过期）。', '连续12个月未用先锁定，锁定后6个月未联系客服则停用且余额作废。'],
  ['us-verizon-prepaid', '月租维持', '按月预付维持；因欠费暂停后须在90天内充值恢复。', '暂停且连续90天无活动将停用号码并关闭账户。'],
  ['es-simyo-prepago', '充值延号', '末次充值或订购／续订套餐起4个月内维持活跃（推荐赠额不延有效期）。', '满4个月仅接听，第5个月停接听，合计6个月彻底注销号码。'],
  ['am-ucom-prepaid', '充值延号', '预付线路初始活跃90天，期满前充值延长有效。', '活跃期满未充进入6个月仅收短信被动期，期满仍未充则终止回收号码。'],
  ['bg-yettel-hello', '充值延号', '自激活或末次充值最长总有效365天（小额充值约延60–90天）。', '逾期未续充卡失效并停用号码。']
];

const HOT_COUNTRY_IDS = ['hk', 'us', 'uk', 'tw', 'au', 'fr', 'es', 'it', 'de', 'sg', 'jp', 'nz'];

// Built-in reference FX rates: CNY per 1 unit of foreign currency (2026-12-12 baseline)
const BASE_FX_RATES = {
  USD: 6.68, EUR: 7.23, GBP: 8.68, HKD: 0.853, TWD: 0.203, MOP: 0.829,
  JPY: 0.0414, KRW: 0.00504, SGD: 4.91, AUD: 4.37, CAD: 4.64, NZD: 3.59,
  THB: 0.197, MYR: 1.50, PHP: 0.1045, IDR: 0.000411, VND: 0.000263, LAK: 0.000298,
  LKR: 0.0201, BDT: 0.0537, NPR: 0.0499, CHF: 7.77, PLN: 1.61, CZK: 0.294,
  HUF: 0.0196, RON: 1.35, BGN: 3.70, NOK: 0.607, SEK: 0.636, DKK: 0.971,
  QAR: 1.835, OMR: 17.39, BHD: 17.72, JOD: 9.42, AED: 1.82, SAR: 1.78,
  TRY: 0.184, ZAR: 0.379, MAD: 0.661, KES: 0.0515, NGN: 0.00438,
  MXN: 0.326, BRL: 1.155, ARS: 0.00645, CLP: 0.00689, COP: 0.00161, PEN: 1.795, FJD: 2.94,
  ISK: 0.0484, RSD: 0.0618, PKR: 0.0240, UYU: 0.155, EGP: 0.134, CRC: 0.0131,
  GTQ: 0.865, DOP: 0.109, BOB: 0.967, PYG: 0.00086, AOA: 0.0073, GHS: 0.45,
  BWP: 0.485, HNL: 0.264, NIO: 0.182, PAB: 6.68, BBD: 3.34, AWG: 3.73,
  JMD: 0.0425, TTD: 0.985, SRD: 0.190, BSD: 6.68, MKD: 0.1175, AMD: 0.0170,
  AZN: 3.93, XCD: 2.474, GYD: 0.0320, HTG: 0.0510, KYD: 8.05
};

const COUNTRY_DOLLAR = {
  us: 'USD', kh: 'USD', sv: 'USD', hn: 'USD', hk: 'HKD', tw: 'TWD', mo: 'MOP',
  sg: 'SGD', au: 'AUD', ca: 'CAD', nz: 'NZD', mx: 'MXN',
  br: 'BRL', cl: 'CLP', co: 'COP', fj: 'FJD', uy: 'UYU',
  bb: 'BBD', jm: 'JMD', tt: 'TTD', bs: 'BSD',
  gd: 'XCD', lc: 'XCD', vc: 'XCD', ag: 'XCD', gy: 'GYD', ky: 'KYD'
};

const COUNTRY_KR = { dk: 'DKK', se: 'SEK', no: 'NOK', is: 'ISK' };
const THOUSANDS_DOT_CURR = new Set(['CLP', 'COP', 'IDR', 'VND', 'LAK', 'KRW', 'HUF', 'ARS', 'ISK', 'PYG', 'AOA', 'JMD']);

const fxState = {
  rates: { ...BASE_FX_RATES },
  source: T.fxSource,
  updated: '2026-12-12'
};

let data = null;

function readSavedCnyPref() {
  try {
    const v = localStorage.getItem('sim-guide-cny');
    return v === null ? true : v === '1';
  } catch {
    return true;
  }
}

const state = {
  nav: 'directory',
  continent: '',
  focusedCountry: '',
  search: '',
  mode: '',
  operator: '',
  number: '',
  verifiedOnly: false,
  view: 'grid',
  showCny: readSavedCnyPref(),
  compareIds: [],
  drawerId: null,
  drawerStepMode: null,
  sidebarQuery: '',
  retSearch: '',
  retTag: ''
};

function parseAmount(raw, curr) {
  let s = String(raw || '').trim();
  if (!s) return NaN;
  if (s.includes(',') && s.includes('.')) {
    if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
      s = s.replace(/\./g, '').replace(',', '.');
    } else {
      s = s.replace(/,/g, '');
    }
  } else if (s.includes(',')) {
    const parts = s.split(',');
    if (parts.length === 2 && parts[1].length <= 2) {
      s = `${parts[0]}.${parts[1]}`;
    } else {
      s = s.replace(/,/g, '');
    }
  } else if (s.includes('.')) {
    const parts = s.split('.');
    if (parts.length >= 2 && parts[parts.length - 1].length === 3 && THOUSANDS_DOT_CURR.has(curr)) {
      s = s.replace(/\./g, '');
    }
  }
  const n = Number(s);
  return Number.isFinite(n) && n >= 0 ? n : NaN;
}

function formatCnyVal(v) {
  if (!Number.isFinite(v) || v <= 0) return '';
  if (IS_EN) {
    const usd = v / fxState.rates.USD;
    if (usd < 0.01) return '<$0.01';
    if (usd < 1) return `$${usd.toFixed(2)}`;
    if (usd < 10) {
      const r = Math.round(usd * 10) / 10;
      return `$${Number.isInteger(r) ? r : r.toFixed(1)}`;
    }
    return `$${Math.round(usd).toLocaleString('en-US')}`;
  }
  if (v < 0.01) return '<0.01元';
  if (v < 1) return `${v.toFixed(2)}元`;
  if (v < 10) {
    const r = Math.round(v * 10) / 10;
    return `${Number.isInteger(r) ? r : r.toFixed(1)}元`;
  }
  return `${Math.round(v).toLocaleString('zh-CN')}元`;
}

const CURRENCY_TOKEN_RE = /(?:(CAD\$|CLP\$|USD\$|BDS\$|JMD\$|HK\$|NT\$|MOP\$|US\$|MX\$|NZ\$|A\$|C\$|S\$|R\$|B\/\.|S\/|Afl\.|Gs\.|QAR|OMR|AED|SAR|NGN|ARS|LKR|PHP|NOK|SEK|DKK|CHF|FJD|BHD|JOD|BDT|EUR|GBP|USD|HKD|TWD|MOP|SGD|AUD|CAD|NZD|THB|MYR|IDR|KRW|TRY|ZAR|PLN|CZK|HUF|RON|BGN|KES|NPR|CLP|COP|MXN|BRL|PEN|ISK|RSD|PKR|UYU|EGP|CRC|GTQ|DOP|BOB|PYG|AOA|GHS|GHC|BWP|HNL|NIO|PAB|BBD|AWG|JMD|TTD|SRD|BSD|MKD|AMD|AZN|XCD|GYD|HTG|KYD|BD|JD|Ksh|Rs\.?|RM|Rp|Bs|€|£|฿|₩|₱|₺|¥|₡|\$|R|Q|P|L)\s*(\d[\d.,]*)(?:\s*[–—-]\s*(\d[\d.,]*))?)|(?:(\d[\d.,]*)(?:\s*[–—-]\s*(\d[\d.,]*))?\s*(€|円|JPY|yen|Yen|USD|EUR|GBP|PLN|zł|Kč|CZK|HUF|VND|Kip|LAK|MAD|DH|kr|NOK|SEK|DKK|ISK|塔卡|BDT|Taka|taka|RON|BGN|CHF|THB|泰铢|铢|MYR|PHP|AED|SAR|QAR|OMR|NGN|ARS|LKR|KES|NPR|TRY|TL|ZAR|RSD|MKD|第纳尔|PKR|EGP|Kz|AOA|GHC|GHS|SRD|֏|AMD|AZN|HTG|KYD|euro\s*cents|cents|cent|Cent|cént|ct|Ct|欧分|sen|¢|p)(?![A-Za-z0-9]))/g;

function resolveCurrencyMatch(m, countryId) {
  const preSym = m[1];
  const sufSym = m[6];
  const n1Raw = preSym ? m[2] : m[4];
  const n2Raw = preSym ? m[3] : m[5];
  let curr = null;
  let factor = 1;

  if (preSym) {
    switch (preSym) {
      case 'CAD$': curr = 'CAD'; break;
      case 'CLP$': curr = 'CLP'; break;
      case 'USD$': case 'US$': curr = 'USD'; break;
      case 'BDS$': curr = 'BBD'; break;
      case 'JMD$': curr = 'JMD'; break;
      case 'HK$': curr = 'HKD'; break;
      case 'NT$': curr = 'TWD'; break;
      case 'MOP$': curr = 'MOP'; break;
      case 'MX$': curr = 'MXN'; break;
      case 'NZ$': curr = 'NZD'; break;
      case 'A$': curr = 'AUD'; break;
      case 'C$': curr = countryId === 'ni' ? 'NIO' : 'CAD'; break;
      case 'S$': curr = 'SGD'; break;
      case 'R$': curr = 'BRL'; break;
      case 'B/.': curr = 'PAB'; break;
      case 'S/': curr = 'PEN'; break;
      case 'Afl.': curr = 'AWG'; break;
      case 'Gs.': curr = 'PYG'; break;
      case 'Bs': curr = countryId === 'bo' ? 'BOB' : null; break;
      case 'GHC': curr = 'GHS'; break;
      case '€': curr = 'EUR'; break;
      case '£': curr = 'GBP'; break;
      case '฿': curr = 'THB'; break;
      case '₩': curr = 'KRW'; break;
      case '₱': case 'PHP': curr = 'PHP'; break;
      case '₺': curr = 'TRY'; break;
      case '₡': curr = 'CRC'; break;
      case 'RM': curr = 'MYR'; break;
      case 'Rp': curr = 'IDR'; break;
      case 'BD': curr = countryId === 'bh' ? 'BHD' : null; break;
      case 'JD': curr = countryId === 'jo' ? 'JOD' : null; break;
      case 'Ksh': curr = 'KES'; break;
      case 'Rs': case 'Rs.': curr = countryId === 'np' ? 'NPR' : null; break;
      case 'R': curr = countryId === 'za' ? 'ZAR' : null; break;
      case 'Q': curr = countryId === 'gt' ? 'GTQ' : null; break;
      case 'P': curr = countryId === 'bw' ? 'BWP' : null; break;
      case 'L': curr = countryId === 'hn' ? 'HNL' : null; break;
      case '¥': curr = countryId === 'jp' ? 'JPY' : null; break;
      case '$': curr = COUNTRY_DOLLAR[countryId] || 'USD'; break;
      default:
        if (fxState.rates[preSym]) curr = preSym;
        break;
    }
  } else if (sufSym) {
    switch (sufSym) {
      case '€': curr = 'EUR'; break;
      case '円': case 'JPY': case 'yen': case 'Yen': curr = 'JPY'; break;
      case 'PLN': case 'zł': curr = 'PLN'; break;
      case 'Kč': case 'CZK': curr = 'CZK'; break;
      case 'Kip': case 'LAK': curr = 'LAK'; break;
      case 'MAD': case 'DH': curr = 'MAD'; break;
      case 'kr': curr = COUNTRY_KR[countryId] || null; break;
      case '塔卡': case 'BDT': case 'Taka': case 'taka': curr = 'BDT'; break;
      case '泰铢': case '铢': curr = countryId === 'th' ? 'THB' : null; break;
      case 'TL': curr = 'TRY'; break;
      case '第纳尔': curr = countryId === 'mk' ? 'MKD' : (countryId === 'rs' ? 'RSD' : null); break;
      case 'Kz': curr = 'AOA'; break;
      case 'GHC': curr = 'GHS'; break;
      case '֏': curr = 'AMD'; break;
      case 'sen': curr = countryId === 'my' ? 'MYR' : null; factor = 0.01; break;
      case '¢': curr = countryId === 'ca' ? 'CAD' : 'USD'; factor = 0.01; break;
      case 'cent': case 'cents': case 'Cent': case 'cént': case 'ct': case 'Ct': case '欧分':
        curr = (countryId === 'us' || countryId === 'ca') ? 'USD' : 'EUR';
        factor = 0.01;
        break;
      case 'p': curr = countryId === 'uk' ? 'GBP' : null; factor = 0.01; break;
      default:
        if (/^euro\s*cents$/i.test(sufSym)) { curr = 'EUR'; factor = 0.01; }
        else if (fxState.rates[sufSym]) curr = sufSym;
        break;
    }
  }

  if (!curr || !fxState.rates[curr]) return null;
  if (IS_EN && curr === 'USD') return null;
  const v1 = parseAmount(n1Raw, curr);
  if (!Number.isFinite(v1) || v1 <= 0) return null;
  const cny1 = v1 * factor * fxState.rates[curr];
  let cny2 = null;
  if (n2Raw) {
    const v2 = parseAmount(n2Raw, curr);
    if (Number.isFinite(v2) && v2 > 0) cny2 = v2 * factor * fxState.rates[curr];
  }
  return { curr, cny1, cny2 };
}

function annotateCnyHtml(text, countryId) {
  const raw = String(text ?? '');
  if (!state.showCny || !raw) return esc(raw);

  CURRENCY_TOKEN_RE.lastIndex = 0;
  let out = '';
  let lastIdx = 0;
  let m;
  while ((m = CURRENCY_TOKEN_RE.exec(raw)) !== null) {
    const start = m.index;
    const end = CURRENCY_TOKEN_RE.lastIndex;
    // Prevent matching inside words/codes like SL10R or 300B
    const prevCh = start > 0 ? raw[start - 1] : '';
    if (m[1] && /^[A-Za-z0-9]$/.test(prevCh) && !/^[€£฿₩₱₺¥$₡]$/.test(m[1])) continue;
    if (m[1] === 'R' && /[A-Za-z0-9]/.test(prevCh)) continue;

    const resolved = resolveCurrencyMatch(m, countryId);
    if (!resolved) continue;

    out += esc(raw.slice(lastIdx, end));
    const label = resolved.cny2 !== null
      ? `≈ ${formatCnyVal(resolved.cny1)}–${formatCnyVal(resolved.cny2)}`
      : `≈ ${formatCnyVal(resolved.cny1)}`;
    out += `<span class="cny-tag" title="${esc(T.fxTitle(fxState.source))}">${esc(label)}</span>`;
    lastIdx = end;
  }
  out += esc(raw.slice(lastIdx));
  return out;
}

function extractCnySummary(text, countryId) {
  if (!state.showCny || !text) return '';
  CURRENCY_TOKEN_RE.lastIndex = 0;
  const vals = [];
  let m;
  while ((m = CURRENCY_TOKEN_RE.exec(text)) !== null) {
    const start = m.index;
    const prevCh = start > 0 ? text[start - 1] : '';
    if (m[1] && /^[A-Za-z0-9]$/.test(prevCh) && !/^[€£฿₩₱₺¥$₡]$/.test(m[1])) continue;
    if (m[1] === 'R' && /[A-Za-z0-9]/.test(prevCh)) continue;
    const r = resolveCurrencyMatch(m, countryId);
    if (!r) continue;
    vals.push(r.cny1);
    if (r.cny2 !== null) vals.push(r.cny2);
  }
  if (!vals.length) return '';
  // Prefer main plan prices (>= 5 CNY / ~$0.75) if both plan prices & per-minute micro fees exist
  const mainVals = vals.filter(v => v >= 5);
  const pool = mainVals.length ? mainVals : vals;
  const uniqFormatted = [...new Set(pool.map(v => formatCnyVal(v)))];
  if (uniqFormatted.length === 1) return `${T.fxSummaryPrefix}${uniqFormatted[0]}`;
  const minV = Math.min(...pool);
  const maxV = Math.max(...pool);
  if (formatCnyVal(minV) === formatCnyVal(maxV)) return `${T.fxSummaryPrefix}${formatCnyVal(minV)}`;
  return `${T.fxSummaryPrefix}${formatCnyVal(minV)}–${formatCnyVal(maxV)}`;
}

function syncCnyToggleUi() {
  const btn = $('#cny-toggle');
  if (!btn) return;
  btn.classList.toggle('is-active', state.showCny);
  btn.setAttribute('aria-pressed', String(state.showCny));
  $('#cny-toggle-label').textContent = state.showCny ? T.fxToggleOn : T.fxToggleOff;
}

function rerenderAllViews() {
  if (!data) return;
  renderDirectory();
  renderRetention();
  if (state.drawerId) {
    const x = data.items.find(i => i.id === state.drawerId);
    if (x) renderDrawerBody(x);
  }
  if (!$('#compare-modal').classList.contains('is-hidden')) {
    openCompareModal();
  }
  if (!$('#fx-modal').classList.contains('is-hidden')) {
    renderFxModalBody();
  }
}

function renderFxModalBody() {
  const showcase = IS_EN ? [
    ['EUR', 'Euro', 1], ['GBP', 'British Pound', 1], ['HKD', 'Hong Kong Dollar', 10], ['TWD', 'New Taiwan Dollar', 100],
    ['JPY', 'Japanese Yen', 100], ['KRW', 'South Korean Won', 1000], ['SGD', 'Singapore Dollar', 1], ['AUD', 'Australian Dollar', 1],
    ['CAD', 'Canadian Dollar', 1], ['NZD', 'New Zealand Dollar', 1], ['THB', 'Thai Baht', 100], ['MYR', 'Malaysian Ringgit', 1],
    ['CHF', 'Swiss Franc', 1], ['PLN', 'Polish Złoty', 1], ['AED', 'UAE Dirham', 10], ['CNY', 'Chinese Yuan', 10]
  ] : [
    ['USD', '美元', 1], ['HKD', '港币', 1], ['TWD', '新台币', 100], ['EUR', '欧元', 1],
    ['GBP', '英镑', 1], ['JPY', '日元', 100], ['KRW', '韩元', 1000], ['SGD', '新加坡元', 1],
    ['AUD', '澳元', 1], ['CAD', '加元', 1], ['NZD', '新西兰元', 1], ['THB', '泰铢', 100],
    ['MYR', '马来西亚林吉特', 1], ['CHF', '瑞士法郎', 1], ['PLN', '波兰兹罗提', 1], ['AED', '阿联酋迪拉姆', 1]
  ];
  $('#fx-body').innerHTML = `
    <div class="fx-status-bar">
      <span>${T.fxModalStatus(fxState.source)}</span>
    </div>
    <div class="fx-grid">
      ${showcase.map(([code, name, unit]) => {
        const cnyRate = code === 'CNY' ? 1 : (fxState.rates[code] || 0);
        const val = IS_EN ? ((cnyRate * unit) / fxState.rates.USD) : (cnyRate * unit);
        const valStr = IS_EN
          ? `≈ $${val < 10 ? val.toFixed(2) : val.toFixed(1)}`
          : `≈ ${val < 10 ? val.toFixed(2) : val.toFixed(1)} 元`;
        const labelStr = IS_EN ? `${unit} ${code} (${name})` : `${unit} ${code}（${name}）`;
        return `<div class="fx-item">
          <span>${esc(labelStr)}</span>
          <strong>${esc(valStr)}</strong>
        </div>`;
      }).join('')}
    </div>
    <p class="fx-disclaimer">${esc(T.fxModalDisclaimer)}</p>
  `;
}

function openFxModal() {
  renderFxModalBody();
  $('#fx-modal').classList.remove('is-hidden');
  syncBodyScrollLock();
}

function renderModePillsHtml(x, showMissing = true) {
  return ALL_MODES.map(m => {
    if (x.modes.includes(m)) {
      return `<span class="mode-pill">${esc(m)}</span>`;
    }
    if (!showMissing) return '';
    const reason = (x.modeUnavailable && x.modeUnavailable[m]) || T.modeNoInfo;
    return `<span class="mode-pill is-unavail" title="${esc((x.steps && x.steps[m] && x.steps[m][0]) || T.modeNoRef)}">${esc(m)} · ${esc(reason)}</span>`;
  }).join('');
}

function formatModesText(x) {
  return ALL_MODES.map(m => {
    if (x.modes.includes(m)) return T.modeVerified(m);
    const reason = (x.modeUnavailable && x.modeUnavailable[m]) || T.modeNoInfo;
    return T.modeUnavail(m, reason);
  }).join(T.modeJoin);
}

const typeOf = x => x.kind.startsWith('MVNO')
  ? 'mvno'
  : (x.kind.includes('MNO') && !/未核实|unverified/i.test(x.kind) ? 'mno' : 'other');

const statusLabel = x => x.status === 'partial'
  ? (x.review ? T.statusReviewedPartial : T.statusPartial)
  : (x.status === 'conditional' ? T.statusConditional : T.statusVerified);

const statusClass = x => x.status === 'partial'
  ? 'status-partial'
  : (x.status === 'conditional' ? 'status-conditional' : 'status-verified');

const registrySubjects = r => r ? [...(r.operators || []), ...(r.brandSubjects || [])] : [];

function isoBadgeHtml(countryId, size = 'md') {
  const m = ISO_META[countryId] || { code: String(countryId || '').toUpperCase().slice(0, 2), accent: '#1552df' };
  return `<span class="iso-badge ${size}" aria-hidden="true"><span class="iso-dot" style="background:${m.accent}"></span>${esc(m.code)}</span>`;
}

function getFilteredItems(ignoreCountryFocus = false) {
  const q = state.search.trim().toLowerCase();
  return data.items.filter(x => {
    if (state.continent && x.continent !== state.continent) return false;
    if (!ignoreCountryFocus && state.focusedCountry && x.countryId !== state.focusedCountry) return false;
    if (state.mode && !x.modes.includes(state.mode)) return false;
    if (state.operator && typeOf(x) !== state.operator) return false;
    if (state.number === 'direct' && x.numberStatus === 'conditional') return false;
    if (state.number === 'conditional' && x.numberStatus !== 'conditional') return false;
    if (state.verifiedOnly && x.status === 'partial') return false;
    if (q) {
      const m = ISO_META[x.countryId] || {};
      const blob = [
        x.country, x.continent, x.provider, x.network, x.kind, x.number,
        x.price, x.validity, x.includes, x.notes || '', m.code || '', m.dial || '',
        ...(x.keep || [])
      ].join(' ').toLowerCase();
      if (!blob.includes(q)) return false;
    }
    return true;
  });
}

function getVisibleCountries(rows, ignoreCountryFocus = false) {
  return data.countries.filter(c => {
    if (state.continent && c.continent !== state.continent) return false;
    if (!ignoreCountryFocus && state.focusedCountry && c.id !== state.focusedCountry) return false;
    return rows.some(x => x.countryId === c.id);
  });
}

function setNav(targetNav) {
  state.nav = targetNav;
  document.querySelectorAll('.nav-tab').forEach(btn => {
    const active = btn.dataset.nav === state.nav;
    btn.classList.toggle('is-active', active);
    if (active) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  $('#view-directory').classList.toggle('is-hidden', state.nav !== 'directory');
  $('#view-retention').classList.toggle('is-hidden', state.nav !== 'retention');
  $('#view-guide').classList.toggle('is-hidden', state.nav !== 'guide');
  if (state.nav === 'retention') renderRetention();
}

function renderQuickChips() {
  const wrap = $('#quick-chips');
  const hotCountries = HOT_COUNTRY_IDS
    .map(id => data.countries.find(c => c.id === id))
    .filter(Boolean);

  wrap.innerHTML = `<span class="quick-label">${esc(T.quickLabel)}</span>` +
    `<button type="button" class="quick-chip ${!state.focusedCountry ? 'is-active' : ''}" data-quick-country="">${esc(T.allCountries)} <span class="cnt">${data.countries.length}</span></button>` +
    hotCountries.map(c => {
      const cnt = data.items.filter(x => x.countryId === c.id).length;
      const code = ISO_META[c.id]?.code || '';
      const active = state.focusedCountry === c.id;
      return `<button type="button" class="quick-chip ${active ? 'is-active' : ''}" data-quick-country="${c.id}">${esc(code)} ${esc(c.name)}${cnt > 1 ? ` <span class="cnt">${cnt}</span>` : ''}</button>`;
    }).join('');

  wrap.querySelectorAll('[data-quick-country]').forEach(btn => {
    btn.onclick = () => {
      state.focusedCountry = btn.dataset.quickCountry;
      if (state.focusedCountry) state.continent = '';
      renderDirectory();
    };
  });
}

function renderContinentBar() {
  const bar = $('#continent-bar');
  const tabs = [
    { label: T.allContinents, val: '', count: data.items.length },
    ...CONTINENTS.map(c => ({ label: c, val: c, count: data.items.filter(x => x.continent === c).length }))
  ];
  bar.innerHTML = tabs.map(t => {
    const active = state.continent === t.val;
    return `<button type="button" class="cont-btn ${active ? 'is-active' : ''}" data-continent="${t.val}" aria-pressed="${active}">
      ${esc(t.label)}<span class="cnt">${t.count}</span>
    </button>`;
  }).join('');

  bar.querySelectorAll('[data-continent]').forEach(btn => {
    btn.onclick = () => {
      state.continent = btn.dataset.continent;
      if (state.focusedCountry) {
        const fc = data.countries.find(c => c.id === state.focusedCountry);
        if (fc && state.continent && fc.continent !== state.continent) state.focusedCountry = '';
      }
      renderDirectory();
    };
  });
}

function renderSidebar(allRowsNoFocus, allCountriesNoFocus) {
  const sidebar = $('#country-sidebar');
  const mobileStrip = $('#mobile-country-strip');
  $('#sidebar-all-btn').classList.toggle('is-hidden', !state.focusedCountry);

  const enriched = allCountriesNoFocus.map(c => ({
    ...c,
    count: allRowsNoFocus.filter(x => x.countryId === c.id).length
  }));

  const sq = state.sidebarQuery.trim().toLowerCase();
  const sidebarList = sq ? enriched.filter(c => {
    const m = ISO_META[c.id] || {};
    return [c.name, c.continent, m.code || '', m.dial || ''].join(' ').toLowerCase().includes(sq);
  }) : enriched;

  sidebar.innerHTML = CONTINENTS.map(cont => {
    const group = sidebarList.filter(c => c.continent === cont);
    if (!group.length) return '';
    return `<div class="sidebar-group">
      <div class="sidebar-group-title">${esc(cont)} (${group.length})</div>
      ${group.map(c => {
        const active = state.focusedCountry === c.id;
        return `<button type="button" class="sidebar-item ${active ? 'is-active' : ''}" data-focus-country="${c.id}">
          <span class="sidebar-item-left">${isoBadgeHtml(c.id, 'sm')}<span class="sidebar-item-name">${esc(c.name)}</span></span>
          <span class="sidebar-count">${c.count || T.sidebarDirectory}</span>
        </button>`;
      }).join('')}
    </div>`;
  }).join('') || `<p class="card-meta" style="padding:10px 6px">${esc(T.sidebarEmpty)}</p>`;

  mobileStrip.innerHTML = `<button type="button" class="mob-country-btn is-all ${!state.focusedCountry ? 'is-active' : ''}" data-focus-country="">${esc(T.mobAll(enriched.length))}</button>` +
    enriched.map(c => {
      const active = state.focusedCountry === c.id;
      const code = ISO_META[c.id]?.code || '';
      return `<button type="button" class="mob-country-btn ${active ? 'is-active' : ''}" data-focus-country="${c.id}">
        <span>${esc(code)} ${esc(c.name)}</span>
        <span class="tabular" style="opacity:.75">${c.count || T.sidebarDirectory}</span>
      </button>`;
    }).join('');

  document.querySelectorAll('[data-focus-country]').forEach(btn => {
    btn.onclick = () => {
      const cid = btn.dataset.focusCountry;
      state.focusedCountry = (state.focusedCountry === cid) ? '' : cid;
      renderDirectory();
    };
  });
}

function renderCardHtml(x) {
  const compared = state.compareIds.includes(x.id);
  const dial = ISO_META[x.countryId]?.dial || '';
  const warnKeep = x.status !== 'verified' || /不能|不会|30天|不可恢复|不支持暂停|cannot|will not|30 days|non-recoverable|not supported|no pause|tourist/i.test(x.keep[0] || '');
  return `<article class="product-card ${compared ? 'is-compared' : ''}" id="product-${x.id}">
    <div class="card-body">
      <div class="card-top">
        <div class="card-title-wrap">
          <button type="button" class="card-title-btn" data-open-detail="${x.id}">
            <h4>${esc(x.provider)}</h4>
          </button>
          <p class="card-kind" title="${esc(x.kind)}">${esc(x.kind)}</p>
        </div>
        <span class="status-pill ${statusClass(x)}">${statusLabel(x)}</span>
      </div>

      <div class="card-tags">
        ${renderModePillsHtml(x, true)}
        ${dial ? `<span class="dial-pill">${esc(dial)}</span>` : ''}
        <span class="card-net" title="${esc(x.network)}">${esc(T.hostNetPrefix)}${esc(x.network.split(/[；;]/)[0].trim())}</span>
      </div>

      <div class="metrics-box">
        <div class="metric-cell">
          <div class="metric-label">${esc(T.priceLabel)}</div>
          <div class="metric-val is-strong" title="${esc(x.price)}">${esc(x.price)}</div>
          ${(() => { const s = extractCnySummary(x.price, x.countryId); return s ? `<div class="cny-summary-pill" title="${esc(T.fxTitle(fxState.source))}">${esc(s)}</div>` : ''; })()}
        </div>
        <div class="metric-cell">
          <div class="metric-label">${esc(T.validityLabel)}</div>
          <div class="metric-val" title="${esc(x.validity)}">${esc(x.validity)}</div>
        </div>
      </div>

      <div class="keep-callout ${warnKeep ? 'is-warn' : ''}">
        <div class="keep-head">
          <strong>${esc(T.keepHead)}</strong>
          <span>${esc(T.keepCount(x.keep.length))}</span>
        </div>
        <p title="${esc(x.keep[0])}">${annotateCnyHtml(x.keep[0], x.countryId)}</p>
      </div>
    </div>

    <div class="card-footer">
      <span class="card-meta">${esc(T.cardMeta(x.checked, x.sources.length))}</span>
      <div class="card-actions">
        <button type="button" class="ghost-btn compact ${compared ? 'is-active' : ''}" data-toggle-compare="${x.id}">${esc(compared ? T.comparedBtn : T.compareBtn)}</button>
        <button type="button" class="soft-btn" data-open-detail="${x.id}">${esc(T.detailStepsBtn)}</button>
      </div>
    </div>
  </article>`;
}

function renderTableHtml(rows) {
  return `<div class="table-card"><div class="table-scroll">
    <table class="data-table">
      <thead>
        <tr>
          <th scope="col" style="width:24%">${esc(T.thCountryProd)}</th>
          <th scope="col" style="width:12%">${esc(T.thModes)}</th>
          <th scope="col" style="width:20%">${esc(T.thPrice)}</th>
          <th scope="col" style="width:26%">${esc(T.thKeep)}</th>
          <th scope="col" style="width:10%">${esc(T.thStatus)}</th>
          <th scope="col" style="width:8%;text-align:right">${esc(T.thOps)}</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(x => {
          const compared = state.compareIds.includes(x.id);
          return `<tr id="product-${x.id}">
            <td>
              <div class="table-item-cell">
                ${isoBadgeHtml(x.countryId, 'sm')}
                <div>
                  <button type="button" class="table-item-btn" data-open-detail="${x.id}">${esc(x.provider)}</button>
                  <span class="table-sub">${esc(x.country)} · ${esc(x.network.split(/[；;]/)[0].trim())}</span>
                </div>
              </div>
            </td>
            <td><div class="table-modes">${renderModePillsHtml(x, true)}</div></td>
            <td class="table-price">${annotateCnyHtml(x.price, x.countryId)}</td>
            <td class="table-keep">${annotateCnyHtml(x.keep[0], x.countryId)}</td>
            <td><span class="status-pill ${statusClass(x)}">${statusLabel(x)}</span></td>
            <td class="table-ops">
              <button type="button" class="link-btn" data-open-detail="${x.id}">${esc(T.tableDetailBtn)}</button>
              <button type="button" class="subtle-btn" data-toggle-compare="${x.id}">${esc(compared ? T.comparedBtn : T.compareBtn)}</button>
            </td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>
  </div></div>`;
}

function renderDirectory() {
  renderContinentBar();
  renderQuickChips();
  $('#view-grid-btn').classList.toggle('is-active', state.view === 'grid');
  $('#view-table-btn').classList.toggle('is-active', state.view === 'table');

  const allRowsNoFocus = getFilteredItems(true);
  const allCountriesNoFocus = getVisibleCountries(allRowsNoFocus, true);
  const rows = getFilteredItems(false);
  const countries = getVisibleCountries(rows, false).sort((a, b) => CONTINENTS.indexOf(a.continent) - CONTINENTS.indexOf(b.continent));

  renderSidebar(allRowsNoFocus, allCountriesNoFocus);

  $('#result-status').textContent = T.resultStatus(countries.length, data.countries.length, rows.length, data.items.length);
  const hasFilter = Boolean(state.continent || state.focusedCountry || state.search || state.mode || state.operator || state.number || state.verifiedOnly);
  $('#reset-filters-btn').classList.toggle('is-hidden', !hasFilter);
  $('#clear-search-btn').classList.toggle('is-hidden', !state.search);

  const fb = $('#focus-banner');
  if (state.focusedCountry) {
    const fc = data.countries.find(c => c.id === state.focusedCountry);
    if (fc) {
      const total = data.items.filter(x => x.countryId === fc.id).length;
      fb.classList.remove('is-hidden');
      $('#focus-banner-text').textContent = T.focusBanner(fc.name, rows.length, total);
    } else {
      fb.classList.add('is-hidden');
    }
  } else {
    fb.classList.add('is-hidden');
  }

  const container = $('#results-container');
  if (!countries.length) {
    container.innerHTML = `<div class="empty-box">
      <h3>${esc(T.emptyTitle)}</h3>
      <p>${esc(T.emptyDesc)}</p>
      <button type="button" class="primary-btn" id="empty-reset-btn">${esc(T.emptyReset)}</button>
    </div>`;
    $('#empty-reset-btn').onclick = resetAllFilters;
    return;
  }

  if (state.view === 'table' && rows.length) {
    container.innerHTML = renderTableHtml(rows);
  } else {
    container.innerHTML = countries.map(c => {
      const cRows = rows.filter(x => x.countryId === c.id);
      const total = data.items.filter(x => x.countryId === c.id).length;

      return `<section class="country-section" id="${c.id}">
        <div class="country-header">
          <div class="country-header-left">
            ${isoBadgeHtml(c.id, 'md')}
            <div>
              <div class="country-title-row">
                <h3>${esc(c.name)}</h3>
                <span class="count-pill">${esc(T.countPill(cRows.length, total))}</span>
              </div>
              <p class="country-sub">${esc(T.countrySub(c.continent))}</p>
            </div>
          </div>
        </div>
        <div class="cards-grid">${cRows.map(renderCardHtml).join('')}</div>
      </section>`;
    }).join('');
  }

  container.querySelectorAll('[data-open-detail]').forEach(btn => {
    btn.onclick = () => openDrawer(btn.dataset.openDetail);
  });
  container.querySelectorAll('[data-toggle-compare]').forEach(btn => {
    btn.onclick = () => toggleCompare(btn.dataset.toggleCompare);
  });
}

function openDrawer(id, updateHash = true) {
  const x = data.items.find(i => i.id === id);
  if (!x) return;
  state.drawerId = id;
  state.drawerStepMode = (state.mode && x.modes.includes(state.mode)) ? state.mode : x.modes[0];

  $('#drawer-badges').innerHTML = `
    ${isoBadgeHtml(x.countryId, 'sm')}
    <span>${esc(x.country)} · ${esc(x.continent)}</span>
    <span class="status-pill ${statusClass(x)}">${statusLabel(x)}</span>
  `;
  $('#drawer-title').textContent = x.provider;
  $('#drawer-subtitle').textContent = x.kind;

  syncDrawerCompareBtn();
  renderDrawerBody(x);

  const drawer = $('#detail-drawer');
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function syncDrawerCompareBtn() {
  const btn = $('#drawer-compare-btn');
  if (!state.drawerId) return;
  const active = state.compareIds.includes(state.drawerId);
  btn.textContent = active ? T.comparedBtn : T.compareBtn;
  btn.classList.toggle('is-active', active);
}

function renderDrawerBody(x) {
  const activeMode = state.drawerStepMode || x.modes[0] || ALL_MODES[1];
  const modeConfirmed = x.modes.includes(activeMode);
  const steps = (x.steps && x.steps[activeMode]) || [T.fallbackStep];
  const body = $('#drawer-body');
  body.innerHTML = `
    <dl class="drawer-facts">
      <div class="drawer-fact wide">
        <dt>${esc(T.drawerModesLabel)}</dt>
        <dd><div class="card-tags">${renderModePillsHtml(x, true)}</div></dd>
      </div>
      <div class="drawer-fact wide">
        <dt>${esc(T.drawerNumberLabel)}</dt>
        <dd class="strong">${esc(x.number)}</dd>
      </div>
      <div class="drawer-fact">
        <dt>${esc(T.drawerPriceLabel)}</dt>
        <dd class="strong">${annotateCnyHtml(x.price, x.countryId)}</dd>
      </div>
      <div class="drawer-fact">
        <dt>${esc(T.drawerValidityLabel)}</dt>
        <dd>${esc(x.validity)}</dd>
      </div>
      <div class="drawer-fact wide">
        <dt>${esc(T.drawerNetworkLabel)}</dt>
        <dd>${esc(x.network)}</dd>
      </div>
      <div class="drawer-fact wide">
        <dt>${esc(T.drawerIncludesLabel)}</dt>
        <dd>${annotateCnyHtml(x.includes, x.countryId)}</dd>
      </div>
    </dl>

    <section>
      <div class="drawer-sec-head"><h3 class="drawer-sec-title">${esc(T.drawerKeepTitle)}</h3></div>
      <ul class="keep-list">
        ${x.keep.map((k, idx) => `<li><span class="keep-num">${idx + 1}</span><span>${annotateCnyHtml(k, x.countryId)}</span></li>`).join('')}
      </ul>
    </section>

    <section>
      <div class="drawer-sec-head">
        <h3 class="drawer-sec-title">${esc(T.drawerStepsTitle)}</h3>
        <div class="step-tabs" role="tablist">
          ${ALL_MODES.map(m => {
            const ok = x.modes.includes(m);
            const reason = (x.modeUnavailable && x.modeUnavailable[m]) || T.modeNoInfo;
            const label = ok ? m : T.modeUnavail(m, reason);
            return `<button type="button" role="tab" aria-selected="${m === activeMode}" class="step-tab-btn ${m === activeMode ? 'is-active' : ''}" data-step-tab="${esc(m)}">${esc(label)}</button>`;
          }).join('')}
        </div>
      </div>
      ${modeConfirmed
        ? `<ol class="steps-list">
            ${steps.map((s, idx) => `<li><span class="step-num">${idx + 1}</span><span>${esc(s)}</span></li>`).join('')}
          </ol>`
        : `<div class="step-empty-box">${esc(steps[0])}</div>`}
    </section>

    ${x.review ? `<section class="review-box" aria-label="${esc(T.drawerReviewAria)}">
      <div class="review-box-head">${esc(T.drawerReviewHead(x.review.checked))}</div>
      <p>${esc(x.review.summary)}</p>
      ${x.review.pending && x.review.pending.length ? `<div class="review-pending"><strong>${esc(T.drawerReviewPending)}</strong>${x.review.pending.map(esc).join(T.drawerReviewJoin)}${IS_EN ? '.' : '。'}</div>` : ''}
    </section>` : ''}

    ${x.notes ? `<section class="notes-box">
      <strong>${esc(T.drawerNotesTitle)}</strong>
      ${esc(x.notes)}
    </section>` : ''}

    <section class="sources-wrap">
      <div class="sources-title">${esc(T.drawerSourcesTitle(x.checked))}</div>
      <div class="sources-list">
        ${x.sources.map(s => `<a class="source-chip" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} <span aria-hidden="true">↗</span></a>`).join('')}
      </div>
    </section>
  `;

  body.querySelectorAll('[data-step-tab]').forEach(btn => {
    btn.onclick = () => {
      state.drawerStepMode = btn.dataset.stepTab;
      renderDrawerBody(x);
    };
  });
}

function closeDrawer() {
  const drawer = $('#detail-drawer');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  state.drawerId = null;
  if (location.hash.startsWith('#product-')) {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  }
  syncBodyScrollLock();
}

function syncBodyScrollLock() {
  const anyOpen = $('#detail-drawer').classList.contains('is-open') ||
    !$('#compare-modal').classList.contains('is-hidden') ||
    !$('#fx-modal').classList.contains('is-hidden');
  document.body.style.overflow = anyOpen ? 'hidden' : '';
}

function toggleCompare(id) {
  const idx = state.compareIds.indexOf(id);
  if (idx >= 0) {
    state.compareIds.splice(idx, 1);
  } else {
    if (state.compareIds.length >= 3) state.compareIds.shift();
    state.compareIds.push(id);
  }
  renderCompareDock();
  syncDrawerCompareBtn();
  renderDirectory();
}

function renderCompareDock() {
  const dock = $('#compare-dock');
  const btt = $('#back-to-top');
  if (!state.compareIds.length) {
    dock.classList.add('is-hidden');
    if (btt) btt.classList.remove('has-dock');
    return;
  }
  dock.classList.remove('is-hidden');
  if (btt) btt.classList.add('has-dock');
  $('#compare-count-label').textContent = T.compareCount(state.compareIds.length);
  $('#compare-chips').innerHTML = state.compareIds.map(id => {
    const x = data.items.find(i => i.id === id);
    if (!x) return '';
    return `<span class="compare-chip">
      <span title="${esc(x.provider)}">${esc(x.provider)}</span>
      <button type="button" data-rm-cmp="${id}" aria-label="${esc(T.removeCompareAria)}">×</button>
    </span>`;
  }).join('');
  dock.querySelectorAll('[data-rm-cmp]').forEach(btn => {
    btn.onclick = () => toggleCompare(btn.dataset.rmCmp);
  });
}

function openCompareModal() {
  if (!state.compareIds.length) return;
  const cols = state.compareIds.map(id => data.items.find(i => i.id === id)).filter(Boolean);
  const f = T.cmpFields;
  const fields = [
    [f[0], x => esc(`${ISO_META[x.countryId]?.code || ''} ${x.country}`)],
    [f[1], x => esc(formatModesText(x))],
    [f[2], x => esc(statusLabel(x))],
    [f[3], x => esc(x.number)],
    [f[4], x => annotateCnyHtml(x.price, x.countryId)],
    [f[5], x => esc(x.validity)],
    [f[6], x => annotateCnyHtml(x.keep[0], x.countryId)],
    [f[7], x => esc(x.network)],
    [f[8], x => annotateCnyHtml(x.includes, x.countryId)],
    [f[9], x => esc(x.kind)],
    [f[10], x => esc(T.cmpSources(x.sources.length, x.checked))]
  ];

  $('#compare-body').innerHTML = `<div class="table-scroll">
    <table class="compare-table">
      <thead>
        <tr>
          <th class="cmp-label">${esc(T.cmpHeader)}</th>
          ${cols.map(x => `<th>${esc(x.provider)}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        ${fields.map(([label, fn]) => `<tr>
          <td class="cmp-label">${esc(label)}</td>
          ${cols.map(x => `<td>${fn(x)}</td>`).join('')}
        </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
  $('#compare-modal').classList.remove('is-hidden');
  syncBodyScrollLock();
}

function getActiveRetention() {
  return (data && Array.isArray(data.quickRetention) && data.quickRetention.length)
    ? data.quickRetention
    : QUICK_RETENTION;
}

function renderRetention() {
  const tags = T.retTags;
  const tagBar = $('#ret-tags');
  tagBar.innerHTML = tags.map(t => {
    const active = state.retTag === t;
    return `<button type="button" class="ret-tag-btn ${active ? 'is-active' : ''}" data-ret-tag="${esc(t)}">${esc(t || T.retAllTag)}</button>`;
  }).join('');
  tagBar.querySelectorAll('[data-ret-tag]').forEach(btn => {
    btn.onclick = () => { state.retTag = btn.dataset.retTag; renderRetention(); };
  });

  const q = state.retSearch.trim().toLowerCase();
  const rows = getActiveRetention().filter(([id, tag, action, after]) => {
    if (state.retTag && tag !== state.retTag) return false;
    const x = data.items.find(i => i.id === id);
    if (!x) return false;
    if (q && ![x.country, x.provider, tag, action, after, ISO_META[x.countryId]?.code || ''].join(' ').toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  const tagClass = t => (t === '游客受限' || t === 'Tourist Limit')
    ? 'status-conditional'
    : ((t === '月租维持' || t === 'Monthly Plan') ? 'status-partial' : 'status-verified');

  const tbody = $('#ret-tbody');
  tbody.innerHTML = rows.map(([id, tag, action, after]) => {
    const x = data.items.find(i => i.id === id);
    return `<tr>
      <td>
        <div class="table-item-cell">
          ${isoBadgeHtml(x.countryId, 'sm')}
          <div>
            <button type="button" class="table-item-btn" data-ret-open="${x.id}">${esc(x.country)}</button>
            <span class="table-sub">${esc(x.provider)}</span>
          </div>
        </div>
      </td>
      <td><span class="status-pill ${tagClass(tag)}">${esc(tag)}</span></td>
      <td style="color:var(--ink)">${annotateCnyHtml(action, x.countryId)}</td>
      <td>${annotateCnyHtml(after, x.countryId)}</td>
    </tr>`;
  }).join('') || `<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:28px">${esc(T.retEmpty)}</td></tr>`;

  tbody.querySelectorAll('[data-ret-open]').forEach(btn => {
    btn.onclick = () => openDrawer(btn.dataset.retOpen);
  });
}

function resetAllFilters() {
  state.continent = '';
  state.focusedCountry = '';
  state.search = '';
  state.mode = '';
  state.operator = '';
  state.number = '';
  state.verifiedOnly = false;
  $('#search-input').value = '';
  $('#filter-mode').value = '';
  $('#filter-operator').value = '';
  $('#filter-number').value = '';
  $('#filter-verified').checked = false;
  renderDirectory();
}

function exportCsv() {
  const rows = getFilteredItems(false);
  const sep = IS_EN ? '; ' : '；';
  const colon = IS_EN ? ': ' : '：';
  const csv = [
    T.csvHeaders,
    ...rows.map(x => [
      x.continent,
      x.country,
      x.provider,
      x.modes.join(' / '),
      x.number,
      x.kind,
      x.network,
      x.price,
      x.validity,
      x.includes,
      x.keep.join(sep),
      Object.entries(x.steps || {}).map(([k, v]) => `${k}${colon}${v.map((t, i) => `${i + 1}. ${t}`).join(' ')}`).join(sep),
      x.notes || '',
      statusLabel(x),
      x.numberStatus === 'conditional' ? T.csvNumConditional : T.csvNumDirect,
      x.checked,
      x.review?.summary || '',
      (x.review?.pending || []).join(sep),
      (x.sources || []).map(s => `${s.label} ${s.url}`).join(sep)
    ])
  ].map(row => row.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');

  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  a.download = T.csvFilename(data.checked);
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function handleHashNavigation() {
  const hash = location.hash.slice(1);
  if (!hash) return;
  if (hash === 'retention') {
    setNav('retention');
    return;
  }
  if (hash === 'disclaimer' || hash === 'reading' || hash === 'guide') {
    setNav('guide');
    return;
  }
  if (hash.startsWith('product-')) {
    const id = hash.slice('product-'.length);
    if (data.items.some(x => x.id === id)) {
      setNav('directory');
      openDrawer(id, false);
    }
    return;
  }
  if (data.countries.some(c => c.id === hash)) {
    setNav('directory');
    state.focusedCountry = hash;
    state.continent = '';
    renderDirectory();
  }
}

function syncThemeColorMeta() {
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? '#0b1220' : '#f4f7fb');
}

function bindEvents() {
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.onclick = () => {
      setNav(btn.dataset.nav);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });
  $('#brand-home').onclick = e => {
    e.preventDefault();
    setNav('directory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  $('#theme-toggle').onclick = () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('sim-guide-theme', next); } catch (e) {}
    syncThemeColorMeta();
  };

  $('#cny-toggle').onclick = () => {
    state.showCny = !state.showCny;
    try { localStorage.setItem('sim-guide-cny', state.showCny ? '1' : '0'); } catch (e) {}
    syncCnyToggleUi();
    rerenderAllViews();
  };
  $('#fx-info-btn').onclick = openFxModal;
  $('#fx-close').onclick = () => { $('#fx-modal').classList.add('is-hidden'); syncBodyScrollLock(); };
  $('#fx-modal').onclick = e => { if (e.target.id === 'fx-modal') { $('#fx-modal').classList.add('is-hidden'); syncBodyScrollLock(); } };

  $('#search-form').onsubmit = e => e.preventDefault();
  $('#search-input').oninput = e => { state.search = e.target.value; renderDirectory(); };
  $('#clear-search-btn').onclick = () => { state.search = ''; $('#search-input').value = ''; renderDirectory(); };
  $('#filter-mode').onchange = e => { state.mode = e.target.value; renderDirectory(); };
  $('#filter-operator').onchange = e => { state.operator = e.target.value; renderDirectory(); };
  $('#filter-number').onchange = e => { state.number = e.target.value; renderDirectory(); };
  $('#filter-verified').onchange = e => { state.verifiedOnly = e.target.checked; renderDirectory(); };
  $('#reset-filters-btn').onclick = resetAllFilters;
  $('#exit-focus-btn').onclick = () => { state.focusedCountry = ''; renderDirectory(); };
  $('#sidebar-all-btn').onclick = () => { state.focusedCountry = ''; renderDirectory(); };
  $('#sidebar-search').oninput = e => { state.sidebarQuery = e.target.value; renderSidebar(getFilteredItems(true), getVisibleCountries(getFilteredItems(true), true)); };
  const btt = $('#back-to-top');
  btt.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  window.addEventListener('scroll', () => {
    btt.classList.toggle('is-visible', window.scrollY > 480);
  }, { passive: true });

  $('#view-grid-btn').onclick = () => { state.view = 'grid'; renderDirectory(); };
  $('#view-table-btn').onclick = () => { state.view = 'table'; renderDirectory(); };

  $('#toggle-tips-btn').onclick = () => {
    const hidden = $('#tips-body').classList.toggle('is-hidden');
    $('#toggle-tips-btn').setAttribute('aria-expanded', String(!hidden));
    const labelSpan = $('#tips-chevron span');
    if (labelSpan) labelSpan.textContent = hidden ? T.tipsShow : T.tipsHide;
  };

  document.querySelectorAll('a[href="en.html"], a[href="index.html"]').forEach(link => {
    link.addEventListener('click', () => {
      const base = link.getAttribute('href').split('#')[0];
      let h = '';
      if (state.drawerId) h = `#product-${state.drawerId}`;
      else if (state.nav === 'retention') h = '#retention';
      else if (state.nav === 'guide') h = '#guide';
      else if (state.focusedCountry) h = `#${state.focusedCountry}`;
      link.setAttribute('href', h ? `${base}${h}` : base);
    });
  });

  $('#ret-search').oninput = e => { state.retSearch = e.target.value; renderRetention(); };
  $('#export-csv-btn').onclick = exportCsv;
  $('#footer-export-btn').onclick = exportCsv;
  $('#print-btn').onclick = () => window.print();
  $('#footer-open-disclaimer').onclick = () => {
    setNav('guide');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  $('#drawer-close').onclick = closeDrawer;
  $('#detail-drawer').onclick = e => { if (e.target.id === 'detail-drawer') closeDrawer(); };
  $('#drawer-compare-btn').onclick = () => { if (state.drawerId) toggleCompare(state.drawerId); };
  $('#drawer-copy-link').onclick = async e => {
    const btn = e.currentTarget;
    const url = `${location.origin}${location.pathname}#product-${state.drawerId}`;
    try {
      await navigator.clipboard.writeText(url);
      btn.textContent = T.copied;
    } catch {
      btn.textContent = T.urlUpdated;
    }
    setTimeout(() => { btn.textContent = T.copyLink; }, 1600);
  };

  $('#clear-compare-btn').onclick = () => { state.compareIds = []; renderCompareDock(); syncDrawerCompareBtn(); renderDirectory(); };
  $('#open-compare-btn').onclick = openCompareModal;
  $('#compare-close').onclick = () => { $('#compare-modal').classList.add('is-hidden'); syncBodyScrollLock(); };
  $('#compare-modal').onclick = e => { if (e.target.id === 'compare-modal') { $('#compare-modal').classList.add('is-hidden'); syncBodyScrollLock(); } };

  document.addEventListener('keydown', e => {
    if ($('#activation-notice')?.open) return;
    if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) && state.nav === 'directory') {
      e.preventDefault();
      $('#search-input').focus();
    }
    if (e.key === 'Escape') {
      closeDrawer();
      $('#compare-modal').classList.add('is-hidden');
      $('#fx-modal').classList.add('is-hidden');
      syncBodyScrollLock();
    }
  });

  window.addEventListener('hashchange', handleHashNavigation);
}

async function init() {
  syncThemeColorMeta();
  try {
    const res = await fetch(DATA_FILE);
    if (!res.ok) throw new Error('load failed');
    data = await res.json();

    $('#stat-countries').textContent = data.countries.length;
    $('#stat-profiles').textContent = data.items.length;
    $('#stat-reviewed').textContent = data.items.filter(x => x.review).length;
    $('#stat-retention').textContent = getActiveRetention().length;
    if (data.checked) {
      $('#checked-date').textContent = data.checked;
      $('#checked-date').setAttribute('datetime', data.checked);
      $('#footer-checked').textContent = data.checked;
    }

    bindEvents();
    syncCnyToggleUi();
    renderDirectory();
    renderRetention();
    handleHashNavigation();
  } catch (err) {
    $('#result-status').textContent = T.loadFailedStatus;
    $('#results-container').innerHTML = `<div class="empty-box">
      <h3>${esc(T.loadFailedTitle)}</h3>
      <p>${T.loadFailedDesc}</p>
    </div>`;
  }
}

init();
