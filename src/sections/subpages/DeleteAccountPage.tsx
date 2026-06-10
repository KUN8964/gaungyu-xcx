import { useState } from 'react';

export default function DeleteAccountPage({ onClose }: { onClose: () => void }) {
  const [checked, setChecked] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);

  if (step === 2) {
    return (
      <div className="absolute inset-0 z-[100] bg-white flex flex-col slide-in-left">
        <div className="shrink-0 flex items-center gap-3 px-4 py-3 border-b border-gray-100">
          <button onClick={() => setStep(1)} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h1 className="text-base font-semibold text-gray-900">账户已注销</h1>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-1">注销申请已提交</h3>
          <p className="text-sm text-gray-500 text-center leading-relaxed mb-6">您的账户将在30天后被彻底删除。在此期间您可以随时登录取消注销。</p>
          <button onClick={onClose} className="w-full h-12 rounded-full bg-blue-600 text-white text-sm font-medium">知道了</button>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-[100] bg-white flex flex-col slide-in-left">
      <div className="shrink-0 flex items-center gap-3 px-4 py-3 border-b border-gray-100">
        <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h1 className="text-base font-semibold text-gray-900">注销账户</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-5">
        {/* Warning */}
        <div className="flex items-start gap-3 bg-red-50 rounded-xl p-3.5 mb-5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
          <p className="text-xs text-red-700 leading-relaxed">注销后您的账户将无法恢复，所有数据将被永久删除，请谨慎操作。</p>
        </div>

        {/* Risk items */}
        <h3 className="text-sm font-bold text-gray-900 mb-3">注销后以下数据将被删除：</h3>
        <div className="space-y-2.5 mb-6">
          {[
            { icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', label: '记忆库数据', desc: 'AI学习的所有偏好、知识和历史记录' },
            { icon: 'M5 12h14', label: '定时任务', desc: '所有已创建的任务配置和执行记录' },
            { icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', label: '对话记录', desc: '所有历史对话消息' },
            { icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z', label: '积分和余额', desc: '未使用的积分和钱包余额（请先提现）' },
            { icon: 'M20 7h-9', label: '设备绑定', desc: '所有绑定的节点设备关系' },
          ].map(item => (
            <div key={item.label} className="flex items-start gap-3 bg-gray-50 rounded-xl p-3">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={item.icon} /></svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-800">{item.label}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Confirm checklist */}
        <div className="bg-gray-50 rounded-xl p-3.5 mb-4 space-y-2">
          {['余额已全部提现', '重要数据已备份', '了解注销后不可恢复'].map(text => (
            <div key={text} className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              <span className="text-xs text-gray-600">{text}</span>
            </div>
          ))}
        </div>

        {/* Checkbox */}
        <button onClick={() => setChecked(!checked)} className="w-full flex items-start gap-2.5 text-left mb-4">
          <div className={`w-5 h-5 rounded border-2 shrink-0 mt-0.5 flex items-center justify-center transition-all ${checked ? 'bg-red-500 border-red-500' : 'border-gray-300'}`}>
            {checked && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>}
          </div>
          <span className="text-xs text-gray-600 leading-relaxed">我已阅读并理解注销账户的风险，确认自愿注销该账户，放弃账户内所有数据和权益。</span>
        </button>
      </div>

      {/* Bottom Action */}
      <div className="shrink-0 px-4 py-3 border-t border-gray-100">
        <button onClick={() => { if (checked) setStep(2); }} disabled={!checked} className={`w-full h-12 rounded-full text-sm font-medium ${checked ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-gray-200 text-gray-400'}`}>
          确认注销
        </button>
      </div>
    </div>
  );
}
