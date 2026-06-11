import { useState } from 'react';

interface GnsRecord {
  id: string;
  type: 'earn' | 'spend' | 'stake' | 'reward';
  amount: number;
  date: string;
  desc: string;
}

const mockRecords: GnsRecord[] = [
  { id: '1', type: 'earn', amount: 12.5, date: '6/5 08:30', desc: '节点存储贡献奖励' },
  { id: '2', type: 'earn', amount: 8.2, date: '6/4 08:30', desc: '节点带宽贡献奖励' },
  { id: '3', type: 'stake', amount: -50, date: '6/3 14:20', desc: '质押锁定' },
  { id: '4', type: 'reward', amount: 100, date: '6/1 00:00', desc: '月度活跃奖励' },
  { id: '5', type: 'earn', amount: 15.8, date: '5/31 08:30', desc: '节点算力贡献奖励' },
  { id: '6', type: 'spend', amount: -30, date: '5/28 16:45', desc: '兑换积分' },
  { id: '7', type: 'earn', amount: 10.4, date: '5/27 08:30', desc: '节点存储贡献奖励' },
  { id: '8', type: 'stake', amount: -100, date: '5/25 09:10', desc: '质押锁定' },
  { id: '9', type: 'reward', amount: 50, date: '5/20 00:00', desc: '邀请好友奖励' },
  { id: '10', type: 'earn', amount: 6.7, date: '5/18 08:30', desc: '节点带宽贡献奖励' },
];

const typeConfig: Record<string, { label: string; color: string; bg: string; sign: string }> = {
  earn:   { label: '收入', color: '#10b981', bg: '#ecfdf5', sign: '+' },
  spend:  { label: '支出', color: '#ef4444', bg: '#fef2f2', sign: '' },
  stake:  { label: '质押', color: '#f59e0b', bg: '#fffbeb', sign: '' },
  reward: { label: '奖励', color: '#3b82f6', bg: '#eff6ff', sign: '+' },
};

export default function GnsDetailPage({ balance, onClose }: { balance: number; onClose: () => void }) {
  const [filter, setFilter] = useState<'all' | 'earn' | 'spend' | 'stake' | 'reward'>('all');

  const filtered = filter === 'all' ? mockRecords : mockRecords.filter(r => r.type === filter);
  const totalEarned = mockRecords.filter(r => r.amount > 0).reduce((s, r) => s + r.amount, 0);
  const totalSpent = mockRecords.filter(r => r.amount < 0).reduce((s, r) => s + Math.abs(r.amount), 0);
  const staked = mockRecords.filter(r => r.type === 'stake').reduce((s, r) => s + Math.abs(r.amount), 0);

  return (
    <div className="absolute inset-0 z-[100] bg-white flex flex-col slide-in-left">
      {/* Header */}
      <div className="shrink-0 flex items-center gap-3 px-4 py-3 border-b border-gray-100">
        <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h1 className="text-base font-semibold text-gray-900">我的 GNS</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Balance Card */}
        <div className="mx-4 mt-4 mb-4">
          <div className="rounded-[20px] p-5 text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 60%, #fbbf24 100%)' }}>
            {/* Decorative circles */}
            <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/10" />
            <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-white/10" />
            <div className="relative z-10">
              <p className="text-xs text-amber-100 mb-3">当前余额</p>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold">{balance.toLocaleString()}</span>
                <span className="text-sm text-amber-100">GNS</span>
              </div>
              <p className="text-[10px] text-amber-100">光宇网络治理代币</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mx-4 mb-5 grid grid-cols-3 gap-2.5">
          {[
            { label: '累计收入', value: `+${totalEarned}`, color: '#10b981' },
            { label: '累计支出', value: `-${totalSpent}`, color: '#ef4444' },
            { label: '质押锁定', value: `${staked}`, color: '#f59e0b' },
          ].map(s => (
            <div key={s.label} className="rounded-[16px] p-3 text-center shadow-sm border border-gray-100">
              <p className="text-[10px] text-gray-400 mb-1">{s.label}</p>
              <p className="text-sm font-bold" style={{ color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* What is GNS */}
        <div className="mx-4 mb-5 rounded-[16px] bg-gray-50 p-4">
          <h3 className="text-sm font-bold text-gray-800 mb-2">什么是 GNS？</h3>
          <p className="text-xs text-gray-500 leading-relaxed">GNS（Guangyu Network Token）是光宇云享网络的原生治理代币。通过贡献存储空间、带宽和算力获得 GNS 奖励，可用于质押挖矿、兑换积分或参与网络治理投票。</p>
        </div>

        {/* Filter Tabs */}
        <div className="px-4 mb-3 flex gap-2">
          {[{k:'all',l:'全部'},{k:'earn',l:'收入'},{k:'spend',l:'支出'},{k:'stake',l:'质押'},{k:'reward',l:'奖励'}].map(t => (
            <button key={t.k} onClick={() => setFilter(t.k as typeof filter)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${filter === t.k ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
              {t.l}
            </button>
          ))}
        </div>

        {/* Records */}
        <div className="px-4 pb-6">
          <h3 className="text-sm font-bold text-gray-900 mb-3">收支明细</h3>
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
