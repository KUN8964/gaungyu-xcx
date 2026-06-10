import { useState } from 'react';
import { SkillIcon } from '../components/Icons';
import type { Skill } from '../types';

interface Props {
  skills: Skill[];
  onCreateSkill: (skill: Omit<Skill, 'id' | 'createdAt'>) => void;
  onUpdateSkill: (id: string, updates: Partial<Skill>) => void;
  onDeleteSkill: (id: string) => void;
  onClose: () => void;
}

const categoryColors: Record<string, string> = {
  资讯: '#3b82f6',
  分析: '#8b5cf6',
  查询: '#f59e0b',
  生成: '#10b981',
  编程: '#6366f1',
  办公: '#ec4899',
};

export default function SkillLibrary({ skills, onCreateSkill, onUpdateSkill, onDeleteSkill, onClose }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [showCreate, setShowCreate] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);

  const categories = ['全部', ...Array.from(new Set(skills.map(s => s.category)))];

  const filteredSkills = skills.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === '全部' || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="absolute inset-0 z-[90] bg-gray-50 flex flex-col fade-in">
      {/* Header */}
      <div className="shrink-0 bg-white px-4 pt-3 pb-3">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          <h1 className="text-base font-semibold text-gray-900">技能库</h1>
          <button
            onClick={() => setShowCreate(true)}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"/><path d="M12 5v14"/>
            </svg>
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3 top-1/2 -translate-y-1/2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索技能..."
            className="w-full h-10 pl-9 pr-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus"
          />
        </div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Skill grid */}
      <div className="flex-1 overflow-y-auto px-4 py-4 no-scrollbar">
        {filteredSkills.length === 0 ? (
          <EmptyState onCreate={() => setShowCreate(true)} />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className={`bg-white rounded-2xl p-4 shadow-sm border relative card-press ${
                  skill.isActive ? 'border-gray-100' : 'border-gray-50 opacity-60'
                }`}
              >
                {/* Menu button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(menuOpen === skill.id ? null : skill.id);
                  }}
                  className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>
                  </svg>
                </button>

                {menuOpen === skill.id && (
                  <div className="absolute top-8 right-2 w-28 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden fade-in">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingSkill(skill);
                        setMenuOpen(null);
                      }}
                      className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50"
                    >
                      编辑
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdateSkill(skill.id, { isActive: !skill.isActive });
                        setMenuOpen(null);
                      }}
                      className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50"
                    >
                      {skill.isActive ? '禁用' : '启用'}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteSkill(skill.id);
                        setMenuOpen(null);
                      }}
                      className="w-full px-3 py-2 text-left text-xs text-red-500 hover:bg-red-50"
                    >
                      删除
                    </button>
                  </div>
                )}

                {/* Skill icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3"
                  style={{ backgroundColor: skill.color + '15' }}
                >
                  <SkillIcon name={skill.name} icon={skill.icon} size={20} color={skill.color} />
                </div>

                {/* Category badge */}
                <span
                  className="text-[10px] font-medium px-1.5 py-0.5 rounded-md mb-2 inline-block"
                  style={{
                    color: categoryColors[skill.category] || '#6b7280',
                    backgroundColor: (categoryColors[skill.category] || '#6b7280') + '15',
                  }}
                >
                  {skill.category}
                </span>

                <h3 className="text-sm font-semibold text-gray-800 mb-1 truncate">{skill.name}</h3>
                <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">{skill.description}</p>

                {/* Status indicator */}
                <div className="flex items-center gap-1.5 mt-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${skill.isActive ? 'bg-emerald-400 status-blink' : 'bg-gray-300'}`} />
                  <span className="text-[10px] text-gray-400">{skill.isActive ? '可用' : '已禁用'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {(showCreate || editingSkill) && (
        <SkillModal
          skill={editingSkill}
          onClose={() => {
            setShowCreate(false);
            setEditingSkill(null);
          }}
          onSubmit={editingSkill
            ? (data) => {
                onUpdateSkill(editingSkill.id, data);
                setEditingSkill(null);
              }
            : (data) => {
                onCreateSkill(data);
                setShowCreate(false);
              }
          }
        />
      )}
    </div>
  );
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      </div>
      <p className="text-sm text-gray-400 mb-4">暂无技能</p>
      <button
        onClick={onCreate}
        className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 text-white text-sm font-medium rounded-full hover:bg-emerald-600 transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14"/><path d="M12 5v14"/>
        </svg>
        新建技能
      </button>
    </div>
  );
}

