export default function UserAgreementPage({ onClose }: { onClose: () => void }) {
  const sections = [
    { title: '一、服务条款', content: '欢迎使用光宇云享（以下简称"本服务"）。本服务由光宇科技有限公司（以下简称"我们"）提供。请您仔细阅读本协议，一旦您使用本服务，即表示您已同意本协议的所有条款。如果您不同意本协议的任何内容，请勿使用本服务。' },
    { title: '二、账号注册', content: '您需要注册一个账号才能使用本服务的全部功能。注册时，您应当提供真实、准确、完整的个人信息，并及时更新以保持信息的准确性。您不得借用、盗用他人账号，也不得将您的账号转让给他人使用。' },
    { title: '三、服务内容', content: '本服务提供AI助手对话、定时任务管理、技能库管理、节点管理、积分体系等功能。我们保留随时修改、中断或终止部分或全部服务的权利，且无需提前通知。' },
    { title: '四、用户行为规范', content: '您在使用本服务时，应当遵守法律法规，不得利用本服务从事违法活动，不得上传、发布或传播任何违法、侵权、虚假、骚扰、诽谤、淫秽等内容。' },
    { title: '五、积分与收益', content: '积分是本服务的虚拟货币，可用于兑换各类服务。积分的获取、使用和有效期等规则以平台公告为准。节点收益根据实际贡献计算，具体规则见平台说明。' },
    { title: '六、隐私保护', content: '我们重视您的隐私保护，将按照《隐私政策》收集、使用和保护您的个人信息。未经您的同意，我们不会向第三方披露您的个人信息，但法律法规另有规定的除外。' },
    { title: '七、免责声明', content: '本服务按"现状"提供，我们不对服务的适用性、可靠性、准确性作出任何明示或暗示的保证。因不可抗力、系统维护、网络故障等原因导致的服务中断，我们不承担责任。' },
    { title: '八、协议修改', content: '我们有权根据业务发展和法律法规变化，不时修改本协议。修改后的协议将在平台公示，您继续使用本服务视为接受修改后的协议。' },
    { title: '九、争议解决', content: '本协议的订立、执行和解释及争议的解决均适用中华人民共和国法律。因本协议产生的任何争议，双方应友好协商解决；协商不成的，任何一方均可向被告所在地有管辖权的人民法院提起诉讼。' },
    { title: '十、其他', content: '本协议构成双方就本服务达成的完整协议，取代之前的所有口头或书面协议。如本协议任何条款被认定为无效，不影响其他条款的效力。' },
  ];

  return (
    <div className="absolute inset-0 z-[100] bg-white flex flex-col slide-in-left">
      <div className="shrink-0 flex items-center gap-3 px-4 py-3 border-b border-gray-100">
        <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h1 className="text-base font-semibold text-gray-900">用户协议</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-5">
        <p className="text-xs text-gray-400 mb-4 text-center">最后更新：2026年1月1日</p>
        <div className="space-y-5">
          {sections.map(s => (
            <div key={s.title}>
              <h3 className="text-sm font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>
        <div className="text-center py-6">
          <p className="text-[10px] text-gray-300">光宇科技有限公司 版权所有</p>
        </div>
      </div>
    </div>
  );
}
