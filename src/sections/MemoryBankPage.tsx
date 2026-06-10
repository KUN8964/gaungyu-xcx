import { useState } from 'react';
import type { MemoryItem } from '../types';

interface Props {
  onClose: () => void;
}

/* ── Category configs ── */
const categoryConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  preference: { label: '偏好', color: '#10b981', bgColor: '#d1fae5' },
  knowledge: { label: '知识', color: '#3b82f6', bgColor: '#dbeafe' },
  identity: { label: '身份', color: '#f59e0b', bgColor: '#fef3c7' },
  history: { label: '历史', color: '#8b5cf6', bgColor: '#ede9fe' },
};

const categoryOptions = [
  { key: 'preference' as const, label: '偏好' },
  { key: 'knowledge' as const, label: '知识' },
  { key: 'identity' as const, label: '身份' },
  { key: 'history' as const, label: '历史' },
];

/* ── Mock memories ── */
const initialMemories: MemoryItem[] = [
  { id: '1', key: '关注板块', value: '用户关注A股存储板块、半导体、新能源三大板块，重点关注行业龙头和成长性公司。', category: 'preference', source: '对话学习', updatedAt: '6/5 15:30', confidence: 0.92 },
  { id: '2', key: '投资风格', value: '用户偏好价值投资，持仓周期通常为3-6个月，注重基本面分析和估值合理性。', category: 'preference', source: '对话学习', updatedAt: '6/3 10:15', confidence: 0.88 },
  { id: '3', key: '职业身份', value: '用户是一名证券分析师，工作内容包括每日盘面复盘、行业研究和报告撰写。', category: 'identity', source: '用户设置', updatedAt: '5/28 09:00', confidence: 1.0 },
  { id: '4', key: '常用指标', value: '用户在分析股票时常用PE、PB、ROE、营收增长率等指标，特别关注PEG比率。', category: 'knowledge', source: '对话学习', updatedAt: '6/1 14:20', confidence: 0.85 },
  { id: '5', key: '报告偏好', value: '用户习惯在每日收盘后15:00-16:00之间进行盘面复盘，喜欢简洁的数据驱动型报告。', category: 'preference', source: '任务学习', updatedAt: '6/5 16:00', confidence: 0.95 },
  { id: '6', key: '资讯来源', value: '用户主要参考东方财富、同花顺、Wind等平台的资讯和数据，偶尔查看雪球讨论。', category: 'knowledge', source: '对话学习', updatedAt: '5/30 11:45', confidence: 0.78 },
  { id: '7', key: '持仓记录', value: '用户曾持有中芯国际、宁德时代、比亚迪等标的，目前关注低位布局机会。', category: 'history', source: '对话学习', updatedAt: '6/4 20:10', confidence: 0.72 },
  { id: '8', key: '语言习惯', value: '用户喜欢用轻松幽默的口语化表达，称呼AI为"狗头军师"，喜欢"乡亲们"等称呼。', category: 'identity', source: '对话学习', updatedAt: '6/5 08:30', confidence: 0.9 },
];

