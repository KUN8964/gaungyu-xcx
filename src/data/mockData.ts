import type {
  AppConfig,
  Banner,
  CurrentUser,
  CustomerServiceConfig,
  Device,
  EarningRecord,
  HelpFaq,
  InviteConfig,
  InviteRecord,
  LegalDocument,
  LotteryConfig,
  LotteryRecord,
  Message,
  NetworkStats,
  PointPackage,
  QuickFunction,
  Skill,
  SystemNotification,
  Task,
  UpgradePlan,
  WalletSnapshot,
  WithdrawRecord,
} from '../types';

export const appConfig: AppConfig = {
  appName: '光宇云享',
  version: '2.2.0',
  statusBarTime: '21:07',
  inviteRewardPoints: 500,
};

export const mockCurrentUser: CurrentUser = {
  id: 'u_202606110001',
  nickname: '越峰',
  maskedPhone: '137****2121',
  realNameStatus: 'unverified',
  unreadNotificationCount: 3,
};

export const mockMessages: Message[] = [
  { id: '1', role: 'assistant', content: '你好！我是你的AI助手，有什么可以帮你的吗？', timestamp: Date.now() - 3600000 },
];

export const mockSkills: Skill[] = [
  { id: '1', name: '资讯采集', description: '自动从各大财经网站抓取最新市场动态和新闻', icon: 'Newspaper', color: '#3b82f6', category: '资讯', prompt: '你是一个专业的资讯采集助手...', isActive: true, createdAt: '2024-01-01' },
  { id: '2', name: '数据分析', description: '对市场数据进行深度分析和趋势预测', icon: 'BarChart', color: '#8b5cf6', category: '分析', prompt: '你是一个资深的数据分析师...', isActive: true, createdAt: '2024-01-05' },
  { id: '3', name: 'PE查询', description: '查询个股的市盈率、市净率等估值指标', icon: 'Search', color: '#f59e0b', category: '查询', prompt: '你是一个专业的估值分析助手...', isActive: true, createdAt: '2024-01-10' },
  { id: '4', name: '报告生成', description: '自动生成研报、会议纪要等文档', icon: 'FileText', color: '#10b981', category: '生成', prompt: '你是一个专业的报告撰写助手...', isActive: true, createdAt: '2024-01-15' },
  { id: '5', name: '代码Review', description: '对代码进行审查，发现潜在问题和优化点', icon: 'Code', color: '#6366f1', category: '编程', prompt: '你是一个资深的技术专家...', isActive: false, createdAt: '2024-02-01' },
  { id: '6', name: '邮件撰写', description: '帮助撰写专业的工作邮件和通知', icon: 'Mail', color: '#ec4899', category: '办公', prompt: '你是一个专业的商务沟通助手...', isActive: true, createdAt: '2024-02-10' },
];

export const mockTasks: Task[] = [
  { id: '1', title: '交易日收盘盘面复盘推送', description: '来了来了，收盘了乡亲们。今儿个交易时段结束了，咱们复盘一下。', schedule: '每天 15:00 [周一到周五]', lastRun: '6/5 15:00', lastRunStatus: 'success', runCount: 35, isActive: true, createdAt: '2024-01-01', attachedSkillId: '2' },
  { id: '2', title: '早间隔夜资讯采集推送', description: '来了来了，乡亲们早啊。今儿个又上钟了。', schedule: '每天 08:30', lastRun: '今天 08:30', lastRunStatus: 'success', runCount: 49, isActive: true, createdAt: '2024-01-15', attachedSkillId: '1' },
];

export const mockPackages: PointPackage[] = [
  { id: '1', name: '基础体验包', points: 343.09, used: 343.09, total: 500, color: '#10b981' },
  { id: '2', name: '专业版', points: 0, used: 0, total: 0, color: '#3b82f6' },
  { id: '3', name: '活动赠送包', points: 4973.54, used: 4973.54, total: 8750, color: '#f59e0b' },
  { id: '4', name: '加量包', points: 0, used: 0, total: 0, color: '#8b5cf6' },
];

