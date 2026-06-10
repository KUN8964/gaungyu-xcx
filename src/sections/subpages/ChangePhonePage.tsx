import { useState } from 'react';

export default function ChangePhonePage({ currentPhone, onClose }: { currentPhone: string; onClose: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [verifyCode, setVerifyCode] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newCode, setNewCode] = useState('');
  const [countdown, setCountdown] = useState(0);

  const startCountdown = () => {
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { clearInterval(timer); return 0; }
        return c - 1;
      });
    }, 1000);
  };

  return (
    <div className="absolute inset-0 z-[100] bg-white flex flex-col slide-in-left">
      {/* Header */}
      <div className="shrink-0 flex items-center gap-3 px-4 py-3 border-b border-gray-100">
        <button onClick={step > 1 ? () => setStep(s => (s - 1) as 1 | 2 | 3) : onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h1 className="text-base font-semibold text-gray-900">修改手机号</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-5">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {[{n:1,l:'验证身份'},{n:2,l:'新手机号'},{n:3,l:'完成'}].map((s, i) => (
            <div key={s.n} className="flex items-center gap-2 flex-1">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= s.n ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>{s.n}</div>
              <span className={`text-[11px] ${step >= s.n ? 'text-blue-600 font-medium' : 'text-gray-400'}`}>{s.l}</span>
              {i < 2 && <div className="flex-1 h-0.5 bg-gray-100 rounded-full mx-1"><div className={`h-full bg-blue-600 rounded-full transition-all ${step > s.n ? 'w-full' : 'w-0'}`} /></div>}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <p className="text-sm text-gray-500 mb-1">当前手机号</p>
              <p className="text-2xl font-bold text-gray-900">{currentPhone}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-800 mb-1.5 block">验证码</label>
              <div className="flex gap-3">
                <input type="text" value={verifyCode} onChange={e => setVerifyCode(e.target.value)} placeholder="请输入验证码" maxLength={6} className="flex-1 h-12 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
                <button onClick={startCountdown} disabled={countdown > 0} className={`h-12 px-4 rounded-xl text-sm font-medium shrink-0 ${countdown > 0 ? 'bg-gray-100 text-gray-400' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                  {countdown > 0 ? `${countdown}s` : '获取验证码'}
                </button>
              </div>
            </div>
            <button onClick={() => { if (verifyCode.length >= 4) setStep(2); }} disabled={verifyCode.length < 4} className={`w-full h-12 rounded-full text-sm font-medium mt-4 ${verifyCode.length >= 4 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400'}`}>
              下一步
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-800 mb-1.5 block">新手机号</label>
              <input type="tel" value={newPhone} onChange={e => setNewPhone(e.target.value)} placeholder="请输入新手机号" maxLength={11} className="w-full h-12 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-800 mb-1.5 block">验证码</label>
              <div className="flex gap-3">
                <input type="text" value={newCode} onChange={e => setNewCode(e.target.value)} placeholder="请输入验证码" maxLength={6} className="flex-1 h-12 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
                <button onClick={startCountdown} disabled={countdown > 0 || !newPhone} className={`h-12 px-4 rounded-xl text-sm font-medium shrink-0 ${countdown > 0 || !newPhone ? 'bg-gray-100 text-gray-400' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                  {countdown > 0 ? `${countdown}s` : '获取验证码'}
                </button>
              </div>
            </div>
            <button onClick={() => { if (newPhone.length >= 11 && newCode.length >= 4) setStep(3); }} disabled={newPhone.length < 11 || newCode.length < 4} className={`w-full h-12 rounded-full text-sm font-medium mt-4 ${newPhone.length >= 11 && newCode.length >= 4 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400'}`}>
              确认修改
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">修改成功</h3>
            <p className="text-sm text-gray-500 mb-6">手机号已更新为 {newPhone}</p>
            <button onClick={onClose} className="w-full h-12 rounded-full bg-blue-600 text-white text-sm font-medium">完成</button>
          </div>
        )}
      </div>
    </div>
  );
}
