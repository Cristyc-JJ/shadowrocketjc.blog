export interface BrandRecord {
  slug: string;
  order: number;
  name: string;
  englishName: string;
  monogram: string;
  accentColor: string;
  isFeaturedPrimary: boolean;
  tagline: string;
  summary: string;
  positioning: string;
  operationInfo: string;
  entryInfo: string;
  plansSummary: string;
  price: string;
  billingOptions: string;
  monthlyTraffic: string;
  trafficCycle: string;
  multiplier: string;
  routeType: string;
  regions: string;
  protocols: string;
  clients: string;
  deviceLimit: string;
  paymentMethods: string;
  refundPolicy: string;
  trialPolicy: string;
  supportMethod: string;
  pros: string[];
  cons: string[];
  shadowrocketFit: string;
  iosFit: string;
  shadowrocketGuide: string[];
  useCases: string[];
  highlights: string[];
  faq: { q: string; a: string }[];
  registerUrl: string;
  dataSource: string;
  verifiedAt: string;
  categoryTags: ('shadowrocket' | 'iphone' | 'stable' | 'cheap' | 'dedicated' | 'monthly' | 'annual')[];
}

const ENTRY_NOTE = '以下链接为本站收录的推广注册入口（非独立核验的官方品牌主页），实际面板域名与活动以跳转后实时页面为准。';

function makeSecondaryBrand(
  partial: Pick<
    BrandRecord,
    'slug' | 'order' | 'name' | 'englishName' | 'monogram' | 'accentColor' | 'tagline' | 'summary' | 'registerUrl' | 'categoryTags' | 'useCases' | 'highlights' | 'faq'
  >,
): BrandRecord {
  return {
    ...partial,
    isFeaturedPrimary: false,
    positioning: '本站 12 家机场品牌数据库客观收录成员（不设同等商业推荐排名）',
    operationInfo: '待核实（未公开披露运营主体与成立年限）',
    entryInfo: ENTRY_NOTE,
    plansSummary: '以注册入口面板实时展示的套餐档位为准（待核实）',
    price: '待核实（请以注册面板实时定价为准）',
    billingOptions: '月付 / 年付 / 一次性套餐支持情况待核实',
    monthlyTraffic: '待核实',
    trafficCycle: '待核实（通常按订阅周期重置，以面板说明为准）',
    multiplier: '待核实（导入订阅后请留意节点名称后缀倍率标识）',
    routeType: '待核实（具体中转或专线架构以官网公告为准）',
    regions: '待核实（以订阅拉取后的实时节点列表为准）',
    protocols: '支持通用订阅兼容协议（具体协议列表待核实）',
    clients: 'Shadowrocket（小火箭）、Clash 系列（具体支持列表以面板为准）',
    deviceLimit: '待核实（下单前请核对面板设备数与 IP 限制条款）',
    paymentMethods: '待核实（以结账页面实际开放渠道为准）',
    refundPolicy: '待核实（购买前请先阅读服务条款，新手建议优先短周期验证）',
    trialPolicy: '待核实（是否有试用或体验档位以面板实时显示为准）',
    supportMethod: '面板工单或站内公告（具体响应时效待核实）',
    pros: [
      '已纳入本站 12 家统一档案库，保留精确注册入口与核验时间',
      '支持标准订阅导入流程，可配合 iPhone Shadowrocket 使用',
    ],
    cons: [
      '公开可核实的详细套餐价格、倍率与退款条款仍待核实',
      '首次使用建议先确认短周期方案，避免直接大额预付',
    ],
    shadowrocketFit: '支持通用订阅导入 Shadowrocket',
    iosFit: '适配 iPhone / iPad 日常代理与规则分流需求',
    shadowrocketGuide: [
      '通过本页提供的推广注册入口完成账号注册并登录面板。',
      '在用户中心确认当前套餐状态与可用订阅地址。',
      '复制订阅链接，打开 Shadowrocket 点击右上角「+」，类型选 Subscribe 粘贴保存。',
      '将全局路由设为「配置」，执行连通性测试后选择 1x 倍率可用节点连接。',
    ],
    dataSource: '推广注册入口公开信息及本站资料整理（未核实项均已标注待核实）',
    verifiedAt: '2026-12-14',
  };
}