export const mockUpgradePlans: UpgradePlan[] = [
  { id: 'basic', name: '基础体验包', price: '¥9.9', points: '500 积分', desc: '适合轻度用户', color: '#10b981' },
  { id: 'pro', name: '专业版', price: '¥49', points: '3,000 积分', desc: '适合专业用户', color: '#3b82f6', recommended: true },
  { id: 'campaign', name: '活动赠送包', price: '¥99', points: '8,750 积分', desc: '超值优惠', color: '#f59e0b' },
  { id: 'booster', name: '加量包', price: '¥199', points: '20,000 积分', desc: '适合高频使用', color: '#8b5cf6' },
];

export const mockWalletSnapshot: WalletSnapshot = {
  balance: 1245.60,
  gnsBalance: 0,
  yesterdayIncome: 12.80,
  weeklyGrowthLabel: '+3% vs. 上周',
  settlementHint: '预计 T+1 到账',
};

export const mockEarnings: EarningRecord[] = [
  { id: '1', type: 'storage', amount: 820.40, date: '6/5', status: 'completed' },
  { id: '2', type: 'bandwidth', amount: 456.80, date: '6/4', status: 'completed' },
  { id: '3', type: 'compute', amount: 312.50, date: '6/3', status: 'completed' },
  { id: '4', type: 'storage', amount: 286.60, date: '6/2', status: 'completed' },
  { id: '5', type: 'bandwidth', amount: 174.30, date: '6/1', status: 'pending' },
];

export const mockWithdrawals: WithdrawRecord[] = [
  { id: '1', amount: 200.00, date: '6/5 14:30', status: 'completed', method: '支付宝', accountName: '张宇', accountNo: 'zhangyu@example.com' },
  { id: '2', amount: 150.00, date: '6/2 09:15', status: 'completed', method: '支付宝', accountName: '张宇', accountNo: '17826806417' },
  { id: '3', amount: 100.00, date: '5/28 18:20', status: 'completed', method: '支付宝', accountName: '张宇', accountNo: 'zhangyu@example.com' },
  { id: '4', amount: 50.00, date: '5/20 11:00', status: 'processing', method: '支付宝', accountName: '张宇', accountNo: '17826806417' },
];

export const mockDevices: Device[] = [
  { id: '1', serial: '2026042323049455ba', buyer: '17826806417', maintainer: '', maintainerContact: '', address: '', totalSpace: '10.9 TB', freeSpace: '10.7 TB', onlineDays: 6, status: 'online', model: 'HALOME H1', firmware: 'v2.2.0', lastSeen: '刚刚' },
  { id: '2', serial: '2026051231049445ab', buyer: '13912345678', maintainer: '张工', maintainerContact: '138****9088', address: '深圳市南山区科技园', totalSpace: '8.0 TB', freeSpace: '7.0 TB', onlineDays: 32, status: 'online', model: 'HALOME H1 Pro', firmware: 'v2.1.8', lastSeen: '3 分钟前' },
  { id: '3', serial: '2026031530540435cc', buyer: '18687654321', maintainer: '', maintainerContact: '', address: '', totalSpace: '4.0 TB', freeSpace: '0 TB', onlineDays: 0, status: 'offline', model: 'HALOME Lite', firmware: 'v2.0.4', lastSeen: '2 小时前' },
];

export const mockNetworkStats: NetworkStats[] = [
  { label: '全网节点', value: '249' },
  { label: '存储', value: '2,949TB' },
  { label: '算力', value: '1,494' },
  { label: '文件', value: '2.4万' },
];

export const mockInviteConfig: InviteConfig = {
  inviteCode: 'GY2026',
  shareLink: 'https://gyunxiang.example.com/i/GY2026',
  rewardPoints: appConfig.inviteRewardPoints,
  activationRule: '好友首次注册成功即可触发奖励',
};

export const mockInviteRecords: InviteRecord[] = [
  { id: '1', name: '王先生', phone: '138****7621', date: '6/5 10:24', status: 'registered', reward: appConfig.inviteRewardPoints },
  { id: '2', name: '陈女士', phone: '159****0834', date: '6/3 16:08', status: 'registered', reward: appConfig.inviteRewardPoints },
  { id: '3', name: '刘先生', phone: '186****4519', date: '6/1 09:35', status: 'pending', reward: 0 },
];

export const mockLotteryConfig: LotteryConfig = {
  dailyLimit: 1,
  refreshTime: '00:00',
  maxPrize: 128,
  defaultPrize: 18,
  rules: [
    '每位用户每天可参与 1 次积分抽奖',
    '中奖积分自动进入积分账户',
    '连续参与可提高高额积分中奖概率',
  ],
};