export default function MemoryBankPage({ onClose }: Props) {
  const [memories, setMemories] = useState<MemoryItem[]>(initialMemories);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const categories = ['全部', ...Array.from(new Set(memories.map(m => categoryConfig[m.category]?.label || m.category)))];

  const filtered = memories.filter((m) => {
    const mq = !searchQuery || m.key.includes(searchQuery) || m.value.includes(searchQuery);
    const mc = selectedCategory === '全部' || (categoryConfig[m.category]?.label === selectedCategory);
    return mq && mc;
  });

  const avgConfidence = memories.length > 0
    ? (memories.reduce((s, m) => s + m.confidence, 0) / memories.length * 100).toFixed(0)
    : '0';

  const handleDelete = (id: string) => {
    setMemories(prev => prev.filter(m => m.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  const handleCreate = (data: { key: string; value: string; category: 'preference' | 'knowledge' | 'identity' | 'history' }) => {
    const newItem: MemoryItem = {
      ...data,
      id: Date.now().toString(),
      source: '手动添加',
      updatedAt: '刚刚',
      confidence: 1.0,
    };
    setMemories(prev => [newItem, ...prev]);
    setShowCreate(false);
  };

  return (
    <div className="absolute inset-0 z-[90] bg-gray-50 flex flex-col fade-in">
      {/* Header */}
      <div className="shrink-0 bg-white px-4 pt-3 pb-3">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          <div className="flex-1">
            <h1 className="text-base font-semibold text-gray-900">记忆库</h1>
            <p className="text-[11px] text-gray-400">AI 从你的对话中学习的知识</p>
          </div>
          <button onClick={() => setShowCreate(true)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"/><path d="M12 5v14"/>
            </svg>
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3 top-1/2 -translate-y-1/2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索记忆..." className="w-full h-10 pl-9 pr-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
        </div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="shrink-0 px-4 py-2 flex items-center gap-4 bg-gray-50 border-b border-gray-100">
        <span className="text-xs text-gray-400">共 <span className="text-gray-700 font-medium">{memories.length}</span> 条</span>
        <span className="text-xs text-gray-300">|</span>
        <span className="text-xs text-gray-400">平均置信度 <span className="text-blue-500 font-medium">{avgConfidence}%</span></span>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-4 py-3 no-scrollbar">
        {filtered.length === 0 ? (
          <EmptyState onCreate={() => setShowCreate(true)} />
        ) : (
          <div className="space-y-2.5">
            {filtered.map((item) => {
              const cat = categoryConfig[item.category];
              const isExpanded = expandedId === item.id;
              return (
                <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between mb-1.5">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded shrink-0" style={{ color: cat.color, backgroundColor: cat.bgColor }}>{cat.label}</span>
                      <h3 className="text-sm font-semibold text-gray-800 truncate">{item.key}</h3>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="text-[10px] text-gray-400 hover:text-blue-600 px-2 py-1 rounded-md hover:bg-gray-50 transition-colors">
                        {isExpanded ? '收起' : '展开'}
                      </button>
                      <button onClick={() => handleDelete(item.id)}
                        className="text-[10px] text-red-400 hover:text-red-600 px-2 py-1 rounded-md hover:bg-red-50 transition-colors">
                        删除
                      </button>
                    </div>
                  </div>
                  <p className={`text-xs text-gray-500 leading-relaxed ${isExpanded ? '' : 'line-clamp-2'}`}>{item.value}</p>
                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-gray-50 fade-in flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-gray-400">来源: {item.source}</span>
                        <span className="text-[10px] text-gray-400">更新: {item.updatedAt}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-12 h-1 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-blue-400" style={{ width: `${item.confidence * 100}%` }} />
                        </div>
                        <span className="text-[10px] text-gray-400">{(item.confidence * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreate && <MemoryCreateModal onClose={() => setShowCreate(false)} onSubmit={handleCreate} />}
    </div>
  );
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
        </svg>
      </div>
      <p className="text-sm text-gray-400 mb-1">暂无记忆</p>
      <p className="text-xs text-gray-300 mb-4">AI 会在对话中自动学习你的偏好</p>
      <button onClick={onCreate} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-full hover:bg-blue-700 transition-colors">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        手动添加
      </button>
    </div>
  );
}

function MemoryCreateModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (data: { key: string; value: string; category: 'preference' | 'knowledge' | 'identity' | 'history' }) => void }) {
  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  const [category, setCategory] = useState<'preference' | 'knowledge' | 'identity' | 'history'>('preference');

  const handleSubmit = () => {
    if (!key.trim() || !value.trim()) return;
    onSubmit({ key: key.trim(), value: value.trim(), category });
  };

  return (
    <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up">
        <div className="flex justify-center mb-4"><div className="w-10 h-1 bg-gray-300 rounded-full" /></div>
        <h3 className="text-lg font-semibold text-gray-800 mb-1">添加记忆</h3>
        <p className="text-sm text-gray-500 mb-4">添加一条 AI 需要记住的知识</p>
        <div className="space-y-4">
          <div><label className="text-xs text-gray-500 mb-1.5 block">记忆主题</label>
            <input type="text" value={key} onChange={(e) => setKey(e.target.value)} placeholder="例如：关注板块" className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" autoFocus /></div>
          <div><label className="text-xs text-gray-500 mb-1.5 block">内容</label>
            <textarea value={value} onChange={(e) => setValue(e.target.value)} placeholder="描述具体内容..." className="w-full h-24 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus resize-none" /></div>
          <div><label className="text-xs text-gray-500 mb-1.5 block">分类</label>
            <div className="flex gap-2 flex-wrap">
              {categoryOptions.map((c) => (
                <button key={c.key} onClick={() => setCategory(c.key)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${category === c.key ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 h-12 rounded-full bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors">取消</button>
          <button onClick={handleSubmit} disabled={!key.trim() || !value.trim()}
            className={`flex-1 h-12 rounded-full text-sm font-medium transition-colors ${key.trim() && value.trim() ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400'}`}>添加</button>
        </div>
      </div>
    </div>
  );
}
