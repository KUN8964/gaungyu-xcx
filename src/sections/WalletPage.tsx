import { useState } from 'react';

interface EarningRecord {
  id: string;
  type: 'storage' | 'bandwidth' | 'compute';
  amount: number;
  date: string;
  status: 'completed' | 'pending';
}

interface WithdrawRecord {
  id: string;
  amount: number;
  date: string;
  status: 'completed' | 'processing' | 'failed';
  method: string;
}

const mockEarnings: EarningRecord[] = [
  { id: '1', type: 'storage', amount: 45.20, date: '6/5', status: 'completed' },
  { id: '2', type: 'bandwidth', amount: 28.50, date: '6/4', status: 'completed' },
  { id: '3', type: 'compute', amount: 12.80, date: '6/3', status: 'completed' },
  { id: '4', type: 'storage', amount: 38.60, date: '6/2', status: 'completed' },
  { id: '5', type: 'bandwidth', amount: 22.30, date: '6/1', status: 'pending' },
];

const mockWithdrawals: WithdrawRecord[] = [
  { id: '1', amount: 200.00, date: '6/5 14:30', status: 'completed', method: '银行卡' },
  { id: '2', amount: 150.00, date: '6/2 09:15', status: 'completed', method: '银行卡' },
  { id: '3', amount: 100.00, date: '5/28 18:20', status: 'completed', method: '支付宝' },
  { id: '4', amount: 50.00, date: '5/20 11:00', status: 'processing', method: '银行卡' },
];

const typeMap: Record<string, { label: string; color: string }> = {
  storage: { label: '存储收益', color: '#3b82f6' },
  bandwidth: { label: '带宽收益', color: '#10b981' },
  compute: { label: '算力收益', color: '#f59e0b' },
};

const withdrawStatusMap: Record<string, { label: string; color: string; bg: string }> = {
  completed: { label: '已完成', color: '#10b981', bg: '#d1fae5' },
  processing: { label: '处理中', color: '#f59e0b', bg: '#fef3c7' },
  failed: { label: '失败', color: '#ef4444', bg: '#fee2e2' },
};