export const mockLotteryRecords: LotteryRecord[] = [
  { id: '1', date: '今日 09:12', prize: 18, source: '每日抽奖' },
  { id: '2', date: '昨日 21:30', prize: 8, source: '每日抽奖' },
  { id: '3', date: '6/4 08:45', prize: 28, source: '连续参与奖励' },
];

export const mockSystemNotifications: SystemNotification[] = [
  {
    id: '1', type: 'income', title: '昨日收入已到账',
    content: '您的节点昨日产生收入 ¥12.80，已自动存入余额。',
    time: '今天 08:00', read: false,
  },
  {
    id: '2', type: 'node', title: '节点离线提醒',
    content: '节点-Shenzhen-01 已离线超过 2 小时，请及时检查。',
    time: '昨天 22:15', read: false,
  },
  {
    id: '3', type: 'system', title: '系统升级完成',
    content: `${appConfig.appName} v${appConfig.version} 升级完成，新增分布式节点管理功能。`,
    time: '6/8 10:00', read: false,
  },
  {
    id: '4', type: 'task', title: '定时任务执行成功',
    content: '「早间隔夜资讯采集推送」已于 08:30 成功执行。',
    time: '今天 08:30', read: true,
  },
  {
    id: '5', type: 'income', title: '上周收入结算',
    content: '上周收入 ¥89.60 已结算，本周继续加油！',
    time: '6/7 00:00', read: true,
  },
  {
    id: '6', type: 'node', title: '新节点接入成功',
    content: '节点-Hangzhou-01 已成功接入网络，开始贡献存储。',
    time: '6/6 14:20', read: true,
  },
  {
    id: '7', type: 'system', title: '账户安全提醒',
    content: '检测到您的账号在新设备登录，如非本人操作请修改密码。',
    time: '6/5 18:45', read: true,
  },
  {
    id: '8', type: 'task', title: 'Skill 执行报告',
    content: '「数据分析」Skill 已完成今日盘面复盘分析。',
    time: '今天 15:30', read: false,
  },
];

export const mockHelpFaqs: HelpFaq[] = [
  { id: 'device-add', category: 'device', question: '如何添加新设备？', answer: '进入"网络"页面，点击"添加设备"按钮，使用手机扫描设备上的二维码即可完成绑定。确保设备已通电并处于待绑定状态。' },
  { id: 'income-cycle', category: 'income', question: '收入什么时候到账？', answer: '每日收入会在次日00:00结算并自动到账。您可以在"网络"页面的"最近收入"中查看明细，也可以通过"收入明细"查看完整记录。' },
  { id: 'withdraw-alipay', category: 'wallet', question: '如何提现到支付宝？', answer: '进入"网络"页面，在"我的钱包"区域点击"余额提现"，填写您的真实姓名和支付宝账号（手机号或邮箱），输入提现金额后提交即可。' },
  { id: 'points-usage', category: 'points', question: '积分有什么用？', answer: '积分可用于兑换 AI 服务套餐、参与抽奖活动、兑换实物礼品等。积分可通过每日签到、完成任务、邀请好友等方式获得。' },
  { id: 'task-create', category: 'agent', question: '如何创建定时任务？', answer: '进入"工作台"页面，切换到"定时任务"tab，点击右下角"+"按钮，按步骤填写任务信息、设置执行频率、挂载技能后即可创建。' },
  { id: 'device-offline', category: 'device', question: '设备离线怎么办？', answer: '请检查设备电源是否正常连接、网络是否通畅。如设备长时间离线，建议重启设备。如仍无法恢复，请联系客服协助排查。' },
  { id: 'profile-edit', category: 'account', question: '如何修改个人信息？', answer: '进入"我的"页面，点击头像区域的用户名即可修改昵称。修改手机号请在菜单中选择"修改手机号"按流程操作。' },
  { id: 'account-delete', category: 'account', question: '账户注销后数据会怎样？', answer: '账户注销后，您的所有个人数据将在30天内被彻底删除，包括对话记录、任务配置、设备绑定关系等。注销前请确保已提现全部余额。' },
];

export const mockCustomerService: CustomerServiceConfig = {
  onlineTitle: '在线客服',
  onlineDesc: '7x24 小时在线，快速响应',
  phone: '400-888-6666',
  email: 'support@guangyu.com',
  serviceHours: '周一至周日 9:00-21:00',
};

