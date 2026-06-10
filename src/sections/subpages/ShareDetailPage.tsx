import { useState } from 'react';

interface InviteRecord {
  id: string;
  name: string;
  phone: string;
  date: string;
  status: 'activated' | 'pending';
  reward: number;
}

type ShareChannelKey = 'wechat' | 'moments' | 'poster' | 'copy';

const inviteRecords: InviteRecord[] = [
  { id: '1', name: '王先生', phone: '138****7621', date: '6/5 10:24', status: 'activated', reward: 200 },
  { id: '2', name: '陈女士', phone: '159****0834', date: '6/3 16:08', status: 'activated', reward: 200 },
  { id: '3', name: '刘先生', phone: '186****4519', date: '6/1 09:35', status: 'pending', reward: 0 },
];

const shareChannels = [
  { key: 'wechat' as const, label: '微信好友', color: '#10b981', bg: '#ecfdf5' },
  { key: 'moments' as const, label: '朋友圈', color: '#3b82f6', bg: '#eff6ff' },
  { key: 'poster' as const, label: '生成海报', color: '#f59e0b', bg: '#fffbeb' },
  { key: 'copy' as const, label: '复制链接', color: '#8b5cf6', bg: '#f5f3ff' },
];

const statusMap: Record<InviteRecord['status'], { label: string; color: string; bg: string }> = {
  activated: { label: '已激活', color: '#10b981', bg: '#ecfdf5' },
  pending: { label: '待激活', color: '#f59e0b', bg: '#fffbeb' },
};

function ShareIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>
    </svg>
  );
}