export default function WalletPage() {
  const [balance, setBalance] = useState(1245.60);
  const [gnsBalance] = useState(0);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [showDetail, setShowDetail] = useState(false);
  const [showWithdrawRecord, setShowWithdrawRecord] = useState(false);
  const [alipayAccount, setAlipayAccount] = useState('');
  const [realName, setRealName] = useState('');

  const totalEarnings = mockEarnings.reduce((s, e) => s + e.amount, 0);
  const totalWithdrawn = mockWithdrawals.filter(w => w.status === 'completed').reduce((s, w) => s + w.amount, 0);

  return (
    <div className="h-full flex flex-col bg-gray-50 overflow-y-auto no-scrollbar">
      {/* Balance Card */}
      <div className="mx-4 mt-3 mb-4">
        <div className="rounded-2xl p-5 text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%)' }}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-blue-100">我的余额</span>
            <button onClick={() => setShowDetail(true)} className="text-sm text-blue-100 flex items-center gap-1 hover:text-white">
              收益明细
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold">{balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            <span className="text-lg text-blue-200">元</span>
          </div>
        </div>
      </div>

      {/* GNS Card */}
      <div className="mx-4 mb-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-blue-600 font-medium">我的 GNS</span>
            <button className="text-xs text-gray-400 flex items-center gap-1">明细 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>
          </div>
          <p className="text-3xl font-bold text-gray-900">{gnsBalance}</p>
        </div>
      </div>

      {/* Withdrawal */}
      <div className="mx-4 mb-4">
        <button onClick={() => setShowWithdraw(true)}
          className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>
            </svg>
          </div>
          <span className="flex-1 text-sm font-medium text-gray-800">余额提现</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="px-4 mb-4">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: '本周收益', value: '¥156.80', color: '#2563eb' },
            { label: '本月收益', value: '¥328.50', color: '#10b981' },
            { label: '累计提现', value: `¥${totalWithdrawn.toFixed(2)}`, color: '#f59e0b' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-100">
              <p className="text-[10px] text-gray-400 mb-1">{s.label}</p>
              <p className="text-sm font-bold" style={{ color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Earnings */}
      <div className="px-4 pb-6">
        <h2 className="text-sm font-bold text-gray-900 mb-3">最近收益</h2>
        <div className="space-y-2">
          {mockEarnings.map((e) => {
            const t = typeMap[e.type];
            return (
              <div key={e.id} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: t.color + '15' }}>
                    <span className="text-xs" style={{ color: t.color }}>¥</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-800">{t.label}</p>
                    <p className="text-[10px] text-gray-400">{e.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-800">+{e.amount.toFixed(2)}</p>
                  <p className={`text-[10px] ${e.status === 'completed' ? 'text-emerald-500' : 'text-orange-500'}`}>{e.status === 'completed' ? '已到账' : '处理中'}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ═══════════ Withdraw Modal ═══════════ */}
      {showWithdraw && (
        <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowWithdraw(false)} />
          <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up">
            <div className="flex justify-center mb-4"><div className="w-10 h-1 bg-gray-300 rounded-full" /></div>

            {/* Header with record button */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">余额提现</h3>
              <button onClick={() => { setShowWithdraw(false); setShowWithdrawRecord(true); }}
                className="text-xs text-blue-600 flex items-center gap-1 hover:text-blue-700">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/>
                </svg>
                提现记录
              </button>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <p className="text-xs text-gray-400 mb-1">可提现金额</p>
              <p className="text-2xl font-bold text-gray-900">¥ {balance.toFixed(2)}</p>
            </div>

            {/* 提现方式 */}
            <div className="mb-4 flex items-center gap-2 px-1">
              <div className="flex items-center gap-1.5 text-sm text-blue-600 font-medium">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                支付宝
              </div>
            </div>

            {/* 真实姓名 */}
            <div className="mb-3">
              <label className="text-xs text-gray-500 mb-1 block">真实姓名</label>
              <input
                type="text"
                value={realName}
                onChange={(e) => setRealName(e.target.value)}
                placeholder="请输入真实姓名"
                className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus"
              />
            </div>

            {/* 支付宝账号 */}
            <div className="mb-3">
              <label className="text-xs text-gray-500 mb-1 block">支付宝账号</label>
              <input
                type="text"
                value={alipayAccount}
                onChange={(e) => setAlipayAccount(e.target.value)}
                placeholder="手机号或邮箱"
                className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus"
              />
            </div>

            {/* 提现金额 */}
            <div className="mb-4">
              <label className="text-xs text-gray-500 mb-1 block">提现金额</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">¥</span>
                <input type="number" value={withdrawAmount} onChange={(e) => setWithdrawAmount(e.target.value)} placeholder="输入提现金额" className="w-full h-12 pl-8 pr-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
              </div>
            </div>

            <button onClick={() => { if (withdrawAmount && realName.trim() && alipayAccount.trim()) { setBalance(p => p - parseFloat(withdrawAmount)); setShowWithdraw(false); setWithdrawAmount(''); setRealName(''); setAlipayAccount(''); } }} disabled={!withdrawAmount || parseFloat(withdrawAmount) > balance || !realName.trim() || !alipayAccount.trim()} className={`w-full h-12 rounded-full text-sm font-medium ${withdrawAmount && parseFloat(withdrawAmount) <= balance && realName.trim() && alipayAccount.trim() ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400'}`}>确认提现</button>
            <button onClick={() => setShowWithdraw(false)} className="w-full h-10 text-sm text-gray-500 mt-1">取消</button>
          </div>
        </div>
      )}

      {/* ═══════════ Withdraw Record Modal ═══════════ */}
      {showWithdrawRecord && (
        <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowWithdrawRecord(false)} />
          <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up max-h-[80%] overflow-y-auto">
            <div className="flex justify-center mb-4"><div className="w-10 h-1 bg-gray-300 rounded-full" /></div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">提现记录</h3>

            {/* Summary */}
            <div className="flex gap-3 mb-4">
              <div className="flex-1 bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-[10px] text-gray-400 mb-1">累计提现</p>
                <p className="text-base font-bold text-gray-900">¥{totalWithdrawn.toFixed(2)}</p>
              </div>
              <div className="flex-1 bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-[10px] text-gray-400 mb-1">提现次数</p>
                <p className="text-base font-bold text-gray-900">{mockWithdrawals.length} 次</p>
              </div>
            </div>

            {/* Record List */}
            <div className="space-y-2.5">
              {mockWithdrawals.map((w) => {
                const st = withdrawStatusMap[w.status];
                return (
                  <div key={w.id} className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-800">-¥{w.amount.toFixed(2)}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ color: st.color, backgroundColor: st.bg }}>{st.label}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-400">
                      <span>{w.method}</span>
                      <span>{w.date}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button onClick={() => setShowWithdrawRecord(false)} className="w-full h-12 rounded-full bg-gray-100 text-gray-600 text-sm font-medium mt-5">关闭</button>
          </div>
        </div>
      )}

      {/* ═══════════ Detail Modal ═══════════ */}
      {showDetail && (
        <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowDetail(false)} />
          <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up max-h-[80%] overflow-y-auto">
            <div className="flex justify-center mb-4"><div className="w-10 h-1 bg-gray-300 rounded-full" /></div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">收益明细</h3>
            <div className="space-y-3">
              {mockEarnings.map((e) => {
                const t = typeMap[e.type];
                return (
                  <div key={e.id} className="flex items-center justify-between py-2 border-b border-gray-50">
                    <div>
                      <p className="text-sm text-gray-800">{t.label}</p>
                      <p className="text-[10px] text-gray-400">{e.date}</p>
                    </div>
                    <span className="text-sm font-semibold text-blue-600">+{e.amount.toFixed(2)}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-sm text-gray-500">合计</span>
              <span className="text-lg font-bold text-gray-900">¥{totalEarnings.toFixed(2)}</span>
            </div>
            <button onClick={() => setShowDetail(false)} className="w-full h-12 rounded-full bg-gray-100 text-gray-600 text-sm font-medium mt-4">关闭</button>
          </div>
        </div>
      )}
    </div>
  );
}
