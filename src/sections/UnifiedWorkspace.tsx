import React, { useState, useRef, useEffect } from 'react';
import { Icons, SkillIcon } from '../components/Icons';
import type { Message, Task, Skill, Banner, PointPackage } from '../types';
import PointsDetailPage from './subpages/PointsDetailPage';
import ShareDetailPage from './subpages/ShareDetailPage';
import DailyLotteryPage from './subpages/DailyLotteryPage';

/* ──────────── Props ──────────── */
interface Props {
  messages: Message[];
  isThinking: boolean;
  onSendMessage: (content: string) => void;
  quickFunctions: { id: string; name: string; icon: string; color: string }[];
  onQuickFunction: (name: string) => void;
  banner: Banner | null;
  onDismissBanner: () => void;

  tasks: Task[];
  skills: Skill[];
  onCreateTask: (task: Omit<Task, 'id' | 'runCount' | 'createdAt'>) => void;
  onDeleteTask: (id: string) => void;
  onToggleTask: (id: string) => void;

  totalPoints: number;
  totalUsed: number;
  totalQuota: number;
  packages: PointPackage[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

/* ──────────── Icons ──────────── */
const iconSvg: Record<string, React.ReactNode> = {
  Monitor: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>,
  Video: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>,
  Search: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
  MoreHorizontal: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>,
  FileText: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>,
  BarChart3: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>,
  PieChart: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1z"/><path d="M21.83 10.27a10 10 0 1 0-8.1 8.23"/><path d="M12 2v10l4.6 4.6"/></svg>,
  Box: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>,
  Palette: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
  Mail: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
  Globe: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>,
  Wrench: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
};





/* ═══════════════════════════════════════════
   Main Component
   ═══════════════════════════════════════════ */
export default function UnifiedWorkspace({
  messages, isThinking, onSendMessage, quickFunctions, onQuickFunction, banner, onDismissBanner,
  tasks, skills, onCreateTask, onDeleteTask, onToggleTask,
  totalPoints, totalUsed, totalQuota, packages, theme, onToggleTheme,
}: Props) {
  const [activeTab, setActiveTab] = useState<'chat' | 'tasks' | 'points'>('chat');
  const [showAllFn, setShowAllFn] = useState(false);
  const [input, setInput] = useState('');
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskFilter, setTaskFilter] = useState<'all' | 'running' | 'scheduled'>('all');
  const [taskMenu, setTaskMenu] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Points state
  const [showRedeem, setShowRedeem] = useState(false);
  const [redeemCode, setRedeemCode] = useState('');
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [showPointsDetail, setShowPointsDetail] = useState(false);
  const [showShareDetail, setShowShareDetail] = useState(false);
  const [showLottery, setShowLottery] = useState(false);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isThinking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const filteredTasks = tasks.filter((t) => {
    if (taskFilter === 'running') return t.isActive;
    if (taskFilter === 'scheduled') return !t.isActive;
    return true;
  });

  const visibleFn = showAllFn ? quickFunctions : quickFunctions.slice(0, 4);
  const percentage = totalQuota > 0 ? (totalUsed / totalQuota) * 100 : 0;

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* ── Header with Segmented Control ── */}
      <div className="shrink-0 bg-white px-4 pt-3 pb-0">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-base font-semibold text-gray-900">光宇云享</h1>
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? '切换到亮色版本' : '切换到暗色版本'}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-600"
          >
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6.7 6.7 0 0 0 8.9 8.9 8 8 0 1 1-8.9-8.9Z"/>
              </svg>
            )}
          </button>
        </div>

        {/* 3-way Segmented Control */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-3">
          {[
            { key: 'chat' as const, label: '对话', icon: Icons.Chat() },
            { key: 'tasks' as const, label: '定时任务', icon: Icons.Clock() },
            { key: 'points' as const, label: '积分', icon: Icons.Coins() },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-[11px] font-medium transition-all ${
                activeTab === t.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className={activeTab === t.key ? '' : 'opacity-60'}>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content Area ── */}
      <div className="flex-1 overflow-hidden relative">

        {/* ══════ CHAT ══════ */}
        {activeTab === 'chat' && (
          <div className="h-full flex flex-col">
            {banner && (
              <div className="shrink-0 px-4 pt-2">
                <button onClick={() => setShowLottery(true)} className="lottery-banner w-full rounded-2xl p-3 flex items-center gap-3 relative overflow-hidden text-left" style={{ background: banner.bgColor }}>
                  <span className="lottery-banner-icon text-xl">{banner.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="lottery-banner-title text-sm font-semibold text-gray-800">{banner.title}</p>
                    <p className="lottery-banner-subtitle text-xs text-gray-600">{banner.subtitle}</p>
                  </div>
                  <span className="lottery-banner-cta px-3 py-1.5 bg-blue-500 text-white text-xs font-medium rounded-full">{banner.buttonText}</span>
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(event) => { event.stopPropagation(); onDismissBanner(); }}
                    onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); onDismissBanner(); } }}
                    className="absolute top-1.5 right-1.5 w-5 h-5 flex items-center justify-center rounded-full bg-black/10 hover:bg-black/20"
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                  </span>
                </button>
              </div>
            )}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 no-scrollbar">
              {messages.length === 0 ? (
                <ChatEmpty onQuick={onQuickFunction} />
              ) : (
                <div className="space-y-3">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} message-enter`}>
                      {msg.role === 'assistant' && (
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mr-2 shrink-0 self-start">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>
                        </div>
                      )}
                      <div className={`max-w-[80%] px-3.5 py-2 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-emerald-500 text-white rounded-br-md' : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-md'}`}>
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  {isThinking && (
                    <div className="flex justify-start message-enter">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mr-2 shrink-0">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>
                      </div>
                      <div className="bg-white px-4 py-2.5 rounded-2xl rounded-bl-md shadow-sm border border-gray-100">
                        <div className="flex gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-400 loading-dot" /><div className="w-2 h-2 rounded-full bg-emerald-400 loading-dot" /><div className="w-2 h-2 rounded-full bg-emerald-400 loading-dot" /></div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            {!isThinking && (
              <div className="shrink-0 px-4 pb-1.5">
                <div className="flex flex-wrap gap-1.5">
                  {visibleFn.map((fn) => (
                    <button key={fn.id} onClick={() => fn.name === '更多' ? setShowAllFn(!showAllFn) : onQuickFunction(fn.name)}
                      className="flex items-center gap-1 px-2.5 py-1.5 bg-white rounded-lg border border-gray-200 text-[11px] font-medium text-gray-600 hover:bg-gray-50 transition-all card-press">
                      <span style={{ color: fn.color }}>{iconSvg[fn.icon]}</span>
                      {fn.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="shrink-0 px-4 pb-2 pt-1">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <button type="button" onClick={() => setShowAllFn(!showAllFn)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-400 hover:bg-gray-50 shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                </button>
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
                  placeholder="安排任务，光宇云享帮你完成" className="flex-1 h-9 px-4 rounded-full bg-white border border-gray-200 text-sm text-gray-800 placeholder-gray-400 input-focus" />
                <button type="submit" disabled={!input.trim() || isThinking}
                  className={`w-8 h-8 flex items-center justify-center rounded-full transition-all shrink-0 ${input.trim() ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm' : 'bg-gray-200 text-gray-400'}`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ══════ TASKS ══════ */}
        {activeTab === 'tasks' && (
          <div className="h-full flex flex-col">
            <div className="shrink-0 px-4 pt-2 pb-2">
              <div className="flex gap-2 mb-2">
                {[
                  { key: 'all' as const, label: '全部' },
                  { key: 'running' as const, label: '运行中' },
                  { key: 'scheduled' as const, label: '已暂停' },
                ].map((t) => (
                  <button key={t.key} onClick={() => setTaskFilter(t.key)}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all ${taskFilter === t.key ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {t.label}
                  </button>
                ))}
                <button onClick={() => setShowCreateTask(true)} className="ml-auto w-7 h-7 flex items-center justify-center rounded-full bg-emerald-500 text-white hover:bg-emerald-600">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-4 pb-3 no-scrollbar">
              {filteredTasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  </div>
                  <p className="text-xs text-gray-400">暂无任务</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredTasks.map((task) => {
                    const attachedSkill = skills.find(s => s.id === task.attachedSkillId);
                    return (
                      <div key={task.id} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 relative">
                        <div className="flex items-start justify-between mb-1">
                          <div className="flex items-center gap-1.5 flex-1 min-w-0">
                            <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${task.isActive ? 'bg-emerald-400 status-blink' : 'bg-gray-300'}`} />
                            <h3 className="text-xs font-semibold text-gray-800 truncate">{task.title}</h3>
                          </div>
                          <button onClick={() => setTaskMenu(taskMenu === task.id ? null : task.id)}
                            className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-gray-100 shrink-0 relative">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                            {taskMenu === task.id && (
                              <div className="absolute right-0 top-5 w-20 bg-white rounded-lg shadow-lg border border-gray-100 z-50 overflow-hidden fade-in">
                                <button onClick={() => { onToggleTask(task.id); setTaskMenu(null); }} className="w-full px-2 py-1.5 text-left text-[10px] text-gray-700 hover:bg-gray-50">{task.isActive ? '暂停' : '启动'}</button>
                                <button onClick={() => { setEditingTask(task); setTaskMenu(null); }} className="w-full px-2 py-1.5 text-left text-[10px] text-gray-700 hover:bg-gray-50">编辑</button>
                                <button onClick={() => { onDeleteTask(task.id); setTaskMenu(null); }} className="w-full px-2 py-1.5 text-left text-[10px] text-red-500 hover:bg-red-50">删除</button>
                              </div>
                            )}
                          </button>
                        </div>
                        <p className="text-[11px] text-gray-400 line-clamp-2 mb-1.5">{task.description}</p>
                        {attachedSkill && (
                          <div className="flex items-center gap-1 mb-1.5 px-1.5 py-0.5 rounded w-fit" style={{ backgroundColor: attachedSkill.color + '10' }}>
                            <span className="text-[10px]">{attachedSkill.icon}</span>
                            <span className="text-[10px] font-medium" style={{ color: attachedSkill.color }}>{attachedSkill.name}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">{task.schedule}</span>
                          <span className="text-[9px] text-emerald-500 font-medium">{task.runCount} 次</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}



        {/* ══════ POINTS ══════ */}
        {activeTab === 'points' && (
          <div className="h-full overflow-y-auto no-scrollbar">
            {/* Points Card */}
            <div className="mx-4 mt-2 mb-3">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-500">我的积分</span>
                  <button onClick={() => setShowPointsDetail(true)} className="text-xs text-gray-400 flex items-center gap-1 hover:text-gray-600">
                    查看明细
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </button>
                </div>
                <p className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">
                  {totalPoints.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
                <div className="w-full h-2 bg-gray-100 rounded-full mb-2 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(percentage, 100)}%`, background: 'linear-gradient(90deg, #10b981, #059669)' }} />
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-gray-400">{totalUsed.toLocaleString()} / {totalQuota.toLocaleString()}</span>
                  <span className="text-xs text-gray-400">{totalPoints.toLocaleString()} 剩余</span>
                </div>
                <div className="space-y-2.5 mb-5">
                  {packages.map((pkg) => (
                    <div key={pkg.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500">{pkg.name}</p>
                        <p className="text-sm font-semibold text-gray-800">{pkg.points.toLocaleString()}<span className="text-gray-400 font-normal">/{pkg.total.toLocaleString()}</span></p>
                      </div>
                      <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: pkg.total > 0 ? `${(pkg.used / pkg.total) * 100}%` : '0%', backgroundColor: pkg.color }} />
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={() => setShowUpgrade(true)} className="w-full h-11 rounded-xl bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition-colors mb-2.5">升级 / 购买积分</button>
                <button onClick={() => setShowRedeem(true)} className="w-full h-11 rounded-xl border border-emerald-500 text-emerald-500 text-sm font-medium hover:bg-emerald-50 transition-colors">兑换码</button>
              </div>
            </div>

            {/* Quick links */}
            <div className="px-4 pb-6">
              <button onClick={() => setShowShareDetail(true)} className="w-full flex items-center gap-3 px-4 py-3.5 bg-white rounded-2xl shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors text-left">
                <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>
                  </svg>
                </div>
                <span className="flex-1 text-sm text-gray-800">我的分享</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Points Detail ── */}
      {showPointsDetail && <PointsDetailPage totalPoints={totalPoints} onClose={() => setShowPointsDetail(false)} />}

      {/* ── Share Detail ── */}
      {showShareDetail && <ShareDetailPage onClose={() => setShowShareDetail(false)} />}

      {/* ── Daily Lottery ── */}
      {showLottery && <DailyLotteryPage onClose={() => setShowLottery(false)} />}

      {/* ── Task Create Modal ── */}
      {(showCreateTask || editingTask) && (
        <TaskCreateModal skills={skills} task={editingTask}
          onClose={() => { setShowCreateTask(false); setEditingTask(null); }}
          onSubmit={(data) => {
            if (editingTask) { onDeleteTask(editingTask.id); onCreateTask({ ...data, isActive: editingTask.isActive }); setEditingTask(null); }
            else { onCreateTask({ ...data, isActive: true }); setShowCreateTask(false); }
          }} />
      )}





      {/* ── Redeem Modal ── */}
      {showRedeem && (
        <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowRedeem(false)} />
          <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up">
            <div className="flex justify-center mb-4"><div className="w-10 h-1 bg-gray-300 rounded-full" /></div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">兑换码</h3>
            <p className="text-sm text-gray-500 mb-4">输入兑换码获取积分奖励</p>
            <input type="text" value={redeemCode} onChange={(e) => setRedeemCode(e.target.value)} placeholder="请输入兑换码" className="w-full h-12 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus mb-4" autoFocus />
            <button onClick={() => { if (redeemCode.trim()) { setShowRedeem(false); setRedeemCode(''); } }} disabled={!redeemCode.trim()} className={`w-full h-12 rounded-full text-sm font-medium ${redeemCode.trim() ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-gray-200 text-gray-400'}`}>兑换</button>
            <button onClick={() => setShowRedeem(false)} className="w-full h-12 mt-2 text-sm text-gray-500">取消</button>
          </div>
        </div>
      )}

      {/* ── Upgrade Modal ── */}
      {showUpgrade && (
        <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowUpgrade(false)} />
          <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up max-h-[85%] overflow-y-auto">
            <div className="flex justify-center mb-4"><div className="w-10 h-1 bg-gray-300 rounded-full" /></div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">选择套餐</h3>
            <div className="space-y-3 mb-6">
              {[
                { name: '基础体验包', price: '¥9.9', points: '500 积分', desc: '适合轻度用户', color: '#10b981' },
                { name: '专业版', price: '¥49', points: '3,000 积分', desc: '适合专业用户', color: '#3b82f6', recommended: true },
                { name: '活动赠送包', price: '¥99', points: '8,750 积分', desc: '超值优惠', color: '#f59e0b' },
                { name: '加量包', price: '¥199', points: '20,000 积分', desc: '团队使用', color: '#8b5cf6' },
              ].map((plan) => (
                <button key={plan.name} onClick={() => setShowUpgrade(false)} className="w-full p-4 rounded-2xl border-2 border-gray-100 hover:border-emerald-500 transition-all text-left relative card-press">
                  {plan.recommended && <span className="absolute -top-2 right-4 px-2 py-0.5 bg-emerald-500 text-white text-[10px] font-medium rounded-full">推荐</span>}
                  <div className="flex items-center justify-between mb-1"><span className="text-sm font-semibold text-gray-800">{plan.name}</span><span className="text-lg font-bold" style={{ color: plan.color }}>{plan.price}</span></div>
                  <p className="text-xs text-gray-500">{plan.desc}</p>
                  <p className="text-xs font-medium mt-1" style={{ color: plan.color }}>{plan.points}</p>
                </button>
              ))}
            </div>
            <button onClick={() => setShowUpgrade(false)} className="w-full h-12 text-sm text-gray-500">取消</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════
   Sub Components
   ═══════════════════════════════════════════ */

function ChatEmpty({ onQuick }: { onQuick: (name: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full py-12">
      <div className="w-28 h-28 mb-5">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="35" y="50" width="50" height="40" rx="12" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="2"/>
          <rect x="30" y="20" width="60" height="40" rx="16" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="2"/>
          <rect x="38" y="28" width="44" height="24" rx="8" fill="#1f2937"/>
          <rect x="46" y="36" width="8" height="8" rx="2" fill="#10b981"/><rect x="66" y="36" width="8" height="8" rx="2" fill="#10b981"/>
          <line x1="60" y1="20" x2="60" y2="8" stroke="#9ca3af" strokeWidth="2"/><circle cx="60" cy="6" r="4" fill="#10b981"/>
          <rect x="20" y="58" width="12" height="8" rx="4" fill="#d1d5db"/><rect x="88" y="58" width="12" height="8" rx="4" fill="#d1d5db"/>
          <rect x="42" y="85" width="36" height="4" rx="2" fill="#6b7280"/><rect x="38" y="89" width="44" height="6" rx="3" fill="#9ca3af"/>
        </svg>
      </div>
      <h2 className="text-lg font-bold text-gray-800 mb-1">光宇云享，我帮你</h2>
      <p className="text-xs text-gray-400 mb-5">安排任务，光宇云享帮你完成</p>
      <button onClick={() => onQuick('开始云端工作')} className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-full hover:bg-blue-700 transition-colors">开始云端工作</button>
    </div>
  );
}

function TaskCreateModal({ skills, task, onClose, onSubmit }: {
  skills: Skill[]; task: Task | null; onClose: () => void;
  onSubmit: (data: { title: string; description: string; schedule: string; attachedSkillId?: string }) => void;
}) {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [scheduleType, setScheduleType] = useState<'period' | 'interval' | 'once'>('period');
  const [periodType, setPeriodType] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [periodValue, setPeriodValue] = useState('周一');
  const [periodTime, setPeriodTime] = useState('08:00');
  const [intervalValue, setIntervalValue] = useState('1');
  const [intervalUnit, setIntervalUnit] = useState<'hour' | 'minute'>('hour');
  const [onceDate, setOnceDate] = useState('');
  const [onceTime, setOnceTime] = useState('09:00');
  const [skillId, setSkillId] = useState<string | undefined>(task?.attachedSkillId);
  const [step, setStep] = useState(1);
  const activeSkills = skills.filter(s => s.isActive);
  const selectedSkill = skills.find(s => s.id === skillId);
  const totalSteps = 4;
  const buildSchedule = () => {
    if (scheduleType === 'period') {
      if (periodType === 'daily') return `每天 ${periodTime}`;
      if (periodType === 'weekly') return `每周${periodValue.replace('周','')} ${periodTime}`;
      return `每月${periodValue}日 ${periodTime}`;
    }
    if (scheduleType === 'interval') return `每 ${intervalValue} ${intervalUnit === 'hour' ? '小时' : '分钟'}`;
    return `${onceDate} ${onceTime}`;
  };
  const handleDone = () => { if (!title.trim()) return; onSubmit({ title: title.trim(), description: description.trim(), schedule: buildSchedule(), attachedSkillId: skillId }); };

  return (
    <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up max-h-[85%] overflow-y-auto">
        <div className="flex justify-center mb-3"><div className="w-10 h-1 bg-gray-300 rounded-full" /></div>
        <div className="flex items-center gap-1.5 mb-4">
          {Array.from({ length: totalSteps }, (_, i) => (<div key={i} className={`flex-1 h-0.5 rounded-full ${step > i ? 'bg-emerald-500' : 'bg-gray-200'}`} />))}
        </div>
        {step === 1 && (<div className="fade-in"><h3 className="text-base font-semibold text-gray-800 mb-3">任务信息</h3><label className="text-xs text-gray-500 mb-1 block">任务名称</label><input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="例如：每日资讯推送" className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus mb-3" autoFocus /><label className="text-xs text-gray-500 mb-1 block">任务描述</label><textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="描述这个任务要做什么..." className="w-full h-20 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus resize-none" /></div>)}
        {step === 2 && (<div className="fade-in">
          <h3 className="text-base font-semibold text-gray-800 mb-3">执行频率</h3>
          {/* 周期类型 Tab */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-4">
            {[{key:'period',label:'周期'},{key:'interval',label:'按间隔'},{key:'once',label:'单次'}].map(t => (
              <button key={t.key} onClick={() => setScheduleType(t.key as typeof scheduleType)}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${scheduleType === t.key ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'}`}>{t.label}</button>
            ))}
          </div>
          {/* 周期 */}
          {scheduleType === 'period' && (
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-xs text-gray-500 mb-1 block">周期</label>
                  <select value={periodType} onChange={e => setPeriodType(e.target.value as typeof periodType)}
                    className="w-full h-11 px-3 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus appearance-none">
                    <option value="daily">每天</option>
                    <option value="weekly">每周</option>
                    <option value="monthly">每月</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-500 mb-1 block">时间</label>
                  <input type="time" value={periodTime} onChange={e => setPeriodTime(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
                </div>
              </div>
              {periodType === 'weekly' && (
                <div>
                  <label className="text-xs text-gray-500 mb-2 block">选择星期</label>
                  <div className="flex gap-2 flex-wrap">
                    {['周一','周二','周三','周四','周五','周六','周日'].map(d => (
                      <button key={d} onClick={() => setPeriodValue(d)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${periodValue === d ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-500'}`}>{d}</button>
                    ))}
                  </div>
                </div>
              )}
              {periodType === 'monthly' && (
                <div>
                  <label className="text-xs text-gray-500 mb-2 block">选择日期</label>
                  <div className="grid grid-cols-7 gap-1.5">
                    {Array.from({length:31},(_,i)=>(
                      <button key={i+1} onClick={() => setPeriodValue(String(i+1))}
                        className={`h-8 rounded-lg text-xs font-medium transition-all ${periodValue === String(i+1) ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-600'}`}>{i+1}</button>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2 p-3 bg-emerald-50 rounded-xl">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <p className="text-xs text-emerald-700 font-medium">
                  {periodType === 'daily' ? `每天 ${periodTime}` : periodType === 'weekly' ? `每周${periodValue.replace('周','')} ${periodTime}` : `每月${periodValue}日 ${periodTime}`}
                </p>
              </div>
            </div>
          )}
          {/* 按间隔 */}
          {scheduleType === 'interval' && (
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-xs text-gray-500 mb-1 block">间隔数值</label>
                  <input type="number" value={intervalValue} onChange={e => setIntervalValue(e.target.value)}
                    min="1" placeholder="1" className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-500 mb-1 block">单位</label>
                  <select value={intervalUnit} onChange={e => setIntervalUnit(e.target.value as typeof intervalUnit)}
                    className="w-full h-11 px-3 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus appearance-none">
                    <option value="hour">小时</option>
                    <option value="minute">分钟</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-emerald-50 rounded-xl">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <p className="text-xs text-emerald-700 font-medium">每 {intervalValue} {intervalUnit === 'hour' ? '小时' : '分钟'}执行一次</p>
              </div>
            </div>
          )}
          {/* 单次 */}
          {scheduleType === 'once' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">执行日期</label>
                <input type="date" value={onceDate} onChange={e => setOnceDate(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">执行时间</label>
                <input type="time" value={onceTime} onChange={e => setOnceTime(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
              </div>
              <div className="flex items-center gap-2 p-3 bg-emerald-50 rounded-xl">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <p className="text-xs text-emerald-700 font-medium">{onceDate ? `${onceDate} ${onceTime}` : '请选择执行日期和时间'}</p>
              </div>
            </div>
          )}
        </div>)}
        {step === 3 && (<div className="fade-in"><h3 className="text-base font-semibold text-gray-800 mb-3">挂载技能</h3><div className="space-y-1.5 max-h-52 overflow-y-auto no-scrollbar"><button onClick={() => setSkillId(undefined)} className={`w-full px-3 py-2.5 rounded-xl text-sm text-left border-2 transition-all ${!skillId ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-transparent'}`}><div className="flex items-center gap-2">{Icons.Robot('#9ca3af')}<span className="font-medium text-gray-600">默认助手</span></div></button>{activeSkills.map(s => (<button key={s.id} onClick={() => setSkillId(s.id)} className={`w-full px-3 py-2.5 rounded-xl text-sm text-left border-2 transition-all ${skillId === s.id ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-50 border-transparent'}`}><div className="flex items-center gap-2"><SkillIcon name={s.name} icon={s.icon} size={18} color={s.color} /><span className="font-medium">{s.name}</span><span className="text-[10px] px-1 rounded" style={{ color: s.color, backgroundColor: s.color + '15' }}>{s.category}</span></div></button>))}</div></div>)}
        {step === 4 && (<div className="fade-in"><h3 className="text-base font-semibold text-gray-800 mb-3">确认</h3><div className="space-y-2"><div className="bg-gray-50 rounded-xl p-3"><p className="text-[10px] text-gray-400">任务</p><p className="text-sm font-medium text-gray-800">{title}</p></div><div className="bg-gray-50 rounded-xl p-3"><p className="text-[10px] text-gray-400">时间</p><p className="text-sm text-gray-800">{scheduleType === 'period' ? (periodType === 'daily' ? `每天 ${periodTime}` : periodType === 'weekly' ? `每周${periodValue.replace('周','')} ${periodTime}` : `每月${periodValue}日 ${periodTime}`) : scheduleType === 'interval' ? `每 ${intervalValue} ${intervalUnit === 'hour' ? '小时' : '分钟'}` : `${onceDate || '未选择日期'} ${onceTime}`}</p></div><div className="bg-gray-50 rounded-xl p-3"><p className="text-[10px] text-gray-400">技能</p><div className="flex items-center gap-1.5 mt-0.5">{selectedSkill ? <><SkillIcon name={selectedSkill.name} icon={selectedSkill.icon} size={16} color={selectedSkill.color} /><span className="text-sm font-medium" style={{ color: selectedSkill.color }}>{selectedSkill.name}</span></> : <>{Icons.Robot('#9ca3af')}<span className="text-sm text-gray-500">默认助手</span></>}</div></div></div></div>)}
        <div className="flex gap-3 mt-5">
          {step > 1 && <button onClick={() => setStep(step - 1)} className="flex-1 h-11 rounded-full bg-gray-100 text-gray-600 text-sm font-medium">上一步</button>}
          {step < totalSteps ? <button onClick={() => setStep(step + 1)} disabled={step === 1 && !title.trim()} className={`flex-1 h-11 rounded-full text-sm font-medium ${step === 1 && !title.trim() ? 'bg-gray-200 text-gray-400' : 'bg-emerald-500 text-white hover:bg-emerald-600'}`}>下一步</button> : <button onClick={handleDone} className="flex-1 h-11 rounded-full bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600">确认创建</button>}
        </div>
        <button onClick={onClose} className="w-full h-10 mt-1 text-sm text-gray-500">取消</button>
      </div>
    </div>
  );
}



/* ──── Sub Components ──── */
