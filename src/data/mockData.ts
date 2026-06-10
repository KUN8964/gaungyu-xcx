import type { Banner, Message, PointPackage, QuickFunction, Skill, Task } from '../types';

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
