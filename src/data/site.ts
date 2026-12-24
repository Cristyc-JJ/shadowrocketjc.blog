export const SITE = {
  name: '小火箭机场推荐',
  enName: 'ShadowrocketJC',
  domain: 'https://shadowrocketjc.blog',
  titleSuffix: ' | 小火箭机场推荐',
  description:
    '专注 2026-2027 机场推荐、小火箭（Shadowrocket）机场推荐与 iPhone / iOS 订阅导入指南，收录 12 家机场品牌资料，唯一重点主推边缘节点，提供教程、套餐对比与排障百科。',
  logo: '/brand/logo.svg',
  logoPng: '/brand/logo.png',
  ogImage: '/images/og-cover.png',
  updatedAt: '2026-12-14',
  email: 'contact@shadowrocketjc.blog',
  indexNowKey: '7d473ddc95464c2786871b53f96a41b3',
} as const;

export const NAV_ITEMS = [
  { label: '首页', href: '/' },
  { label: '机场推荐', href: '/recommend/' },
  { label: '小火箭机场', href: '/topics/shadowrocket-airport/' },
  { label: 'Shadowrocket教程', href: '/tutorials/' },
  { label: '12家品牌', href: '/brands/' },
  { label: '套餐对比', href: '/plans/' },
  { label: '实用工具', href: '/tools/' },
  { label: '知识中心', href: '/knowledge/' },
  { label: 'FAQ', href: '/faq/' },
] as const;

export const TOPIC_CARDS = [
  {
    slug: 'shadowrocket-airport',
    title: '小火箭机场推荐',
    badge: '核心专题',
    accent: 'blue',
    desc: '围绕 Shadowrocket 订阅格式、节点测速与规则分流整理的适配机场清单。',
    href: '/topics/shadowrocket-airport/',
  },
  {
    slug: 'iphone-airport',
    title: 'iPhone 机场推荐',
    badge: 'iOS 优先',
    accent: 'coral',
    desc: '针对 iOS 后台保活、蜂窝网络切换与日常轻量使用场景的选型参考。',
    href: '/topics/iphone-airport/',
  },
  {
    slug: 'shadowrocket-subscription',
    title: 'Shadowrocket 订阅机场',
    badge: '一键导入',
    accent: 'violet',
    desc: '重点关注通用订阅链接兼容性、二维码导入与节点自动更新体验。',
    href: '/topics/shadowrocket-subscription/',
  },
  {
    slug: 'stable-airport',
    title: '稳定机场推荐',
    badge: '长期可用',
    accent: 'mint',
    desc: '从线路冗余、月付试错与客服响应维度评估日常稳定使用方案。',
    href: '/topics/stable-airport/',
  },
  {
    slug: 'cheap-airport',
    title: '便宜机场推荐',
    badge: '低门槛试错',
    accent: 'blue',
    desc: '适合预算敏感用户与备用节点需求，强调短周期低成本验证。',
    href: '/topics/cheap-airport/',
  },
  {
    slug: 'dedicated-line-airport',
    title: '专线机场推荐',
    badge: 'IPLC / IEPL',
    accent: 'coral',
    desc: '面向对跨区延迟与晚高峰稳定性有更高要求用户的专线资料汇总。',
    href: '/topics/dedicated-line-airport/',
  },
] as const;

export const HOME_FAQS = [
  {
    q: '小火箭机场怎么选？第一次在 iPhone 上用需要注意什么？',
    a: '新手建议先遵循“先月付、后长期”的原则。选机场时优先确认是否支持 Shadowrocket 通用订阅链接（或一键导入），再结合自身流量周期、设备数需求与节点地区做决定。切勿轻信无依据的“永久无限流量”宣传。',
  },
  {
    q: 'Shadowrocket 怎么导入机场订阅链接？',
    a: '在机场官网用户面板复制 Shadowrocket 专用或通用订阅地址，打开 iPhone 上的 Shadowrocket，点击右上角「+」，类型选择「Subscribe（订阅）」，粘贴 URL 后保存即可自动拉取节点列表。也可直接在 Safari 点击官网提供的「一键导入 Shadowrocket」按钮。',
  },
  {
    q: 'iPhone 上如何使用机场？需要提前准备什么？',
    a: '首先需要准备一个非中国大陆区的 Apple ID，在 App Store 购买并下载正版 Shadowrocket（俗称小火箭）；其次在机场品牌官网注册账号并购买合适周期的套餐，最后将订阅链接导入小火箭并开启系统连接权限即可。',
  },
  {
    q: '小火箭节点连不上或一直超时怎么办？',
    a: '可按顺序排查：1）更新一次订阅，确认节点域名与端口未变更；2）检查 iPhone 系统时间是否开启自动校准；3）尝试切换全局路由（配置/代理）或更换不同地区节点；4）在「设置-蜂窝网络」中确认已允许 Shadowrocket 使用无线局域网与蜂窝数据。',
  },
  {
    q: '机场和传统商业 VPN 有什么区别？',
    a: '传统商业 VPN 通常提供封闭的官方 App 与固定全局隧道；而“机场”本质上提供多协议代理节点与订阅托管，需要配合 Shadowrocket 等第三方客户端使用，支持按域名/IP 规则分流（国内直连、境外走代理），在 iPhone 上通常更灵活、省电且可控。',
  },
] as const;

export const FOOTER_LINKS = {
  recommend: [
    { label: '2026-2027 机场推荐', href: '/recommend/' },
    { label: '小火箭机场推荐', href: '/topics/shadowrocket-airport/' },
    { label: '边缘节点重点推荐', href: '/brands/bianyuanjiedian/' },
    { label: '12 家机场品牌库', href: '/brands/' },
    { label: '套餐与线路对比', href: '/plans/' },
  ],
  tutorials: [
    { label: 'Shadowrocket 使用教程', href: '/tutorials/shadowrocket-tutorial/' },
    { label: '小火箭导入订阅教程', href: '/tutorials/shadowrocket-import-subscription/' },
    { label: '节点选择与测速指南', href: '/tutorials/shadowrocket-node-selection/' },
    { label: 'iPhone 使用机场入门', href: '/tutorials/iphone-airport-setup/' },
    { label: '常见问题与排障中心', href: '/faq/' },
  ],
  legal: [
    { label: '关于我们', href: '/about/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '服务条款', href: '/terms/' },
    { label: '免责声明', href: '/disclaimer/' },
    { label: '纠错与核验说明', href: '/corrections/' },
    { label: '更新记录', href: '/changelog/' },
    { label: 'HTML 站点地图', href: '/sitemap/' },
  ],
} as const;
