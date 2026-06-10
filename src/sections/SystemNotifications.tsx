import React, { useState } from 'react';

interface SystemNotif {
  id: string;
  type: 'system' | 'earning' | 'node' | 'task';
  title: string;
  content: string;
  time: string;
  read: boolean;
}

const mockNotifs: SystemNotif[] = [
  {
    id: '1', type: 'earning', title: '昨日收益已到账',
    content: '您的节点昨日产生收益 ¥12.80，已自动存入余额。',
    time: '今天 08:00', read: false,
  },
  {
    id: '2', type: 'node', title: '节点离线提醒',
    content: '节点-Shenzhen-01 已离线超过 2 小时，请及时检查。',
    time: '昨天 22:15', read: false,
  },
  {
    id: '3', type: 'system', title: '系统升级完成',
    content: '光宇云享 v2.2.0 升级完成，新增分布式节点管理功能。',
    time: '6/8 10:00', read: false,
  },
  {
    id: '4', type: 'task', title: '定时任务执行成功',
    content: '「早间隔夜资讯采集推送」已于 08:30 成功执行。',
    time: '今天 08:30', read: true,
  },
  {
    id: '5', type: 'earning', title: '上周收益结算',
    content: '上周收益 ¥89.60 已结算，本周继续加油！',
    time: '6/7 00:00', read: true,
  },
  {
    id: '6', type: 'node', title: '新节点接入成功',
    content: '节点-Hangzhou-01 已成功接入网络，开始贡献存储。',
    time: '6/6 14:20', read: true,
  },
  {
    id: '7', type: 'system', title: '账户安全提醒',
    content: '检测到您的账号在新设备登录，如非本人操作请修改密码。',
    time: '6/5 18:45', read: true,
  },
  {
    id: '8', type: 'task', title: 'Skill 执行报告',
    content: '「数据分析」Skill 已完成今日盘面复盘分析。',
    time: '今天 15:30', read: false,
  },
];

import { Icons } from '../components/Icons';

const typeConfig: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  system:  { icon: Icons.Bell(), color: '#6b7280', bg: '#f3f4f6' },
  earning: { icon: Icons.Banknote(), color: '#f59e0b', bg: '#fef3c7' },
  node:    { icon: Icons.Computer(), color: '#3b82f6', bg: '#dbeafe' },
  task:    { icon: Icons.CheckCircle(), color: '#10b981', bg: '#d1fae5' },
};

interface Props {
  onClose: () => void;
}

export default function SystemNotifications({ onClose }: Props) {
  const [notifs, setNotifs] = useState<SystemNotif[]>(mockNotifs);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = filter === 'unread' ? notifs.filter(n => !n.read) : notifs;
  const unreadCount = notifs.filter(n => !n.read).length;

  const handleRead = (id: string) => {
    setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    setExpandedId(expandedId === id ? null : id);
  };

  const handleReadAll = () => {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="absolute inset-0 z-[90] bg-gray-50 flex flex-col fade-in">
      {/* Header */}
      <div className="shrink-0 bg-white px-4 pt-3 pb-0">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          <h1 className="text-base font-semibold text-gray-900">消息通知</h1>
          {unreadCount > 0 ? (
            <button onClick={handleReadAll} className="text-xs text-blue-600 font-medium hover:text-blue-700">
              全部已读
            </button>
          ) : (
            <div className="w-8" />
          )}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 pb-3">
          {[
            { key: 'all' as const, label: '全部', count: notifs.length },
            { key: 'unread' as const, label: '未读', count: unreadCount },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setFilter(t.key)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                filter === t.key
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {t.label}
              {t.count > 0 && <span className="ml-1 opacity-70">{t.count}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Notification list */}
      <div className="flex-1 overflow-y-auto px-4 py-3 no-scrollbar">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <p className="text-sm text-gray-400">
              {filter === 'unread' ? '没有未读消息' : '暂无通知'}
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((n) => {
              const tc = typeConfig[n.type];
              const isExpanded = expandedId === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => handleRead(n.id)}
                  className={`w-full text-left bg-white rounded-xl p-3.5 shadow-sm border transition-all card-press ${
                    n.read ? 'border-gray-50' : 'border-blue-100'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Type icon */}
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-base shrink-0 mt-0.5"
                      style={{ backgroundColor: tc.bg }}
                    >
                      {tc.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className={`text-sm truncate ${n.read ? 'text-gray-600 font-medium' : 'text-gray-900 font-semibold'}`}>
                          {n.title}
                        </h3>
                        {!n.read && <div className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />}
                      </div>
                      <p className={`text-xs leading-relaxed ${isExpanded ? '' : 'line-clamp-2'} ${n.read ? 'text-gray-400' : 'text-gray-500'}`}>
                        {n.content}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-1">{n.time}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
