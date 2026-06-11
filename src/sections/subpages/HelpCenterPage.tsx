import { useState } from 'react';
import { mockHelpFaqs } from '../../data/mockData';

export default function HelpCenterPage({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="absolute inset-0 z-[100] bg-white flex flex-col slide-in-left">
      <div className="shrink-0 flex items-center gap-3 px-4 py-3 border-b border-gray-100">
        <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h1 className="text-base font-semibold text-gray-900">帮助中心</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4">
        {/* Search hint */}
        <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5 mb-4">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <span className="text-xs text-gray-400">搜索常见问题</span>
        </div>

        {/* FAQ List */}
        <div className="space-y-2">
          {mockHelpFaqs.map(f => {
            const isOpen = expanded === f.id;
            return (
              <div key={f.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <button onClick={() => setExpanded(isOpen ? null : f.id)} className="w-full flex items-center justify-between px-4 py-3.5 text-left">
                  <span className="text-sm text-gray-800 pr-2">{f.question}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
                </button>
                {isOpen && (
                  <div className="px-4 pb-3.5 border-t border-gray-50 pt-2">
                    <p className="text-xs text-gray-600 leading-relaxed">{f.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom help */}
        <div className="mt-5 text-center">
          <p className="text-xs text-gray-400 mb-2">没找到答案？</p>
          <button className="px-5 py-2 bg-blue-600 text-white text-xs font-medium rounded-full">联系在线客服</button>
        </div>
      </div>
    </div>
  );
}