function ShareChannelPage({
  channel,
  inviteCode,
  onBack,
  onCopy,
}: {
  channel: typeof shareChannels[number];
  inviteCode: string;
  onBack: () => void;
  onCopy: () => void;
}) {
  const shareLink = `https://gyyx.app/invite/${inviteCode}`;
  const isPoster = channel.key === 'poster';
  const isCopy = channel.key === 'copy';
  const introMap: Record<ShareChannelKey, string> = {
    wechat: '发送给微信好友，好友通过邀请链接注册并激活后获得奖励。',
    moments: '发布到朋友圈，让更多好友看到你的专属邀请入口。',
    poster: '保存带邀请码的分享海报，可转发到微信、朋友圈或线下展示。',
    copy: '复制专属邀请链接，粘贴到任意聊天工具或社群中。',
  };
  const actionMap: Record<ShareChannelKey, string> = {
    wechat: '发送给好友',
    moments: '发布朋友圈',
    poster: '保存海报',
    copy: '复制邀请链接',
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-gray-50 slide-in-left">
      <div className="mx-auto h-[100dvh] w-full max-w-[430px] bg-gray-50 flex flex-col shadow-2xl">
        <div className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white">
          <button onClick={onBack} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h1 className="text-base font-semibold text-gray-900">{channel.label}</h1>
          <div className="w-9" />
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4">
          <div className="bg-white rounded-[22px] p-5 shadow-sm border border-gray-100 mb-3">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: channel.bg }}>
                <ShareIcon color={channel.color} />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-bold text-gray-900">{channel.label}</h2>
                <p className="text-xs text-gray-400 mt-0.5">{introMap[channel.key]}</p>
              </div>
            </div>

            {isPoster ? (
              <div className="rounded-[24px] overflow-hidden border border-orange-100 bg-orange-50">
                <div className="p-5 text-white" style={{ background: 'linear-gradient(135deg, #f97316 0%, #f59e0b 100%)' }}>
                  <p className="text-xs text-orange-100 mb-12">光宇云享</p>
                  <h3 className="text-2xl font-bold leading-tight mb-3">邀请好友一起开启云享节点</h3>
                  <p className="text-xs text-orange-100">注册激活后双方均可获得积分奖励</p>
                </div>
                <div className="bg-white p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-gray-400 mb-1">邀请码</p>
                    <p className="text-xl font-bold tracking-[0.18em] text-gray-900">{inviteCode}</p>
                  </div>
                  <div className="w-16 h-16 rounded-xl bg-gray-900 grid grid-cols-3 gap-1 p-2">
                    {Array.from({ length: 9 }).map((_, index) => (
                      <span key={index} className={`rounded-sm ${index % 2 === 0 ? 'bg-white' : 'bg-gray-500'}`} />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4">
                <p className="text-[10px] text-gray-400 mb-2">{isCopy ? '邀请链接' : '分享文案'}</p>
                <p className="text-sm text-gray-800 leading-6">
                  {isCopy ? shareLink : `我正在使用光宇云享管理云节点，输入邀请码 ${inviteCode} 注册激活即可领取积分奖励：${shareLink}`}
                </p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-[20px] p-4 shadow-sm border border-gray-100 mb-3">
            <h2 className="text-sm font-bold text-gray-900 mb-3">操作确认</h2>
            <div className="space-y-2">
              {[
                '系统会自动带上你的专属邀请码',
                '好友完成注册并激活后计入邀请记录',
                '奖励积分会进入积分明细'
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0" style={{ color: channel.color, backgroundColor: channel.bg }}>{index + 1}</span>
                  <span className="text-xs text-gray-500">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <button onClick={onCopy} className="w-full h-12 rounded-full text-white text-sm font-medium shadow-sm" style={{ backgroundColor: channel.color }}>
            {actionMap[channel.key]}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ShareDetailPage({ onClose }: { onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const [activeChannel, setActiveChannel] = useState<typeof shareChannels[number] | null>(null);
  const inviteCode = 'GY2026';
  const inviteCount = inviteRecords.length;
  const activatedCount = inviteRecords.filter(r => r.status === 'activated').length;
  const rewardTotal = inviteRecords.reduce((sum, record) => sum + record.reward, 0);

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="fixed inset-0 z-[999] bg-gray-50 slide-in-left">
      <div className="mx-auto h-[100dvh] w-full max-w-[430px] bg-gray-50 flex flex-col shadow-2xl">
        <div className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white">
        <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h1 className="text-base font-semibold text-gray-900">我的分享</h1>
        <div className="w-9" />
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4">
        <div className="rounded-[22px] p-5 text-white relative overflow-hidden mb-3" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #f97316 58%, #fb923c 100%)' }}>
          <div className="relative z-10">
            <p className="text-xs text-orange-100 mb-3">分享奖励</p>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-[11px] text-orange-100">积分</span>
              <span className="text-3xl font-bold tracking-tight">{rewardTotal.toLocaleString()}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-white/14 px-3 py-2">
                <p className="text-[10px] text-orange-100 mb-0.5">累计邀请</p>
                <p className="text-sm font-semibold">{inviteCount} 人</p>
              </div>
              <div className="rounded-2xl bg-white/14 px-3 py-2">
                <p className="text-[10px] text-orange-100 mb-0.5">已激活</p>
                <p className="text-sm font-semibold">{activatedCount} 人</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[20px] p-4 shadow-sm border border-gray-100 mb-3">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-bold text-gray-900">专属邀请码</h2>
              <p className="text-[10px] text-gray-400 mt-0.5">好友注册并完成激活后发放奖励</p>
            </div>
            {copied && <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">已复制</span>}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-12 rounded-2xl bg-gray-50 border border-dashed border-orange-200 flex items-center justify-center text-xl font-bold tracking-[0.18em] text-gray-900">
              {inviteCode}
            </div>
            <button onClick={handleCopy} className="w-20 h-12 rounded-2xl bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-colors">
              复制
            </button>
          </div>
        </div>

        <div className="bg-white rounded-[20px] p-4 shadow-sm border border-gray-100 mb-3">
          <h2 className="text-sm font-bold text-gray-900 mb-3">分享方式</h2>
          <div className="grid grid-cols-4 gap-2">
            {shareChannels.map(channel => (
              <button key={channel.key} onClick={() => setActiveChannel(channel)} className="flex flex-col items-center gap-2 rounded-2xl py-3 hover:bg-gray-50 transition-colors">
                <span className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: channel.bg, color: channel.color }}>
                  <ShareIcon color={channel.color} />
                </span>
                <span className="text-[10px] text-gray-600">{channel.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 mb-3 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
            <h2 className="text-sm font-bold text-gray-900">邀请记录</h2>
            <span className="text-[10px] text-gray-400">{inviteRecords.length} 条</span>
          </div>
          {inviteRecords.map((record, index) => {
            const status = statusMap[record.status];
            return (
              <div key={record.id} className={`px-4 py-3 flex items-center justify-between gap-3 ${index < inviteRecords.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium text-gray-800">{record.name}</p>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ color: status.color, backgroundColor: status.bg }}>{status.label}</span>
                  </div>
                  <p className="text-[10px] text-gray-400">{record.phone} · {record.date}</p>
                </div>
                <span className={`text-sm font-bold ${record.reward > 0 ? 'text-orange-500' : 'text-gray-400'}`}>
                  {record.reward > 0 ? `+${record.reward}` : '--'}
                </span>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-[20px] p-4 shadow-sm border border-gray-100">
          <h2 className="text-sm font-bold text-gray-900 mb-3">奖励规则</h2>
          <div className="space-y-2">
            {['好友通过邀请码完成注册', '好友绑定设备或完成首次任务后视为激活', '每位有效好友奖励 200 积分'].map((rule, index) => (
              <div key={rule} className="flex items-start gap-2">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-orange-50 text-orange-500 text-[10px] font-bold flex items-center justify-center shrink-0">{index + 1}</span>
                <p className="text-xs text-gray-500 leading-5">{rule}</p>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
      {activeChannel && (
        <ShareChannelPage
          channel={activeChannel}
          inviteCode={inviteCode}
          onBack={() => setActiveChannel(null)}
          onCopy={handleCopy}
        />
      )}
    </div>
  );
}
