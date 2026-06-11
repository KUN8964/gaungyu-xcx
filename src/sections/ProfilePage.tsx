import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Icons } from '../components/Icons';
import type { AppConfig, CurrentUser, InviteConfig } from '../types';
import SystemNotifications from './SystemNotifications';
import MemoryBankPage from './MemoryBankPage';
import RealNamePage from './subpages/RealNamePage';
import ChangePhonePage from './subpages/ChangePhonePage';
import ContactServicePage from './subpages/ContactServicePage';
import UserAgreementPage from './subpages/UserAgreementPage';
import HelpCenterPage from './subpages/HelpCenterPage';
import DeleteAccountPage from './subpages/DeleteAccountPage';

interface Props {
  user: CurrentUser;
  appConfig: AppConfig;
  inviteConfig: InviteConfig;
  activeTaskCount: number;
  skillCount: number;
  onOpenSkillLibrary: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const realNameStatusMap: Record<CurrentUser['realNameStatus'], string> = {
  unverified: '未认证',
  pending: '审核中',
  verified: '已认证',
  failed: '认证失败',
};

export default function ProfilePage({ user, appConfig, inviteConfig, activeTaskCount, skillCount, onOpenSkillLibrary, theme, onToggleTheme }: Props) {
  const [showInvite, setShowInvite] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [name, setName] = useState(user.nickname);
  const [editingName, setEditingName] = useState(false);
  const [notifSettings, setNotifSettings] = useState({ push: true, email: false, sms: true });
  const [showSystemNotifs, setShowSystemNotifs] = useState(false);
  const [showMemoryBank, setShowMemoryBank] = useState(false);
  const [showRealName, setShowRealName] = useState(false);
  const [showChangePhone, setShowChangePhone] = useState(false);
  const [showContactService, setShowContactService] = useState(false);
  const [showUserAgreement, setShowUserAgreement] = useState(false);
  const [showHelpCenter, setShowHelpCenter] = useState(false);
  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const hasUnreadNotifications = user.unreadNotificationCount > 0;

  useEffect(() => {
    setName(user.nickname);
  }, [user.nickname]);

  const menuGroups: { items: { icon: ReactNode; label: string; desc?: string; arrow?: boolean; action?: () => void }[] }[] = [
    {
      items: [
        { icon: Icons.Shield(), label: '实名认证', desc: realNameStatusMap[user.realNameStatus], arrow: true, action: () => setShowRealName(true) },
        { icon: Icons.Phone(), label: '修改手机号', desc: user.maskedPhone, arrow: true, action: () => setShowChangePhone(true) },
        { icon: Icons.Headphones(), label: '联系客服', arrow: true, action: () => setShowContactService(true) },
      ],
    },
    {
      items: [
        { icon: Icons.Skill(), label: '技能库', desc: `${skillCount} 个技能`, arrow: true, action: onOpenSkillLibrary },
        { icon: Icons.Timer(), label: '定时任务', desc: `${activeTaskCount} 个运行中`, arrow: true },
        { icon: Icons.Memory(), label: '记忆库', arrow: true, action: () => setShowMemoryBank(true) },
      ],
    },
    {
      items: [
        { icon: Icons.Clipboard(), label: '用户协议', arrow: true, action: () => setShowUserAgreement(true) },
        { icon: Icons.HelpCircle(), label: '帮助中心', arrow: true, action: () => setShowHelpCenter(true) },
        { icon: Icons.Trash(), label: '注销账户', arrow: true, action: () => setShowDeleteAccount(true) },
      ],
    },
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50 overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-3 pb-1">
        <h1 className="text-base font-semibold text-gray-900">我的</h1>
        <div className="flex items-center gap-1.5">
          {/* System notification icon */}
          <button
            onClick={() => setShowSystemNotifs(true)}
            className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            {hasUnreadNotifications && <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white" />}
          </button>
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? '切换到亮色版本' : '切换到暗色版本'}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6.7 6.7 0 0 0 8.9 8.9 8 8 0 1 1-8.9-8.9Z"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* User Card */}
      <div className="mx-4 mt-3 mb-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center overflow-hidden">
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.nickname} className="h-full w-full object-cover" />
            ) : (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            )}
          </div>
          <div className="flex-1 min-w-0">
            {editingName ? (
              <div className="flex items-center gap-2">
                <input value={name} onChange={(e) => setName(e.target.value)} className="h-8 px-2 rounded bg-gray-50 border border-gray-200 text-sm font-bold input-focus w-28" autoFocus />
                <button onClick={() => setEditingName(false)} className="text-blue-600 text-xs">保存</button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-gray-900">{name || '未实名用户'}</h2>
                <button onClick={() => setEditingName(true)} className="text-gray-300 hover:text-blue-600">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
                </button>
              </div>
            )}
            <p className="text-xs text-gray-400 mt-0.5">ID: {user.id}</p>
            <p className="text-[10px] text-gray-300 mt-0.5">手机号: {user.maskedPhone}</p>
          </div>
        </div>
      </div>

      {/* Menu Groups */}
      {menuGroups.map((group, gi) => (
        <div key={gi} className="mx-4 mb-3 bg-white rounded-2xl shadow-sm border border-gray-100">
          {group.items.map((item, ii) => (
            <button
              key={ii}
              onClick={item.action || (() => {})}
              className={`w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors text-left ${ii < group.items.length - 1 ? 'border-b border-gray-50' : ''}`}
            >
              <span className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">{item.icon}</span>
              <span className="flex-1 text-sm text-gray-800">{item.label}</span>
              {item.desc && <span className="text-xs text-gray-400 mr-1">{item.desc}</span>}
              {item.arrow && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              )}
            </button>
          ))}
        </div>
      ))}

      {/* Invite Banner */}
      <div className="mx-4 mb-4">
        <button onClick={() => setShowInvite(true)}
          className="w-full rounded-2xl p-4 flex items-center gap-3 text-left card-press text-white" style={{ background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)' }}>
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">邀请好友</p>
            <p className="text-xs text-blue-100">邀请并各赚取 {inviteConfig.rewardPoints} 积分</p>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      {/* Notification Settings */}
      <div className="mx-4 mb-3 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
        <div className="px-4 py-3 border-b border-gray-50">
          <p className="text-xs text-gray-400">通知设置</p>
        </div>
        <ToggleItem label="推送通知" checked={notifSettings.push} onChange={(v) => setNotifSettings(p => ({ ...p, push: v }))} />
        <div className="mx-4 h-px bg-gray-50" />
        <ToggleItem label="邮件通知" checked={notifSettings.email} onChange={(v) => setNotifSettings(p => ({ ...p, email: v }))} />
        <div className="mx-4 h-px bg-gray-50" />
        <ToggleItem label="短信通知" checked={notifSettings.sms} onChange={(v) => setNotifSettings(p => ({ ...p, sms: v }))} />
      </div>

      {/* Logout */}
      <div className="mx-4 mb-6">
        <button onClick={() => setShowLogout(true)}
          className="w-full h-12 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">
          退出登录
        </button>
      </div>

      {/* Version */}
      <div className="text-center pb-4">
        <p className="text-[10px] text-gray-300">{appConfig.appName} v{appConfig.version}</p>
      </div>

      {/* ── Overlays ── */}

      {/* System Notifications */}
      {showSystemNotifs && <SystemNotifications onClose={() => setShowSystemNotifs(false)} />}

      {/* Memory Bank */}
      {showMemoryBank && <MemoryBankPage onClose={() => setShowMemoryBank(false)} />}

      {/* Real Name Auth */}
      {showRealName && <RealNamePage onClose={() => setShowRealName(false)} />}

      {/* Change Phone */}
      {showChangePhone && <ChangePhonePage currentPhone={user.maskedPhone} onClose={() => setShowChangePhone(false)} />}

      {/* Contact Service */}
      {showContactService && <ContactServicePage onClose={() => setShowContactService(false)} />}

      {/* User Agreement */}
      {showUserAgreement && <UserAgreementPage onClose={() => setShowUserAgreement(false)} />}

      {/* Help Center */}
      {showHelpCenter && <HelpCenterPage onClose={() => setShowHelpCenter(false)} />}

      {/* Delete Account */}
      {showDeleteAccount && <DeleteAccountPage onClose={() => setShowDeleteAccount(false)} />}

      {/* Invite Modal */}
      {showInvite && (
        <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowInvite(false)} />
          <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up">
            <div className="flex justify-center mb-4"><div className="w-10 h-1 bg-gray-300 rounded-full" /></div>
            <div className="flex flex-col items-center py-6">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1">邀请好友赚积分</h3>
              <p className="text-sm text-gray-500 text-center mb-6">每邀请一位好友注册，你和好友各获得 {inviteConfig.rewardPoints} 积分</p>
              <div className="w-full bg-gray-50 rounded-xl p-4 mb-4 flex items-center justify-between">
                <span className="text-xs text-gray-500">邀请码</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono font-semibold text-gray-800">{inviteConfig.inviteCode}</span>
                  <button className="px-2 py-1 bg-blue-600 text-white text-xs rounded-md">复制</button>
                </div>
              </div>
              <button onClick={() => setShowInvite(false)} className="w-full h-12 rounded-full bg-blue-600 text-white text-sm font-medium">立即分享</button>
            </div>
          </div>
        </div>
      )}

      {/* Logout Confirm */}
      {showLogout && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center fade-in">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowLogout(false)} />
          <div className="relative bg-white rounded-2xl p-5 w-4/5 max-w-xs">
            <div className="text-center mb-5">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-800 mb-1">确认退出登录？</h3>
              <p className="text-xs text-gray-400">退出后需要重新登录才能使用</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowLogout(false)} className="flex-1 h-10 rounded-full bg-gray-100 text-gray-600 text-sm font-medium">取消</button>
              <button onClick={() => setShowLogout(false)} className="flex-1 h-10 rounded-full bg-red-500 text-white text-sm font-medium hover:bg-red-600">确认退出</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ToggleItem({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="px-4 py-3 flex items-center justify-between">
      <span className="text-sm text-gray-800">{label}</span>
      <button onClick={() => onChange(!checked)} className={`relative w-11 h-6 rounded-full transition-colors ${checked ? 'bg-blue-600' : 'bg-gray-200'}`}>
        <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${checked ? 'translate-x-5' : ''}`} />
      </button>
    </div>
  );
}
