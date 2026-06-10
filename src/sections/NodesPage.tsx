import { useState } from 'react';
import GnsDetailPage from './subpages/GnsDetailPage';

/* ─── Types ─── */
interface EarningRecord { id: string; type: 'storage' | 'bandwidth' | 'compute'; amount: number; date: string; status: 'completed' | 'pending'; }
interface WithdrawRecord { id: string; amount: number; date: string; status: 'completed' | 'processing' | 'failed'; method: string; }
interface Device {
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

/* ─── Mock Data ─── */
const mockEarnings: EarningRecord[] = [
  { id: '1', type: 'storage', amount: 820.40, date: '6/5', status: 'completed' },
  { id: '2', type: 'bandwidth', amount: 456.80, date: '6/4', status: 'completed' },
  { id: '3', type: 'compute', amount: 312.50, date: '6/3', status: 'completed' },
  { id: '4', type: 'storage', amount: 286.60, date: '6/2', status: 'completed' },
  { id: '5', type: 'bandwidth', amount: 174.30, date: '6/1', status: 'pending' },
];
const mockWithdrawals: WithdrawRecord[] = [
  { id: '1', amount: 200.00, date: '6/5 14:30', status: 'completed', method: '银行卡' },
  { id: '2', amount: 150.00, date: '6/2 09:15', status: 'completed', method: '银行卡' },
  { id: '3', amount: 100.00, date: '5/28 18:20', status: 'completed', method: '支付宝' },
  { id: '4', amount: 50.00, date: '5/20 11:00', status: 'processing', method: '银行卡' },
];
const earnTypeMap: Record<string, { label: string; color: string; bg: string }> = {
  storage: { label: '存储', color: '#3b82f6', bg: '#eff6ff' },
  bandwidth: { label: '带宽', color: '#10b981', bg: '#ecfdf5' },
  compute: { label: '算力', color: '#f59e0b', bg: '#fffbeb' },
};
const withdrawStatusMap: Record<string, { label: string; color: string; bg: string }> = {
  completed: { label: '已完成', color: '#10b981', bg: '#d1fae5' },
  processing: { label: '处理中', color: '#f59e0b', bg: '#fef3c7' },
  failed: { label: '失败', color: '#ef4444', bg: '#fee2e2' },
};
const deviceStatusMap: Record<Device['status'], { label: string; dot: string; text: string; bg: string }> = {
  online: { label: '在线', dot: 'bg-emerald-400', text: 'text-emerald-600', bg: 'bg-emerald-50' },
  offline: { label: '离线', dot: 'bg-gray-300', text: 'text-gray-400', bg: 'bg-gray-50' },
  maintenance: { label: '维护中', dot: 'bg-amber-400', text: 'text-amber-600', bg: 'bg-amber-50' },
};
const mockDevices: Device[] = [
  { id: '1', serial: '2026042323049455ba', buyer: '17826806417', maintainer: '', maintainerContact: '', address: '', totalSpace: '10.9 TB', freeSpace: '10.7 TB', onlineDays: 6, status: 'online', model: 'HALOME H1', firmware: 'v2.2.0', lastSeen: '刚刚' },
  { id: '2', serial: '2026051231049445ab', buyer: '13912345678', maintainer: '张工', maintainerContact: '138****9088', address: '深圳市南山区科技园', totalSpace: '8.0 TB', freeSpace: '7.0 TB', onlineDays: 32, status: 'online', model: 'HALOME H1 Pro', firmware: 'v2.1.8', lastSeen: '3 分钟前' },
  { id: '3', serial: '2026031530540435cc', buyer: '18687654321', maintainer: '', maintainerContact: '', address: '', totalSpace: '4.0 TB', freeSpace: '0 TB', onlineDays: 0, status: 'offline', model: 'HALOME Lite', firmware: 'v2.0.4', lastSeen: '2 小时前' },
];

/* ─── Sparkline SVG ─── */
function Sparkline() {
  return (
    <svg viewBox="0 0 120 40" className="absolute right-3 top-1/2 -translate-y-1/2 w-[100px] h-[36px] opacity-40">
      <path d="M0 35 Q10 32 20 28 T40 22 T60 18 T80 12 T100 6 T120 2" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="120" cy="2" r="2.5" fill="white" />
    </svg>
  );
}

function PhoneStatusBar() {
  return (
    <div className="gy-status h-11 flex items-center justify-between px-6 select-none z-50 shrink-0">
      <span className="text-sm font-semibold text-gray-900">21:07</span>
      <div className="flex items-center gap-1.5">
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M1 8.5C1 8.5 2.5 10 4.5 10C6.5 10 8 8.5 8 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M8 8.5C8 8.5 9.5 10 11.5 10C13.5 10 15 8.5 15 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.42"/><path d="M4 5.5C4 5.5 5.5 7 7.5 7C9.5 7 11 5.5 11 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="7.5" cy="3" r="1" fill="currentColor"/></svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M2 4C2 4 3.5 5.5 5.5 5.5C7.5 5.5 9 4 9 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M9 4C9 4 10.5 5.5 12.5 5.5C14.5 5.5 16 4 16 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.42"/><path d="M5.5 1.5C5.5 1.5 7 3 8.5 3C10 3 11.5 1.5 11.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="8.5" r="1" fill="currentColor"/></svg>
        <div className="w-6 h-3 border border-current rounded-sm relative"><div className="absolute inset-0.5 bg-current rounded-sm w-4" /></div>
      </div>
    </div>
  );
}

function DeviceDetailPage({
  device,
  onClose,
  onSave,
}: {
  device: Device;
  onClose: () => void;
  onSave: (id: string, updates: Pick<Device, 'maintainer' | 'maintainerContact' | 'address'>) => void;
}) {
  const [maintainer, setMaintainer] = useState(device.maintainer);
  const [maintainerContact, setMaintainerContact] = useState(device.maintainerContact);
  const [address, setAddress] = useState(device.address);
  const [saved, setSaved] = useState(false);
  const status = deviceStatusMap[device.status];
  const hasChanges =
    maintainer !== device.maintainer ||
    maintainerContact !== device.maintainerContact ||
    address !== device.address;

  const handleSave = () => {
    onSave(device.id, {
      maintainer: maintainer.trim(),
      maintainerContact: maintainerContact.trim(),
      address: address.trim(),
    });
    setSaved(true);
  };

  const handleInput = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setSaved(false);
  };

