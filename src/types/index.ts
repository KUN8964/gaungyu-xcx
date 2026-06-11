export type Tab = 'chat' | 'nodes' | 'profile';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  category: string;
  prompt: string;
  isActive: boolean;
  createdAt: string;
}

export interface MemoryItem {
  id: string;
  key: string;
  value: string;
  category: 'preference' | 'knowledge' | 'identity' | 'history';
  source: string;
  updatedAt: string;
  confidence: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  schedule: string;
  lastRun?: string;
  lastRunStatus?: 'success' | 'failed';
  runCount: number;
  isActive: boolean;
  createdAt: string;
  attachedSkillId?: string;
}

export interface QuickFunction {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface PointPackage {
  id: string;
  name: string;
  points: number;
  used: number;
  total: number;
  color: string;
}

export interface UpgradePlan {
  id: string;
  name: string;
  price: string;
  points: string;
  desc: string;
  color: string;
  recommended?: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  buttonText: string;
  bgColor: string;
  icon: string;
}

export interface CurrentUser {
  id: string;
  nickname: string;
  maskedPhone: string;
  avatarUrl?: string;
  realNameStatus: 'unverified' | 'pending' | 'verified' | 'failed';
  unreadNotificationCount: number;
}

export interface AppConfig {
  appName: string;
  version: string;
  statusBarTime: string;
  inviteRewardPoints: number;
}

export interface EarningRecord {
  id: string;
  type: 'storage' | 'bandwidth' | 'compute';
  amount: number;
  date: string;
  status: 'completed' | 'pending';
}

export interface WithdrawRecord {
  id: string;
  amount: number;
  date: string;
  status: 'completed' | 'processing' | 'failed';
  method: '支付宝';
  accountName: string;
  accountNo: string;
}

export interface Device {
  id: string;
  serial: string;
  buyer: string;
  maintainer: string;
  maintainerContact: string;
  address: string;
  totalSpace: string;
  freeSpace: string;
  onlineDays: number;
  status: 'online' | 'offline' | 'maintenance';
  model: string;
  firmware: string;
  lastSeen: string;
}

export interface NetworkStats {
  label: string;
  value: string;
}

export interface WalletSnapshot {
  balance: number;
  gnsBalance: number;
  yesterdayIncome: number;
  weeklyGrowthLabel: string;
  settlementHint: string;
}

export interface InviteConfig {
  inviteCode: string;
  shareLink: string;
  rewardPoints: number;
  activationRule: string;
}

export interface InviteRecord {
  id: string;
  name: string;
  phone: string;
  date: string;
  status: 'registered' | 'pending';
  reward: number;
}

export interface LotteryConfig {
  dailyLimit: number;
  refreshTime: string;
  maxPrize: number;
  defaultPrize: number;
  rules: string[];
}

export interface LotteryRecord {
  id: string;
  date: string;
  prize: number;
  source: string;
}

export interface SystemNotification {
  id: string;
  type: 'system' | 'income' | 'node' | 'task';
  title: string;
  content: string;
  time: string;
  read: boolean;
}

export interface HelpFaq {
  id: string;
  question: string;
  answer: string;
  category: 'device' | 'income' | 'wallet' | 'points' | 'agent' | 'account';
}

export interface LegalDocumentSection {
  id: string;
  title: string;
  content: string;
}

export interface LegalDocument {
  id: string;
  title: string;
  lastUpdated: string;
  companyName: string;
  sections: LegalDocumentSection[];
}

export interface CustomerServiceConfig {
  onlineTitle: string;
  onlineDesc: string;
  phone: string;
  email: string;
  serviceHours: string;
}