export const mockUserAgreement: LegalDocument = {
  id: 'user-agreement',
  title: '用户协议',
  lastUpdated: '2026年1月1日',
  companyName: '光宇科技有限公司',
  sections: [
    { id: 'terms', title: '一、服务条款', content: '欢迎使用光宇云享（以下简称"本服务"）。本服务由光宇科技有限公司（以下简称"我们"）提供。请您仔细阅读本协议，一旦您使用本服务，即表示您已同意本协议的所有条款。如果您不同意本协议的任何内容，请勿使用本服务。' },
    { id: 'account', title: '二、账号注册', content: '您需要注册一个账号才能使用本服务的全部功能。注册时，您应当提供真实、准确、完整的个人信息，并及时更新以保持信息的准确性。您不得借用、盗用他人账号，也不得将您的账号转让给他人使用。' },
    { id: 'service', title: '三、服务内容', content: '本服务提供AI助手对话、定时任务管理、技能库管理、节点管理、积分体系等功能。我们保留随时修改、中断或终止部分或全部服务的权利，且无需提前通知。' },
    { id: 'conduct', title: '四、用户行为规范', content: '您在使用本服务时，应当遵守法律法规，不得利用本服务从事违法活动，不得上传、发布或传播任何违法、侵权、虚假、骚扰、诽谤、淫秽等内容。' },
    { id: 'points-income', title: '五、积分与收入', content: '积分是本服务的虚拟货币，可用于兑换各类服务。积分的获取、使用和有效期等规则以平台公告为准。节点收入根据实际贡献计算，具体规则见平台说明。' },
    { id: 'privacy', title: '六、隐私保护', content: '我们重视您的隐私保护，将按照《隐私政策》收集、使用和保护您的个人信息。未经您的同意，我们不会向第三方披露您的个人信息，但法律法规另有规定的除外。' },
    { id: 'disclaimer', title: '七、免责声明', content: '本服务按"现状"提供，我们不对服务的适用性、可靠性、准确性作出任何明示或暗示的保证。因不可抗力、系统维护、网络故障等原因导致的服务中断，我们不承担责任。' },
    { id: 'change', title: '八、协议修改', content: '我们有权根据业务发展和法律法规变化，不时修改本协议。修改后的协议将在平台公示，您继续使用本服务视为接受修改后的协议。' },
    { id: 'dispute', title: '九、争议解决', content: '本协议的订立、执行和解释及争议的解决均适用中华人民共和国法律。因本协议产生的任何争议，双方应友好协商解决；协商不成的，任何一方均可向被告所在地有管辖权的人民法院提起诉讼。' },
    { id: 'other', title: '十、其他', content: '本协议构成双方就本服务达成的完整协议，取代之前的所有口头或书面协议。如本协议任何条款被认定为无效，不影响其他条款的效力。' },
  ],
};

export const mockBanner: Banner = {
  id: '1',
  title: '抽奖福利大放送',
  subtitle: '限时福利，点击参与',
  buttonText: '立即抽奖',
  bgColor: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
  icon: 'Gift',
};

export const quickFunctions: QuickFunction[] = [
  { id: '1', name: '幻灯片', icon: 'Monitor', color: '#10b981' },
  { id: '2', name: '视频生成', icon: 'Video', color: '#3b82f6' },
  { id: '3', name: '深度研究', icon: 'Search', color: '#8b5cf6' },
  { id: '4', name: '更多', icon: 'MoreHorizontal', color: '#6b7280' },
  { id: '5', name: '文档处理', icon: 'FileText', color: '#f59e0b' },
  { id: '6', name: '数据分析', icon: 'BarChart3', color: '#ef4444' },
  { id: '7', name: '可视化', icon: 'PieChart', color: '#06b6d4' },
  { id: '8', name: '产品管理', icon: 'Box', color: '#84cc16' },
  { id: '9', name: '设计', icon: 'Palette', color: '#ec4899' },
  { id: '10', name: '邮件编辑', icon: 'Mail', color: '#6366f1' },
  { id: '11', name: '网站开发', icon: 'Globe', color: '#14b8a6' },
  { id: '12', name: 'Skill开发', icon: 'Wrench', color: '#f97316' },
];