  return (
    <div className="phone-fixed-page fixed left-1/2 top-1/2 z-[999] h-[100dvh] w-full max-w-[430px] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-gray-50 fade-in md:h-[850px] md:rounded-[40px]">
      <div className="h-full w-full bg-gray-50 flex flex-col shadow-2xl">
        <PhoneStatusBar />
        <div className="shrink-0 bg-white px-4 pt-3 pb-3 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h1 className="text-base font-semibold text-gray-900">设备详情</h1>
          <div className={`px-2 py-1 rounded-full ${status.bg} flex items-center gap-1`}>
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
            <span className={`text-[10px] font-medium ${status.text}`}>{status.label}</span>
          </div>
        </div>
      </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4">
        <div className="bg-white rounded-[20px] p-4 shadow-sm border border-gray-100 mb-3">
          <div className="flex items-center gap-3">
            <DeviceIcon />
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold text-gray-900">{device.serial.slice(-8)}</h2>
              <p className="text-[11px] text-gray-400 mt-0.5 break-all">{device.serial}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            <Metric label="总空间" value={device.totalSpace} />
            <Metric label="剩余空间" value={device.freeSpace} />
            <Metric label="在线天数" value={`${device.onlineDays}天`} />
          </div>
        </div>

        <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 mb-3 overflow-hidden">
          <DetailRow label="设备型号" value={device.model} />
          <DetailRow label="固件版本" value={device.firmware} />
          <DetailRow label="购买账号" value={device.buyer} />
          <DetailRow label="最后在线" value={device.lastSeen} last />
        </div>

        <div className="bg-white rounded-[20px] p-4 shadow-sm border border-gray-100 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-900">维护信息</h3>
            {saved && <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">已保存</span>}
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">维护人</label>
              <input
                type="text"
                value={maintainer}
                onChange={(e) => handleInput(setMaintainer)(e.target.value)}
                placeholder="填写维护人姓名"
                className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 placeholder-gray-400 input-focus"
              />
            </div>

            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">维护人联系方式</label>
              <input
                type="text"
                value={maintainerContact}
                onChange={(e) => handleInput(setMaintainerContact)(e.target.value)}
                placeholder="填写手机号或其他联系方式"
                className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 placeholder-gray-400 input-focus"
              />
            </div>

            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">设备地址</label>
              <textarea
                value={address}
                onChange={(e) => handleInput(setAddress)(e.target.value)}
                placeholder="填写设备所在地址"
                className="w-full h-20 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 placeholder-gray-400 input-focus resize-none"
              />
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={!hasChanges}
            className={`w-full h-12 rounded-full text-sm font-medium mt-5 transition-colors ${hasChanges ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400'}`}
          >
            保存维护信息
          </button>
        </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-xl p-3 text-center">
      <p className="text-[10px] text-gray-400 mb-1">{label}</p>
      <p className="text-sm font-bold text-gray-900">{value}</p>
    </div>
  );
}

function DetailRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <div className={`px-4 py-3 flex items-center justify-between gap-3 ${last ? '' : 'border-b border-gray-50'}`}>
      <span className="text-xs text-gray-400">{label}</span>
      <span className="text-sm font-medium text-gray-800 text-right break-all">{value}</span>
    </div>
  );
}

