import { mockUserAgreement } from '../../data/mockData';

export default function UserAgreementPage({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-[100] bg-white flex flex-col slide-in-left">
      <div className="shrink-0 flex items-center gap-3 px-4 py-3 border-b border-gray-100">
        <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h1 className="text-base font-semibold text-gray-900">{mockUserAgreement.title}</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-5">
        <p className="text-xs text-gray-400 mb-4 text-center">最后更新：{mockUserAgreement.lastUpdated}</p>
        <div className="space-y-5">
          {mockUserAgreement.sections.map(s => (
            <div key={s.id}>
              <h3 className="text-sm font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>
        <div className="text-center py-6">
          <p className="text-[10px] text-gray-300">{mockUserAgreement.companyName} 版权所有</p>
        </div>
      </div>
    </div>
  );
}
