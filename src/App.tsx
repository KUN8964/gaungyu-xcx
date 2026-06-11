import { useState, useEffect, useRef } from 'react';
import './App.css';
import type { Tab, Message, Task, PointPackage, Banner, Skill } from './types';
import { appConfig, mockBanner, mockCurrentUser, mockInviteConfig, mockMessages, mockPackages, mockSkills, mockTasks, quickFunctions } from './data/mockData';
import UnifiedWorkspace from './sections/UnifiedWorkspace';
import NodesPage from './sections/NodesPage';
import ProfilePage from './sections/ProfilePage';
import SkillLibrary from './sections/SkillLibrary';

/* ═══════════════════════════════════════════ */
function App() {
  const [activeTab, setActiveTab] = useState<Tab>('chat');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [skills, setSkills] = useState<Skill[]>(mockSkills);
  const [packages] = useState<PointPackage[]>(mockPackages);
  const [banner, setBanner] = useState<Banner | null>(mockBanner);
  const [isThinking, setIsThinking] = useState(false);
  const [showSkillLibrary, setShowSkillLibrary] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const totalPoints = packages.reduce((s, p) => s + p.points, 0);
  const totalUsed = packages.reduce((s, p) => s + p.used, 0);
  const totalQuota = packages.reduce((s, p) => s + p.total, 0);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isThinking]);

  const handleSend = (content: string) => {
    setMessages(p => [...p, { id: Date.now().toString(), role: 'user', content, timestamp: Date.now() }]);
    setIsThinking(true);
    setTimeout(() => {
      setIsThinking(false);
      setMessages(p => [...p, { id: (Date.now() + 1).toString(), role: 'assistant', content: `收到你的消息："${content}"\n\n我来帮你处理这个任务。`, timestamp: Date.now() }]);
    }, 1500);
  };

  const tabs = [
    { key: 'chat' as const, label: '工作台', icon: 'LayoutGrid' },
    { key: 'nodes' as const, label: '网络', icon: 'Server' },
    { key: 'profile' as const, label: '我的', icon: 'User' },
  ];
  const isDark = theme === 'dark';
  const statusColor = isDark ? '#f8fafc' : '#111827';

  return (
    <div className={`gy-stage ${isDark ? 'gy-dark' : 'gy-light'} h-screen w-full flex justify-center items-center p-0 md:p-4`}>
      <div className={`gy-phone ${isDark ? 'gy-dark' : 'gy-light'} w-full max-w-[430px] h-[100dvh] md:h-[850px] md:rounded-[40px] overflow-hidden flex flex-col relative`}>
        {/* Status bar */}
        <div className="gy-status h-11 flex items-center justify-between px-6 select-none z-50 shrink-0">
          <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{appConfig.statusBarTime}</span>
          <div className="flex items-center gap-1.5">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M1 8.5C1 8.5 2.5 10 4.5 10C6.5 10 8 8.5 8 8.5" stroke={statusColor} strokeWidth="1.5" strokeLinecap="round"/><path d="M8 8.5C8 8.5 9.5 10 11.5 10C13.5 10 15 8.5 15 8.5" stroke={statusColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.42"/><path d="M4 5.5C4 5.5 5.5 7 7.5 7C9.5 7 11 5.5 11 5.5" stroke={statusColor} strokeWidth="1.5" strokeLinecap="round"/><circle cx="7.5" cy="3" r="1" fill={statusColor}/></svg>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M2 4C2 4 3.5 5.5 5.5 5.5C7.5 5.5 9 4 9 4" stroke={statusColor} strokeWidth="1.5" strokeLinecap="round"/><path d="M9 4C9 4 10.5 5.5 12.5 5.5C14.5 5.5 16 4 16 4" stroke={statusColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.42"/><path d="M5.5 1.5C5.5 1.5 7 3 8.5 3C10 3 11.5 1.5 11.5 1.5" stroke={statusColor} strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="8.5" r="1" fill={statusColor}/></svg>
            <div className={`w-6 h-3 border rounded-sm relative ${isDark ? 'border-white/70' : 'border-gray-800'}`}><div className={`absolute inset-0.5 rounded-sm w-4 ${isDark ? 'bg-white/80' : 'bg-gray-800'}`} /></div>
          </div>
        </div>

        {/* Page content */}
        <div className="flex-1 overflow-hidden relative">
          {activeTab === 'chat' && (
            <UnifiedWorkspace
              messages={messages} isThinking={isThinking} onSendMessage={handleSend}
              quickFunctions={quickFunctions} onQuickFunction={(name) => handleSend(`帮我使用${name}功能`)}
              banner={banner} onDismissBanner={() => setBanner(null)}
              tasks={tasks} skills={skills}
              onCreateTask={(task) => setTasks(p => [{ ...task, id: Date.now().toString(), runCount: 0, createdAt: new Date().toISOString().split('T')[0] }, ...p])}
              onDeleteTask={(id) => setTasks(p => p.filter(t => t.id !== id))}
              onToggleTask={(id) => setTasks(p => p.map(t => t.id === id ? { ...t, isActive: !t.isActive } : t))}
              totalPoints={totalPoints} totalUsed={totalUsed} totalQuota={totalQuota} packages={packages}
              theme={theme}
              onToggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
            />
          )}
          {activeTab === 'nodes' && <NodesPage />}
          {activeTab === 'profile' && (
            <ProfilePage
              user={mockCurrentUser}
              appConfig={appConfig}
              inviteConfig={mockInviteConfig}
              activeTaskCount={tasks.filter(task => task.isActive).length}
              skillCount={skills.length}
              onOpenSkillLibrary={() => setShowSkillLibrary(true)}
              theme={theme}
              onToggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
            />
          )}

          {/* Skill Library overlay */}
          {showSkillLibrary && (
            <SkillLibrary skills={skills}
              onCreateSkill={(skill) => setSkills(p => [{ ...skill, id: Date.now().toString(), createdAt: new Date().toISOString().split('T')[0] }, ...p])}
              onUpdateSkill={(id, updates) => setSkills(p => p.map(s => s.id === id ? { ...s, ...updates } : s))}
              onDeleteSkill={(id) => { setSkills(p => p.filter(s => s.id !== id)); setTasks(p => p.map(t => t.attachedSkillId === id ? { ...t, attachedSkillId: undefined } : t)); }}
              onClose={() => setShowSkillLibrary(false)}
            />
          )}
        </div>

        {/* Bottom Tab Bar - 3 tabs */}
        <div className="gy-tabbar shrink-0 h-[60px] flex items-center justify-around px-4 z-50">
          {tabs.map((tab) => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`gy-tab flex flex-col items-center justify-center gap-0.5 w-16 h-12 rounded-xl transition-all duration-200 relative ${activeTab === tab.key ? 'is-active text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}>
              <TabIcon name={tab.icon} active={activeTab === tab.key} theme={theme} />
              <span className={`text-[10px] font-medium ${activeTab === tab.key ? 'text-blue-600' : 'text-gray-400'}`}>{tab.label}</span>
              {activeTab === tab.key && <div className="gy-tab-indicator absolute -bottom-[2px] w-4 h-[2px] bg-blue-600 rounded-full" />}
            </button>
          ))}
        </div>

        {/* Home indicator */}
        <div className="gy-home h-1 flex justify-center pb-2 shrink-0">
          <div className={`w-28 h-1 rounded-full ${isDark ? 'bg-white/24' : 'bg-gray-300'}`} />
        </div>
      </div>
    </div>
  );
}

function TabIcon({ name, active, theme }: { name: string; active: boolean; theme: 'light' | 'dark' }) {
  const color = active ? (theme === 'dark' ? '#7fb0ff' : '#2563eb') : (theme === 'dark' ? '#697386' : '#9ca3af');
  if (name === 'LayoutGrid') return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>
    </svg>
  );
  if (name === 'Server') return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>
    </svg>
  );
  if (name === 'User') return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  );
  return null;
}

export default App;