function SkillModal({
  skill,
  onClose,
  onSubmit,
}: {
  skill: Skill | null;
  onClose: () => void;
  onSubmit: (data: Omit<Skill, 'id' | 'createdAt'>) => void;
}) {
  const [name, setName] = useState(skill?.name || '');
  const [description, setDescription] = useState(skill?.description || '');
  const [icon, setIcon] = useState(skill?.icon || 'Wrench');
  const [color, setColor] = useState(skill?.color || '#10b981');
  const [category, setCategory] = useState(skill?.category || '资讯');
  const [prompt, setPrompt] = useState(skill?.prompt || '');

  const isEditing = !!skill;

  const colorOptions = [
    '#10b981', '#3b82f6', '#8b5cf6', '#f59e0b',
    '#ef4444', '#ec4899', '#06b6d4', '#6366f1',
    '#84cc16', '#f97316', '#14b8a6', '#6b7280',
  ];

  const iconOptions = [
    'Wrench', 'BarChart', 'Newspaper', 'Search', 'TrendingUp', 'Mail', 'Monitor', 'FileText',
    'Target', 'ClipboardList', 'Cpu', 'Zap', 'Sparkles', 'Radio', 'Brain', 'DraftingCompass',
  ];

  const categoryOptions = ['资讯', '分析', '查询', '生成', '编程', '办公'];

  const handleSubmit = () => {
    if (!name.trim()) return;
    onSubmit({
      name: name.trim(),
      description: description.trim(),
      icon,
      color,
      category,
      prompt: prompt.trim(),
      isActive: true,
    });
  };

  return (
    <div className="absolute inset-0 z-[100] flex items-end justify-center fade-in">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-3xl p-5 sheet-slide-up max-h-[90%] overflow-y-auto">
        <div className="flex justify-center mb-4">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          {isEditing ? '编辑技能' : '新建技能'}
        </h3>

        <div className="space-y-4">
          {/* Icon picker */}
          <div>
            <label className="text-xs text-gray-500 mb-2 block">技能图标</label>
            <div className="flex gap-2 flex-wrap">
              {iconOptions.map((ic) => (
                <button
                  key={ic}
                  onClick={() => setIcon(ic)}
                  className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center transition-all ${
                    icon === ic ? 'bg-emerald-100 ring-2 ring-emerald-500' : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <SkillIcon name={ic} icon={ic} size={18} color={icon === ic ? '#059669' : '#6b7280'} />
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">技能名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：资讯采集"
              className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus"
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">技能描述</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="描述这个技能的功能..."
              className="w-full h-20 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus resize-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">分类</label>
            <div className="flex gap-2 flex-wrap">
              {categoryOptions.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    category === cat
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Color picker */}
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">主题色</label>
            <div className="flex gap-2 flex-wrap">
              {colorOptions.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-7 h-7 rounded-full transition-all ${
                    color === c ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* Prompt */}
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">
              技能指令 (Prompt)
              <span className="text-gray-300 ml-1">- 定义技能的行为方式</span>
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="你是一个专业的资讯采集助手，擅长从各大财经网站抓取最新的市场动态..."
              className="w-full h-24 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm input-focus resize-none"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 h-12 rounded-full bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!name.trim()}
            className={`flex-1 h-12 rounded-full text-sm font-medium transition-colors ${
              name.trim() ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-gray-200 text-gray-400'
            }`}
          >
            {isEditing ? '保存' : '创建'}
          </button>
        </div>
      </div>
    </div>
  );
}
