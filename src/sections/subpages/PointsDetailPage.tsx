import { useState } from 'react';

interface PointRecord {
  id: string;
  type: 'earn' | 'spend' | 'redeem' | 'reward';
  amount: number;
  date: string;
  desc: string;
}

const mockRecords: PointRecord[] = [
  { id: '1', type: 'spend', amount: -50, date: '6/5 14:32', desc: 'AI深度研究调用' },
  { id: '2', type: 'spend', amount: -30, date: '6/5 11:15', desc: '视频生成任务' },
  { id: '3', type: 'earn', amount: 10, date: '6/5 08:00', desc: '每日签到奖励' },
  { id: '4', type: 'spend', amount: -20, date: '6/4 16:48', desc: '幻灯片生成' },
  { id: '5', type: 'reward', amount: 200, date: '6/4 12:00', desc: '邀请好友注册奖励' },
  { id: '6', type: 'spend', amount: -100, date: '6/3 09:22', desc: '专业版技能调用' },
  { id: '7', type: 'earn', amount: 50, date: '6/2 08:00', desc: '连续签到7天奖励' },
  { id: '8', type: 'redeem', amount: 500, date: '6/1 20:10', desc: '兑换码兑换' },
  { id: '9', type: 'spend', amount: -80, date: '6/1 15:33', desc: '定时任务执行-每日复盘' },
  { id: '10', type: 'earn', amount: 5, date: '5/31 08:00', desc: '每日签到奖励' },
  { id: '11', type: 'spend', amount: -15, date: '5/30 10:05', desc: '对话消息消耗' },
  { id: '12', type: 'reward', amount: 1000, date: '5/28 00:00', desc: '月度活跃奖励' },
];

const typeConfig: Record<string, { label: string; color: string; bg: string }> = {
  earn:   { label: '获得', color: '#10b981', bg: '#ecfdf5' },
  spend:  { label: '消耗', color: '#ef4444', bg: '#fef2f2' },
  redeem: { label: '兑换', color: '#3b82f6', bg: '#eff6ff' },
  reward: { label: '奖励', color: '#f59e0b', bg: '#fffbeb' },
};

export default function PointsDetailPage({ totalPoints, onClose }: { totalPoints: number; onClose: () => void }) {
  const [filter, setFilter] = useState<'all' | 'earn' | 'spend' | 'redeem' | 'reward'>('all');

  const filtered = filter === 'all' ? mockRecords : mockRecords.filter(r => r.type === filter);
  const totalEarned = mockRecords.filter(r => r.amount > 0).reduce((s, r) => s + r.amount, 0);
  const totalSpent = mockRecords.filter(r => r.amount < 0).reduce((s, r) => s + Math.abs(r.amount), 0);

  return (
    <div className="absolute inset-0 z-[100] bg-white flex flex-col slide-in-left">
      {/* Header */}
      <div className="shrink-0 flex items-center gap-3 px-4 py-3 border-b border-gray-100">
        <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h1 className="text-base font-semibold text-gray-900">积分明细</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Balance Card */}
        <div className="mx-4 mt-4 mb-4">
          <div className="rounded-[20px] p-5 text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #059669 0%, #10b981 60%, #34d399 100%)' }}>
            <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/10" />
            <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-white/10" />
            <div className="relative z-10">
              <p className="text-xs text-emerald-100 mb-3">当前积分</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">{totalPoints.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mx-4 mb-5 grid grid-cols-2 gap-3">
          <div className="rounded-[16px] p-3 text-center shadow-sm border border-gray-100">
            <p className="text-[10px] text-gray-400 mb-1">累计获得</p>
            <p className="text-base font-bold text-emerald-600">+{totalEarned.toLocaleString()}</p>
          </div>
          <div className="rounded-[16px] p-3 text-center shadow-sm border border-gray-100">
            <p className="text-[10px] text-gray-400 mb-1">累计消耗</p>
            <p className="text-base font-bold text-red-500">-{totalSpent.toLocaleString()}</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="px-4 mb-3 flex gap-2 flex-wrap">
          {[{k:'all',l:'全部'},{k:'earn',l:'获得'},{k:'spend',l:'消耗'},{k:'redeem',l:'兑换'},{k:'reward',l:'奖励'}].map(t => (
            <button key={t.k} onClick={() => setFilter(t.k as typeof filter)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${filter === t.k ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
              {t.l}
            </button>
          ))}
        </div>

        {/* Records */}
        <div className="px-4 pb-6">
          <h3 className="text-sm font-bold text-gray-900 mb-3">收支记录</h3>
          <div className="space-y-2.5">
            {filtered.map(r => {
              const c = typeConfig[r.type];
              return (
                <div key={r.id} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-[12px] flex items-center justify-center" style={{ backgroundColor: c.bg }}>
                      <span className="text-[10px] font-bold" style={{ color: c.color }}>{c.label}</span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-800">{r.desc}</p>
                      <p className="text-[10px] text-gray-400">{r.date}</p>
                    </div>
                  </div>
                  <span className={`text-sm font-bold ${r.amount > 0 ? 'text-emerald-600' : 'text-gray-800'}`}>
                    {r.amount > 0 ? '+' : ''}{r.amount}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