export const BRANDS: BrandRecord[] = [
  {
    slug: 'bianyuanjiedian',
    order: 1,
    name: '边缘节点',
    englishName: 'EdgeNova',
    monogram: 'EN',
    accentColor: '#2563eb',
    isFeaturedPrimary: true,
    tagline: '本站唯一重点推荐品牌 · 适配 Shadowrocket 与 iPhone 订阅导入',
    summary:
      '边缘节点（EdgeNova）是本站唯一重点商业推荐品牌，提供用户面板与 Shadowrocket 便捷订阅导入入口，适合希望在 iPhone 与 iPad 上建立清晰订阅管理流程的用户。本站仅记录公开可核实资料，具体实时定价、流量配额与节点可用性请以注册面板实时展示为准。',
    positioning: '全站唯一重点商业推荐品牌（面向 iPhone / Shadowrocket 主力使用参考）',
    operationInfo: '待核实（不编造未公开披露的运营主体或成立年限）',
    entryInfo: ENTRY_NOTE,
    plansSummary: '提供周期性流量套餐方案（具体档位与实时优惠以面板页面为准）',
    price: '待核实（请以推广注册面板实时定价为准）',
    billingOptions: '月付 / 年付 / 一次性套餐支持情况以面板商店实时选项为准（待核实）',
    monthlyTraffic: '待核实（按面板所选套餐档位分配）',
    trafficCycle: '按订阅周期重置（具体重置日以面板说明为准）',
    multiplier: '待核实（不同地区或线路倍率请以订阅节点名称标注为准）',
    routeType: '待核实（具体专线或中转架构以官网面板公告为准）',
    regions: '常见亚太与欧美主流地区方向（实时可用地区以订阅列表为准）',
    protocols: '支持 Shadowrocket 通用订阅兼容协议（具体协议以面板实时下发为准）',
    clients: 'Shadowrocket（小火箭）、Clash 系列、Stash、Quantumult X、sing-box',
    deviceLimit: '待核实（请以面板套餐详情页标注为准）',
    paymentMethods: '待核实（以面板结账页实时支持方式为准）',
    refundPolicy: '待核实（建议下单前先核对服务条款并优先短周期验证）',
    trialPolicy: '待核实（以面板实时活动公告为准）',
    supportMethod: '用户面板工单与站内公告（具体响应时效待核实）',
    pros: [
      '全站唯一重点推荐对象，配套完整的 Shadowrocket 导入与排障文档指引',
      '面板支持标准订阅地址与 iOS 常见客户端对接，方便手机端更新维护',
    ],
    cons: [
      '具体套餐价格、流量倍率与退款细则需登录后实时核对',
      '跨境网络表现仍受本地运营商与晚高峰波动影响，建议先短周期实测',
    ],
    shadowrocketFit: '适配 Shadowrocket 一键导入与标准 Subscribe 订阅更新',
    iosFit: '适合 iPhone / iPad 日常通勤、规则分流与多网络切换使用',
    shadowrocketGuide: [
      '点击本页「前往注册入口」注册并登录边缘节点用户面板。',
      '优先确认月付或短周期套餐，下单前核对流量配额与设备数限制。',
      '在面板「订阅中心」点击一键导入 Shadowrocket，或复制通用订阅链接手动添加为 Subscribe。',
      '在小火箭首页将全局路由设为「配置」，点击连通性测试后选择低延迟节点开启连接。',
    ],
    useCases: ['iPhone / iOS 主力日常', 'Shadowrocket 新手首次配置', '跨设备统一订阅管理'],
    highlights: [
      '本站唯一重点商业推荐品牌，优先维护其 iOS 与 Shadowrocket 配置教程',
      '支持标准通用订阅格式，可在 Shadowrocket 中开启打开时自动更新',
      '建议新用户优先选择短周期方案验证本地宽带与 5G 网络下的实际体验',
    ],
    faq: [
      {
        q: '边缘节点如何在 iPhone 小火箭上导入？',
        a: '通过注册入口登录后进入用户面板，选择「一键导入 Shadowrocket」或复制订阅地址，打开小火箭点击右上角「+」选择 Subscribe 粘贴即可。',
      },
      {
        q: '为什么部分参数在本页面标注为“待核实”？',
        a: '本站坚持不编造未公开核实的价格、测速成绩或运营年限，所有动态变动参数均建议以注册面板实时展示为准。',
      },
    ],
    registerUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
    dataSource: '推广注册入口公开信息及本站核验整理',
    verifiedAt: '2026-12-14',
    categoryTags: ['shadowrocket', 'iphone', 'stable', 'dedicated', 'monthly'],
  },
  makeSecondaryBrand({
    slug: 'jilianyun',
    order: 2,
    name: '极连云',
    englishName: 'JiLianYun',
    monogram: 'JL',
    accentColor: '#0ea5e9',
    tagline: '收录品牌档案 · 支持通用订阅链接与 iOS 小火箭导入',
    summary:
      '极连云为本站收录的 12 家机场品牌之一，提供在线注册与订阅面板服务，支持将订阅地址导入 Shadowrocket 等客户端使用。具体价格、节点数量与实时线路状态请以注册页面实时展示为准。',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    categoryTags: ['shadowrocket', 'iphone', 'monthly'],
    useCases: ['iOS 备用订阅', '日常网页检索与基础代理'],
    highlights: ['提供独立用户注册与订阅管理面板', '兼容 Shadowrocket 订阅格式，便于在 iPhone 端集中管理'],
    faq: [{ q: '极连云支持 Shadowrocket 吗？', a: '支持，获取面板订阅地址后可在 Shadowrocket 中以 Subscribe 类型导入。' }],
  }),
  makeSecondaryBrand({
    slug: 'guangnianti',
    order: 3,
    name: '光年梯',
    englishName: 'GuangNianTi',
    monogram: 'GN',
    accentColor: '#6366f1',
    tagline: '收录品牌档案 · 面向多平台客户端的订阅服务',
    summary:
      '光年梯为本站收录的机场品牌之一，面向桌面端与移动端提供订阅托管服务。iPhone 用户可通过订阅链接在 Shadowrocket 中加载节点列表，具体套餐明细需登录注册面板核对。',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=5bgItxnH',
    categoryTags: ['shadowrocket', 'iphone', 'annual'],
    useCases: ['多设备切换', 'iOS 订阅备用'],
    highlights: ['收录于本站 12 家机场品牌档案库', '支持标准订阅导入流程，兼容 iOS 小火箭客户端'],
    faq: [{ q: '光年梯适合新手月付试错吗？', a: '建议注册后优先查看面板是否有月付或低门槛体验档位，确认可用后再按需续费。' }],
  }),
  makeSecondaryBrand({
    slug: 'sujie',
    order: 4,
    name: '速界',
    englishName: 'SpeedWorld',
    monogram: 'SW',
    accentColor: '#14b8a6',
    tagline: '收录品牌档案 · 提供标准化订阅与面板管理',
    summary:
      '速界（SpeedWorld）为本站收录的机场服务商之一，提供在线注册面板与客户端订阅支持。用户可在注册后获取订阅地址并导入 iPhone Shadowrocket，具体线路与资费以面板实时页面为准。',
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    categoryTags: ['shadowrocket', 'cheap'],
    useCases: ['轻量浏览', '多节点备选'],
    highlights: ['支持主流客户端订阅导入', '可通过注册入口查看实时套餐详情'],
    faq: [{ q: '速界导入小火箭失败怎么处理？', a: '请先确认复制的链接完整无多余空格，并检查小火箭内是否开启了「通过代理更新订阅」。' }],
  }),
  makeSecondaryBrand({
    slug: 'kuaili',
    order: 5,
    name: '快狸',
    englishName: 'KuaiLi',
    monogram: 'KL',
    accentColor: '#f97316',
    tagline: '收录品牌档案 · 轻量级机场订阅选项',
    summary:
      '快狸是本站收录的 12 家机场品牌之一，支持通过在线面板管理账户与订阅。适合需要对比多家品牌、寻找适合 iPhone Shadowrocket 备用线路的用户参考。',
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    categoryTags: ['shadowrocket', 'cheap', 'monthly'],
    useCases: ['备用节点池', '日常移动网络访问'],
    highlights: ['提供移动端可访问的注册面板入口', '可作为 iPhone 小火箭多订阅备份之一'],
    faq: [{ q: '快狸的流量倍率怎么查看？', a: '导入 Shadowrocket 后，通常可在节点名称后缀或面板套餐说明中查看倍率标注，购买前请以实时面板为准。' }],
  }),
  makeSecondaryBrand({
    slug: 'kexinyun',
    order: 6,
    name: '可信云',
    englishName: 'Kosing',
    monogram: 'KX',
    accentColor: '#8b5cf6',
    tagline: '收录品牌档案 · 支持多端订阅与账户管理',
    summary:
      '可信云（Kosing）为本站收录的机场品牌之一，提供独立面板与订阅分发功能。用户可在 iPhone 上搭配 Shadowrocket 导入使用，具体套餐与线路规格请以注册页面实时核实。',
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    categoryTags: ['shadowrocket', 'iphone', 'stable'],
    useCases: ['iOS 日常资料查阅', '多端设备同步'],
    highlights: ['纳入 12 家品牌档案库统一记录核验时间', '支持标准订阅导入小火箭'],
    faq: [{ q: '可信云购买后多久可以导入小火箭？', a: '通常完成套餐开通后即可在用户中心看到订阅地址，立即复制到 Shadowrocket 更新使用。' }],
  }),
  makeSecondaryBrand({
    slug: 'yunjiexian',
    order: 7,
    name: '云界线',
    englishName: 'YunJieXian',
    monogram: 'YJ',
    accentColor: '#06b6d4',
    tagline: '收录品牌档案 · 跨区网络订阅参考品牌',
    summary:
      '云界线为本站收录的机场品牌之一，面向常见代理客户端提供订阅地址输出。实际节点分布、线路类型与月付价格请访问注册页面查看最新公告。',
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    categoryTags: ['shadowrocket', 'monthly'],
    useCases: ['备用订阅', '日常跨区访问'],
    highlights: ['提供在线注册与订阅获取入口', '可配合小火箭规则集进行国内外分流'],
    faq: [{ q: '云界线是否支持按月购买？', a: '具体计费周期（月付/季付/年付）请以注册登录后商店页面展示为准。' }],
  }),
  makeSecondaryBrand({
    slug: 'dalaoyun',
    order: 8,
    name: '大佬云',
    englishName: 'DaLaoYun',
    monogram: 'DL',
    accentColor: '#ec4899',
    tagline: '收录品牌档案 · 机场档案库收录成员',
    summary:
      '大佬云为本站收录的 12 家机场品牌之一，支持网页端注册与订阅管理。iPhone 用户获取订阅链接后可导入 Shadowrocket，具体资费、倍率及线路说明请以面板实时信息为准。',
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    categoryTags: ['shadowrocket', 'annual'],
    useCases: ['品牌横向参考', '多机场备份'],
    highlights: ['保留精确推广注册入口与核验日期标注', '支持通用订阅格式导入'],
    faq: [{ q: '使用大佬云前需要注意什么？', a: '建议先确认设备数限制、退款政策与套餐重置周期，优先选择短周期方案体验。' }],
  }),
  makeSecondaryBrand({
    slug: 'huanqiuti',
    order: 9,
    name: '环球梯',
    englishName: 'HuanQiuTi',
    monogram: 'HQ',
    accentColor: '#3b82f6',
    tagline: '收录品牌档案 · 多地区节点订阅参考',
    summary:
      '环球梯为本站收录的机场品牌之一，提供注册面板与订阅配置分发。具体覆盖节点地区、协议类型及套餐价格以面板实时展示为准，未公开核实的字段均标注待核实。',
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    categoryTags: ['shadowrocket', 'iphone'],
    useCases: ['多地区备选', '常规网页访问'],
    highlights: ['提供独立注册入口与账户系统', '支持 iOS 小火箭订阅更新'],
    faq: [{ q: '环球梯支持哪些客户端？', a: '支持常见通用订阅客户端，包括 iOS 端的 Shadowrocket 以及桌面端主流代理工具。' }],
  }),
  makeSecondaryBrand({
    slug: 'shandianshu',
    order: 10,
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    monogram: 'SD',
    accentColor: '#eab308',
    tagline: '收录品牌档案 · 轻量代理订阅服务收录',
    summary:
      '闪电鼠为本站收录的 12 家机场品牌之一，提供在线注册与订阅管理入口。用户购买对应套餐后可将订阅地址粘贴至 Shadowrocket 使用，具体参数以面板实际展示为准。',
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    categoryTags: ['shadowrocket', 'cheap'],
    useCases: ['轻量试错', '应急备用订阅'],
    highlights: ['界面简洁的注册入口，便于移动端操作', '兼容 Shadowrocket 标准订阅'],
    faq: [{ q: '闪电鼠节点在 iPhone 上显示超时怎么办？', a: '建议先在小火箭中执行一次连通性测试，切换其他地区节点，或检查本地网络 DNS 设置。' }],
  }),
  makeSecondaryBrand({
    slug: 'liulianyun',
    order: 11,
    name: '榴莲云',
    englishName: 'LiuLianYun',
    monogram: 'LL',
    accentColor: '#10b981',
    tagline: '收录品牌档案 · 机场档案库收录品牌',
    summary:
      '榴莲云为本站收录的机场品牌之一，提供注册入口与订阅面板。由于其面板协议与套餐可能随版本动态调整，本站仅记录可核实入口与基础适配说明，具体细节请以面板为准。',
    registerUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    categoryTags: ['shadowrocket', 'cheap'],
    useCases: ['备用节点', '多品牌对比参考'],
    highlights: [
      '收录于 12 家机场数据库，保留原始注册入口（HTTP 协议）',
      '提醒：该入口为明文 HTTP 链接，输入敏感信息或密码时请注意独立密码与连接安全',
    ],
    faq: [{ q: '访问榴莲云注册入口时需要注意什么？', a: '请使用独立随机密码，避免与重要个人账户或金融账户密码重复。' }],
  }),
  makeSecondaryBrand({
    slug: 'shenxingjiasu',
    order: 12,
    name: '神行加速',
    englishName: 'ShenXing',
    monogram: 'SX',
    accentColor: '#ef4444',
    tagline: '收录品牌档案 · 12 家品牌库收录成员',
    summary:
      '神行加速为本站收录的第 12 家机场品牌，提供独立注册与套餐订阅通道。用户在选购前应结合自身预算、月付周期与 iPhone Shadowrocket 订阅兼容性进行核实确认。',
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    categoryTags: ['shadowrocket', 'monthly'],
    useCases: ['多品牌备选', '短期测试对比'],
    highlights: ['完整收录于全站品牌档案与对比表', '支持通过注册入口进入面板查看实时公告'],
    faq: [{ q: '神行加速如何配置到 iPhone 小火箭？', a: '登录面板复制订阅地址后，在 Shadowrocket 内添加 Subscribe 订阅并刷新即可。' }],
  }),
];

export const PRIMARY_BRAND = BRANDS.find((b) => b.isFeaturedPrimary)!;
export const SECONDARY_BRANDS = BRANDS.filter((b) => !b.isFeaturedPrimary);
