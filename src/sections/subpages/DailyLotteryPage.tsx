import { useState } from 'react';

const lotteryRecords = [
  { id: '1', date: '今日 09:12', prize: '+18 积分', source: '每日抽奖' },
  { id: '2', date: '昨日 21:30', prize: '+8 积分', source: '每日抽奖' },
  { id: '3', date: '6/4 08:45', prize: '+28 积分', source: '连续参与奖励' },
];

export default function DailyLotteryPage({ onClose }: { onClose: () => void }) {
  const [drawn, setDrawn] = useState(false);
  const [prize, setPrize] = useState({ label: '18 积分', value: 18 });

  const handleDraw = () => {
    const nextPrize = { label: '18 积分', value: 18 };
    setPrize(nextPrize);
    setDrawn(true);
  };

  return (
    <div className="phone-fixed-page fixed left-1/2 top-1/2 z-[999] h-[100dvh] w-full max-w-[430px] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-gray-50 fade-in md:h-[850px] md:rounded-[40px]">
      <div className="h-full w-full bg-gray-50 flex flex-col shadow-2xl">
        <div className="gy-status h-11 flex items-center justify-between px-6 select-none z-50 shrink-0">
          <span className="text-sm font-semibold text-gray-900">21:07</span>
          <div className="flex items-center gap-1.5">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M1 8.5C1 8.5 2.5 10 4.5 10C6.5 10 8 8.5 8 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M8 8.5C8 8.5 9.5 10 11.5 10C13.5 10 15 8.5 15 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.42"/><path d="M4 5.5C4 5.5 5.5 7 7.5 7C9.5 7 11 5.5 11 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="7.5" cy="3" r="1" fill="currentColor"/></svg>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M2 4C2 4 3.5 5.5 5.5 5.5C7.5 5.5 9 4 9 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M9 4C9 4 10.5 5.5 12.5 5.5C14.5 5.5 16 4 16 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.42"/><path d="M5.5 1.5C5.5 1.5 7 3 8.5 3C10 3 11.5 1.5 11.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="8.5" r="1" fill="currentColor"/></svg>
            <div className="w-6 h-3 border border-current rounded-sm relative"><div className="absolute inset-0.5 bg-current rounded-sm w-4" /></div>
          </div>
        </div>
        <div className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white">
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h1 className="text-base font-semibold text-gray-900">每日积分抽奖</h1>
          <div className="w-9" />
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4">
          <div className="bg-white rounded-[22px] p-4 shadow-sm border border-gray-100 mb-3 lottery-draw-card">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-sm font-bold text-gray-900">抽奖结果</h2>
                <p className="text-[10px] text-gray-400 mt-0.5">每天 1 次，次日 00:00 刷新</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12v10H4V12"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 1 1 2.1-3.85C10.5 4.5 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 1 0-2.1-3.85C13.5 4.5 12 7 12 7z"/></svg>
              </div>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] text-orange-500 bg-orange-50 px-2 py-1 rounded-full">{drawn ? '今日已参与' : '剩余 1 次'}</span>
              <span className="text-[10px] text-gray-400">最高可得 128 积分</span>
            </div>

            {drawn ? (
              <div className="rounded-2xl bg-orange-50 p-4 text-center mb-4">
                <p className="text-xs text-orange-500 mb-1">恭喜获得</p>
                <p className="text-3xl font-bold text-gray-900">+{prize.value} 积分</p>
              </div>
            ) : (
              <div className="rounded-2xl bg-gray-50 p-4 text-center mb-4">
                <p className="text-xs text-gray-500">点击下方按钮参与今日抽奖</p>
              </div>
            )}

            <button
              onClick={handleDraw}
              disabled={drawn}
              className={`w-full h-12 rounded-full text-sm font-medium transition-colors ${drawn ? 'bg-gray-200 text-gray-400' : 'bg-orange-500 text-white hover:bg-orange-600'}`}
            >
              {drawn ? '明日再来' : '立即抽奖'}
            </button>
          </div>

          <div className="bg-white rounded-[22px] shadow-sm border border-gray-100 overflow-hidden mb-3">
            <div className="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
              <h2 className="text-sm font-bold text-gray-900">中奖记录</h2>
              <span className="text-[10px] text-gray-400">{lotteryRecords.length} 条</span>
            </div>
            {lotteryRecords.map((record, index) => (
              <div key={record.id} className={`px-4 py-3 flex items-center justify-between ${index < lotteryRecords.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div>
                  <p className="text-sm font-medium text-gray-800">{record.source}</p>
                  <p className="text-[10px] text-gray-400">{record.date}</p>
                </div>
                <span className="text-sm font-bold text-orange-500">{record.prize}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[22px] p-4 shadow-sm border border-gray-100">
            <h2 className="text-sm font-bold text-gray-900 mb-3">活动规则</h2>
            <div className="space-y-2">
              {['每位用户每天可参与 1 次积分抽奖', '中奖积分自动进入积分账户', '连续参与可提高高额积分中奖概率'].map((rule, index) => (
                <div key={rule} className="flex items-start gap-2">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-orange-50 text-orange-500 text-[10px] font-bold flex items-center justify-center shrink-0">{index + 1}</span>
                  <p className="text-xs text-gray-500 leading-5">{rule}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
