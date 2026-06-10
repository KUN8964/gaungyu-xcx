import { useState } from 'react';

export default function HelpCenterPage({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const faqs = [
    { q: '如何添加新设备？', a: '进入"网络"页面，点击"添加设备"按钮，使用手机扫描设备上的二维码即可完成绑定。确保设备已通电并处于待绑定状态。' },
    { q: '收益什么时候到账？', a: '每日收益会在次日00:00结算并自动到账。您可以在"网络"页面的"最近收益"中查看明细，也可以通过"收益明细"查看完整记录。' },
    { q: '如何提现到支付宝？', a: '进入"网络"页面，在"我的钱包"区域点击"余额提现"，填写您的真实姓名和支付宝账号（手机号或邮箱），输入提现金额后提交即可。' },
    { q: '积分有什么用？', a: '积分可用于兑换AI服务套餐、参与抽奖活动、兑换实物礼品等。积分可通过每日签到、完成任务、邀请好友等方式获得。' },
    { q: '如何创建定时任务？', a: '进入"工作台"页面，切换到"定时任务"tab，点击右下角"+"按钮，按步骤填写任务信息、设置执行频率、挂载技能后即可创建。' },
    { q: '设备离线怎么办？', a: '请检查设备电源是否正常连接、网络是否通畅。如设备长时间离线，建议重启设备。如仍无法恢复，请联系客服协助排查。' },
    { q: '如何修改个人信息？', a: '进入"我的"页面，点击头像区域的用户名即可修改昵称。修改手机号请在菜单中选择"修改手机号"按流程操作。' },
    { q: '账户注销后数据会怎样？', a: '账户注销后，您的所有个人数据将在30天内被彻底删除，包括对话记录、任务配置、设备绑定关系等。注销前请确保已提现全部余额。' },
  ];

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
          {faqs.map(f => {
            const isOpen = expanded === f.q;
            return (
              <div key={f.q} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <button onClick={() => setExpanded(isOpen ? null : f.q)} className="w-full flex items-center justify-between px-4 py-3.5 text-left">
                  <span className="text-sm text-gray-800 pr-2">{f.q}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
                </button>
                {isOpen && (
                  <div className="px-4 pb-3.5 border-t border-gray-50 pt-2">
                    <p className="text-xs text-gray-600 leading-relaxed">{f.a}</p>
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
