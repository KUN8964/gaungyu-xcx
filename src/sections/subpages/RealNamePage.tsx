import { useState } from 'react';

export default function RealNamePage({ onClose }: { onClose: () => void }) {
  const [realName, setRealName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [frontUploaded, setFrontUploaded] = useState(false);
  const [backUploaded, setBackUploaded] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="absolute inset-0 z-[100] bg-white flex flex-col slide-in-left">
      {/* Header */}
      <div className="shrink-0 flex items-center gap-3 px-4 py-3 border-b border-gray-100">
        <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h1 className="text-base font-semibold text-gray-900">实名认证</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {submitted ? (
          /* Submitted State */
          <div className="flex flex-col items-center justify-center py-20 px-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">提交成功</h3>
            <p className="text-sm text-gray-500 text-center mb-6">我们会在1-3个工作日内完成审核，请耐心等待</p>
            <button onClick={onClose} className="w-full h-12 rounded-full bg-blue-600 text-white text-sm font-medium">知道了</button>
          </div>
        ) : (
          <div className="px-4 py-5 space-y-5">
            {/* Info */}
            <div className="flex items-start gap-3 bg-blue-50 rounded-xl p-3.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
              <p className="text-xs text-blue-700 leading-relaxed">实名认证信息仅用于身份核实，平台将严格保护您的个人信息安全。</p>
            </div>

            {/* Real Name */}
            <div>
              <label className="text-sm font-medium text-gray-800 mb-1.5 block">真实姓名</label>
              <input type="text" value={realName} onChange={e => setRealName(e.target.value)} placeholder="请输入真实姓名" className="w-full h-12 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
            </div>

            {/* ID Number */}
            <div>
              <label className="text-sm font-medium text-gray-800 mb-1.5 block">身份证号码</label>
              <input type="text" value={idNumber} onChange={e => setIdNumber(e.target.value)} placeholder="请输入18位身份证号码" maxLength={18} className="w-full h-12 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus" />
            </div>

            {/* ID Card Upload */}
            <div>
              <label className="text-sm font-medium text-gray-800 mb-2 block">身份证照片</label>
              <div className="grid grid-cols-2 gap-3">
                {/* Front */}
                <button onClick={() => setFrontUploaded(!frontUploaded)} className={`relative rounded-xl border-2 border-dashed overflow-hidden transition-all aspect-[3/2] flex flex-col items-center justify-center gap-2 ${frontUploaded ? 'border-blue-400 bg-blue-50' : 'border-gray-200 bg-gray-50'}`}>
                  {frontUploaded ? (
                    <>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 3v18"/></svg>
                      <span className="text-xs text-blue-600 font-medium">人像面已上传</span>
                    </>
                  ) : (
                    <>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 3v18"/></svg>
                      <span className="text-xs text-gray-400">点击上传人像面</span>
                    </>
                  )}
                </button>
                {/* Back */}
                <button onClick={() => setBackUploaded(!backUploaded)} className={`relative rounded-xl border-2 border-dashed overflow-hidden transition-all aspect-[3/2] flex flex-col items-center justify-center gap-2 ${backUploaded ? 'border-blue-400 bg-blue-50' : 'border-gray-200 bg-gray-50'}`}>
                  {backUploaded ? (
                    <>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/></svg>
                      <span className="text-xs text-blue-600 font-medium">国徽面已上传</span>
                    </>
                  ) : (
                    <>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/></svg>
                      <span className="text-xs text-gray-400">点击上传国徽面</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Submit */}
      {!submitted && (
        <div className="shrink-0 px-4 py-3 border-t border-gray-100">
          <button onClick={() => { if (realName.trim() && idNumber.trim()) setSubmitted(true); }} disabled={!realName.trim() || !idNumber.trim()} className={`w-full h-12 rounded-full text-sm font-medium ${realName.trim() && idNumber.trim() ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400'}`}>
            提交认证
          </button>
        </div>
      )}
    </div>
  );
}
