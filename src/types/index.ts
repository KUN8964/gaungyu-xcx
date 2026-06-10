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

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  buttonText: string;
  bgColor: string;
  icon: string;
}