function BalanceDetailPage({
  balance,
  earnings,
  withdrawals,
  totalEarned,
  totalWithdrawn,
  onClose,
  onWithdraw,
  onShowWithdrawRecords,
}: {
  balance: number;
  earnings: EarningRecord[];
  withdrawals: WithdrawRecord[];
  totalEarned: number;
  totalWithdrawn: number;
  onClose: () => void;
  onWithdraw: () => void;
  onShowWithdrawRecords: () => void;
}) {
  const [flowFilter, setFlowFilter] = useState<'all' | 'income' | 'withdraw'>('all');
  const flows = [
    ...earnings.map((item) => ({
      id: `earning-${item.id}`,
      title: `${earnTypeMap[item.type].label}收益`,
      amount: item.amount,
      date: item.date,
      desc: item.status === 'completed' ? '已到账' : '处理中',
      color: '#2563eb',
      bg: '#eff6ff',
    })),
    ...withdrawals.map((item) => ({
      id: `withdraw-${item.id}`,
      title: `${item.method}提现`,
      amount: -item.amount,
      date: item.date,
      desc: withdrawStatusMap[item.status].label,
      color: withdrawStatusMap[item.status].color,
      bg: withdrawStatusMap[item.status].bg,
    })),
  ];
  const filteredFlows = flows.filter((item) => {
    if (flowFilter === 'income') return item.amount > 0;
    if (flowFilter === 'withdraw') return item.amount < 0;
    return true;
  });

  return (
    <div className="phone-fixed-page fixed left-1/2 top-1/2 z-[999] h-[100dvh] w-full max-w-[430px] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-gray-50 fade-in md:h-[850px] md:rounded-[40px]">
      <div className="h-full w-full bg-gray-50 flex flex-col shadow-2xl">
        <PhoneStatusBar />
        <div className="shrink-0 bg-white px-4 pt-3 pb-3 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h1 className="text-base font-semibold text-gray-900">余额详情</h1>
          <button onClick={onShowWithdrawRecords} className="text-xs text-blue-600 font-medium">提现记录</button>
        </div>
      </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4">
        <div className="rounded-[24px] p-5 text-white relative overflow-hidden mb-3" style={{ background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 54%, #60a5fa 100%)' }}>
          <Sparkline />
          <div className="relative z-10">
            <p className="text-xs text-blue-100 mb-3">当前余额</p>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-sm text-blue-100">¥</span>
              <span className="text-4xl font-bold tracking-tight">{balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <p className="text-[11px] text-blue-100">+3% vs. 上周</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3">
          <Metric label="累计收益" value={`¥${totalEarned.toFixed(2)}`} />
          <Metric label="累计提现" value={`¥${totalWithdrawn.toFixed(2)}`} />
          <Metric label="可提现" value={`¥${balance.toFixed(2)}`} />
        </div>

        <div className="bg-white rounded-[20px] p-4 shadow-sm border border-gray-100 mb-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-900">快捷操作</h3>
            <span className="text-[10px] text-gray-400">预计 T+1 到账</span>
          </div>
          <div className="flex gap-3">
            <button onClick={onWithdraw} className="flex-1 h-11 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">立即提现</button>
            <button onClick={onShowWithdrawRecords} className="flex-1 h-11 rounded-full bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors">查看提现</button>
          </div>
        </div>

        <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-900">资金流水</h3>
              <span className="text-[10px] text-gray-400">{filteredFlows.length} 条</span>
            </div>
            <div className="flex gap-2">
              {[
                { key: 'all' as const, label: '全部' },
                { key: 'income' as const, label: '收入' },
                { key: 'withdraw' as const, label: '提现' },
              ].map((item) => (
                <button
                  key={item.key}
                  onClick={() => setFlowFilter(item.key)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${flowFilter === item.key ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            {filteredFlows.map((item, index) => (
              <div key={item.id} className={`px-4 py-3 flex items-center justify-between gap-3 ${index < filteredFlows.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-[14px] flex items-center justify-center shrink-0" style={{ backgroundColor: item.bg }}>
                    <span className="text-xs font-bold" style={{ color: item.color }}>{item.amount > 0 ? '+' : '-'}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{item.title}</p>
                    <p className="text-[10px] text-gray-400">{item.date} · {item.desc}</p>
                  </div>
                </div>
                <span className={`text-sm font-bold ${item.amount > 0 ? 'text-blue-600' : 'text-gray-900'}`}>
                  {item.amount > 0 ? '+' : '-'}¥{Math.abs(item.amount).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Mini Bar Chart ─── */
function MiniBarChart() {
  const bars = [12, 18, 10, 22, 16, 28, 20, 32, 24, 36, 18, 30];
  const max = Math.max(...bars);
  return (
    <svg viewBox="0 0 72 28" className="w-[72px] h-[28px]">
      {bars.map((h, i) => (
        <rect key={i} x={i * 6} y={28 - (h / max) * 26} width="4" rx="2" height={(h / max) * 26} fill={i >= 9 ? '#3b82f6' : '#dbeafe'} />
      ))}
    </svg>
  );
}

/* ─── Device 3D Icon ─── */
function DeviceIcon({ small }: { small?: boolean }) {
  const s = small ? 'w-[44px] h-[44px]' : 'w-[52px] h-[52px]';
  return (
    <svg viewBox="0 0 100 100" className={`${s} shrink-0`}>
      <rect x="20" y="30" width="55" height="55" rx="3" fill="#e8e8e8" stroke="#c0c0c0" strokeWidth="1"/>
      <path d="M20 30 L38 12 L93 12 L75 30 Z" fill="#f0f0f0" stroke="#c0c0c0" strokeWidth="1"/>
      <path d="M75 30 L93 12 L93 67 L75 85 Z" fill="#d8d8d8" stroke="#c0c0c0" strokeWidth="1"/>
      <text x="32" y="62" fontSize="8" fill="#888" fontFamily="sans-serif">HALOME</text>
      <text x="34" y="72" fontSize="6" fill="#aaa" fontFamily="sans-serif">光宇</text>
      <circle cx="30" cy="42" r="2" fill="#3b82f6" opacity="0.8"/>
    </svg>
  );
}

export default function NodesPage() {
  const [filter, setFilter] = useState<'all' | 'online' | 'offline' | 'maintenance'>('all');
  const [devices, setDevices] = useState<Device[]>(mockDevices);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [balance, setBalance] = useState(1245.60);
  const [gnsBalance] = useState(0);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [showDetail, setShowDetail] = useState(false);
  const [showBalanceDetail, setShowBalanceDetail] = useState(false);
  const [showGns, setShowGns] = useState(false);
  const [showWithdrawRecord, setShowWithdrawRecord] = useState(false);
  const [alipayAccount, setAlipayAccount] = useState('');
  const [realName, setRealName] = useState('');

  const filtered = filter === 'all' ? devices : devices.filter(d => d.status === filter);
  const selectedDevice = selectedDeviceId ? devices.find(d => d.id === selectedDeviceId) : null;
  const totalWithdrawn = mockWithdrawals.filter(w => w.status === 'completed').reduce((s, w) => s + w.amount, 0);
  const totalEarned = mockEarnings.reduce((s, e) => s + e.amount, 0);

  const handleSaveDevice = (id: string, updates: Pick<Device, 'maintainer' | 'maintainerContact' | 'address'>) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  };

  return (
    <div className="h-full flex flex-col bg-white overflow-y-auto no-scrollbar">

      {/* ═══════════ Asset Overview ═══════════ */}
      <div className="px-4 pt-4 mb-3">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-bold text-gray-900">资产概览</h2>
            <p className="text-[10px] text-gray-400 mt-0.5">节点收益与账户资产</p>
          </div>
          <button onClick={() => setShowBalanceDetail(true)} className="text-[11px] text-blue-600 font-medium">查看余额</button>
        </div>
        <div className="rounded-[20px] p-5 text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 60%, #60a5fa 100%)' }}>
          <div className="relative z-10">
            <p className="text-xs text-blue-100 mb-3">累计收益</p>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-[11px] text-blue-200">¥</span>
              <span className="text-3xl font-bold">{totalEarned.toFixed(2)}</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5">
              <span className="text-[10px] text-blue-100">昨日收益</span>
              <span className="text-xs font-semibold">¥12.80</span>
              <span className="text-[10px] text-emerald-100">+3%</span>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════ Balance & GNS Grid ═══════════ */}
      <div className="mx-4 mb-3 grid grid-cols-2 gap-3">
        {/* Balance */}
        <button onClick={() => setShowBalanceDetail(true)} className="text-left rounded-[20px] p-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-100 active:scale-[0.99] transition-all relative">
          <div className="flex items-center gap-1.5 mb-2">
            <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>
            </div>
            <span className="text-[10px] text-gray-500">我的余额</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          <p className="text-[9px] text-emerald-500 mt-0.5">+3% vs. 上周</p>
          <svg className="absolute right-3 top-4" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>

        {/* GNS + Bar Chart */}
        <button onClick={() => setShowGns(true)} className="text-left rounded-[20px] p-4 shadow-sm border border-gray-100 flex flex-col justify-between relative overflow-hidden hover:shadow-md hover:border-blue-100 active:scale-[0.99] transition-all">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-6 h-6 rounded-full bg-amber-50 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            </div>
            <span className="text-[10px] text-gray-500">我的 GNS</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{gnsBalance}</p>
          <div className="absolute right-3 bottom-3"><MiniBarChart /></div>
          <svg className="absolute right-3 top-4" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      {/* ═══════════ Quick Actions ═══════════ */}
      <div className="mx-4 mb-4 flex gap-3">
        <button onClick={() => setShowWithdraw(true)} className="flex-1 h-11 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>
          余额提现
        </button>
        <button onClick={() => setShowDetail(true)} className="h-11 px-5 rounded-full border border-gray-200 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/></svg>
          收益明细
        </button>
      </div>

      {/* ═══════════ Device Section ═══════════ */}
      <div className="px-4 mb-3">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-gray-900">我的设备</h2>
          <div className="flex gap-3">
            {[{ key: 'all' as const, label: '全部' }, { key: 'online' as const, label: '在线' }, { key: 'offline' as const, label: '离线' }].map(t => (
              <button key={t.key} onClick={() => setFilter(t.key)} className={`text-[11px] font-medium transition-all pb-0.5 border-b ${filter === t.key ? 'text-blue-600 border-blue-600' : 'text-gray-400 border-transparent'}`}>{t.label}</button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-8"><p className="text-sm text-gray-400">暂无设备</p></div>
          ) : (
            filtered.map(d => {
              const status = deviceStatusMap[d.status];
              return (
                <button key={d.id} onClick={() => setSelectedDeviceId(d.id)} className="w-full text-left rounded-[20px] p-4 shadow-sm border border-gray-100 flex items-start gap-3 hover:border-blue-100 hover:shadow-md active:scale-[0.99] transition-all">
                  <DeviceIcon small />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-gray-800">{d.serial.slice(-8)}</span>
                      <div className="flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                        <span className={`text-[10px] ${status.text}`}>{status.label}</span>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                      <span className="text-[10px] text-gray-400">总空间 <span className="text-gray-700">{d.totalSpace}</span></span>
                      <span className="text-[10px] text-gray-400">剩余 <span className="text-gray-700">{d.freeSpace}</span></span>
                      <span className="text-[10px] text-gray-400">在线 <span className="text-gray-700">{d.onlineDays}天</span></span>
                      <span className="text-[10px] text-gray-400">维护 <span className="text-gray-700">{d.maintainer || '--'}</span></span>
                    </div>
                    {(!d.maintainer || !d.maintainerContact || !d.address) && (
                      <div className="mt-2 w-fit rounded-full bg-amber-50 px-2 py-1 text-[9px] font-medium text-amber-600">维护信息待补全</div>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Add Device */}
        <button onClick={() => setShowAdd(true)} className="w-full h-12 rounded-[20px] border-2 border-dashed border-gray-200 text-gray-400 text-sm mt-3 hover:border-blue-300 hover:text-blue-500 hover:bg-blue-50/30 transition-all flex items-center justify-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          添加设备
        </button>
      </div>

      {/* ═══════════ Network Overview ═══════════ */}
      <div className="px-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-bold text-gray-900">网络概览</h2>
          <span className="text-[10px] text-gray-400">平台实时数据</span>
        </div>
        <div className="grid grid-cols-4 gap-1 py-3 border-y border-gray-50">
          {[
            { label: '全网节点', value: '249' },
            { label: '存储', value: '2,949TB' },
            { label: '算力', value: '1,494' },
            { label: '文件', value: '2.4万' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <p className="text-base font-bold text-gray-900">{s.value}</p>
              <p className="text-[9px] text-gray-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════ Recent Earnings ═══════════ */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-gray-900">最近收益</h2>
          <button onClick={() => setShowDetail(true)} className="text-[11px] text-blue-600">查看全部</button>
        </div>
        <div className="space-y-2.5">
          {mockEarnings.slice(0, 3).map(e => {
            const t = earnTypeMap[e.type];
            return (
              <div key={e.id} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-[14px] flex items-center justify-center" style={{ backgroundColor: t.bg }}>
                    <span className="text-xs font-bold" style={{ color: t.color }}>¥</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{t.label}收益</p>
                    <p className="text-[10px] text-gray-400">{e.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">+{e.amount.toFixed(2)}</p>
                  <p className={`text-[9px] ${e.status === 'completed' ? 'text-emerald-500' : 'text-orange-500'}`}>{e.status === 'completed' ? '已到账' : '处理中'}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ═══════════ Certifications ═══════════ */}
      <div className="px-4 pb-6">
        <div className="flex items-center justify-center gap-2 py-2">
          <span className="text-[9px] text-gray-400">CQC</span>
          <span className="text-gray-200">|</span>
          <span className="text-[9px] text-gray-400">ISO 27001</span>
          <span className="text-gray-200">|</span>
          <span className="text-[9px] text-gray-400">ISO 27017</span>
        </div>
      </div>

      {/* GNS Detail */}
      {showGns && <GnsDetailPage balance={gnsBalance} onClose={() => setShowGns(false)} />}

      {/* Balance Detail */}
      {showBalanceDetail && (
        <BalanceDetailPage
          balance={balance}
          earnings={mockEarnings}
          withdrawals={mockWithdrawals}
          totalEarned={totalEarned}
          totalWithdrawn={totalWithdrawn}
          onClose={() => setShowBalanceDetail(false)}
          onWithdraw={() => { setShowBalanceDetail(false); setShowWithdraw(true); }}
          onShowWithdrawRecords={() => { setShowBalanceDetail(false); setShowWithdrawRecord(true); }}
        />
      )}

      {/* Device Detail */}
      {selectedDevice && (
        <DeviceDetailPage
          device={selectedDevice}
          onClose={() => setSelectedDeviceId(null)}
          onSave={handleSaveDevice}
        />
      )}

      {/* ═══════════════════════════════════════════
          Modals
          ═══════════════════════════════════════════ */}

      {/* Withdraw Modal */}
      {showWithdraw && (
        <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowWithdraw(false)} />
          <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up">
            <div className="flex justify-center mb-4"><div className="w-10 h-1 bg-gray-300 rounded-full" /></div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">余额提现</h3>
              <button onClick={() => { setShowWithdraw(false); setShowWithdrawRecord(true); }} className="text-xs text-blue-600 flex items-center gap-1 hover:text-blue-700">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/></svg>
                提现记录
              </button>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <p className="text-xs text-gray-400 mb-1">可提现金额</p>
              <p className="text-2xl font-bold text-gray-900">¥ {balance.toFixed(2)}</p>
            </div>
            <div className="mb-4 flex items-center gap-2 px-1">
              <div className="flex items-center gap-1.5 text-sm text-blue-600 font-medium">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                支付宝
              </div>
            </div>
            <div className="mb-3">
              <label className="text-xs text-gray-500 mb-1 block">真实姓名</label>
              <input type="text" value={realName} onChange={e => setRealName(e.target.value)} placeholder="请输入真实姓名" className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
            </div>
            <div className="mb-3">
              <label className="text-xs text-gray-500 mb-1 block">支付宝账号</label>
              <input type="text" value={alipayAccount} onChange={e => setAlipayAccount(e.target.value)} placeholder="手机号或邮箱" className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
            </div>
            <div className="mb-4">
              <label className="text-xs text-gray-500 mb-1 block">提现金额</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">¥</span>
                <input type="number" value={withdrawAmount} onChange={e => setWithdrawAmount(e.target.value)} placeholder="输入提现金额" className="w-full h-12 pl-8 pr-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
              </div>
            </div>
            <button onClick={() => { if (withdrawAmount && realName.trim() && alipayAccount.trim()) { setBalance(p => p - parseFloat(withdrawAmount)); setShowWithdraw(false); setWithdrawAmount(''); setRealName(''); setAlipayAccount(''); } }} disabled={!withdrawAmount || parseFloat(withdrawAmount) > balance || !realName.trim() || !alipayAccount.trim()} className={`w-full h-12 rounded-full text-sm font-medium ${withdrawAmount && parseFloat(withdrawAmount) <= balance && realName.trim() && alipayAccount.trim() ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400'}`}>确认提现</button>
            <button onClick={() => setShowWithdraw(false)} className="w-full h-10 text-sm text-gray-500 mt-1">取消</button>
          </div>
        </div>
      )}

      {/* Withdraw Record Modal */}
      {showWithdrawRecord && (
        <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowWithdrawRecord(false)} />
          <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up max-h-[80%] overflow-y-auto">
            <div className="flex justify-center mb-4"><div className="w-10 h-1 bg-gray-300 rounded-full" /></div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">提现记录</h3>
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
            <div className="space-y-2.5">
              {mockWithdrawals.map(w => { const st = withdrawStatusMap[w.status]; return (
                <div key={w.id} className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-semibold text-gray-800">-¥{w.amount.toFixed(2)}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ color: st.color, backgroundColor: st.bg }}>{st.label}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-gray-400"><span>{w.method}</span><span>{w.date}</span></div>
                </div>
              ); })}
            </div>
            <button onClick={() => setShowWithdrawRecord(false)} className="w-full h-12 rounded-full bg-gray-100 text-gray-600 text-sm font-medium mt-5">关闭</button>
          </div>
        </div>
      )}

      {/* Earnings Detail Modal */}
      {showDetail && (
        <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowDetail(false)} />
          <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up max-h-[80%] overflow-y-auto">
            <div className="flex justify-center mb-4"><div className="w-10 h-1 bg-gray-300 rounded-full" /></div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">收益明细</h3>
            <div className="space-y-3">
              {mockEarnings.map(e => { const t = earnTypeMap[e.type]; return (
                <div key={e.id} className="flex items-center justify-between py-2 border-b border-gray-50">
                  <div><p className="text-sm text-gray-800">{t.label}</p><p className="text-[10px] text-gray-400">{e.date}</p></div>
                  <span className="text-sm font-semibold text-blue-600">+{e.amount.toFixed(2)}</span>
                </div>
              ); })}
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-sm text-gray-500">合计</span>
              <span className="text-lg font-bold text-gray-900">¥{totalEarned.toFixed(2)}</span>
            </div>
            <button onClick={() => setShowDetail(false)} className="w-full h-12 rounded-full bg-gray-100 text-gray-600 text-sm font-medium mt-4">关闭</button>
          </div>
        </div>
      )}

      {/* Scan QR Code Modal */}
      {showAdd && (
        <div className="absolute inset-0 z-[100] flex flex-col fade-in">
          <div className="absolute inset-0 bg-black" />
          <div className="relative z-10 flex items-center justify-between px-4 pt-3 pb-2">
            <button onClick={() => setShowAdd(false)} className="w-9 h-9 flex items-center justify-center rounded-full bg-white/20 backdrop-blur">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <span className="text-sm font-medium text-white">扫一扫添加设备</span>
            <div className="w-9" />
          </div>
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
            <div className="relative w-[260px] h-[260px]">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-[3px] border-l-[3px] border-blue-500 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-[3px] border-r-[3px] border-blue-500 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-[3px] border-l-[3px] border-blue-500 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-[3px] border-r-[3px] border-blue-500 rounded-br-lg" />
              <div className="absolute top-0 left-2 right-2 h-[2px] bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)]" style={{ animation: 'scanLine 2s linear infinite' }} />
              <div className="absolute inset-0 flex items-center justify-center"><p className="text-xs text-white/60">将设备二维码放入框内</p></div>
            </div>
            <p className="text-sm text-white/80 mt-6">对准设备上的二维码</p>
            <p className="text-xs text-white/50 mt-1">自动识别并添加设备</p>
          </div>
          <div className="relative z-10 pb-8 pt-4 flex items-center justify-center gap-8">
            <button className="flex flex-col items-center gap-1.5">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
              </div>
              <span className="text-[11px] text-white/70">相册</span>
            </button>
            <button className="flex flex-col items-center gap-1.5">
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-lg">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                </div>
              </div>
              <span className="text-[11px] text-white/70">拍照</span>
            </button>
            <button onClick={() => setShowAdd(false)} className="flex flex-col items-center gap-1.5">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </div>
              <span className="text-[11px] text-white/70">取消</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
