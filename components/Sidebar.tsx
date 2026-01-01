
import React from 'react';
import { Conversation, AppSettings } from '../types';

interface SidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onOpenSettings: () => void;
  onDeleteConv: (id: string) => void;
  isOpen: boolean;
  settings: AppSettings;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  conversations, activeId, onSelect, onNew, onOpenSettings, onDeleteConv, isOpen, settings 
}) => {
  const isDark = settings.theme === 'dark';

  return (
    <aside className={`
      fixed md:static inset-y-0 left-0 z-50
      w-64 flex flex-col transition-transform duration-300
      ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-gray-900 border-gray-800'} 
      border-r text-gray-200
      ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    `}>
      <div className="p-3">
        <button
          onClick={onNew}
          className="w-full flex items-center gap-3 hover:bg-zinc-800 border border-zinc-700 font-medium py-3 px-3 rounded-lg transition-all text-sm mb-4"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          محادثة جديدة
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 space-y-1">
        <div className="px-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest py-2">المحادثات الأخيرة</div>
        {conversations.map(conv => (
          <div key={conv.id} className="group relative">
            <button
              onClick={() => onSelect(conv.id)}
              className={`w-full text-right px-3 py-3 rounded-lg flex items-center gap-3 transition-all text-sm truncate ${activeId === conv.id ? 'bg-zinc-800 text-white' : 'hover:bg-zinc-800/50 text-gray-400'}`}
            >
              <svg className="w-4 h-4 flex-shrink-0 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
              <span className="truncate flex-1">{conv.title}</span>
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onDeleteConv(conv.id); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            </button>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-zinc-800 mt-auto space-y-1">
        <button
          onClick={onOpenSettings}
          className="w-full flex items-center gap-3 hover:bg-zinc-800 py-3 px-3 rounded-lg transition-all text-sm text-gray-400 hover:text-white"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          الإعدادات
        </button>
        
        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-800 transition cursor-pointer group">
           <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white shadow-lg group-hover:scale-110 transition">
              {settings.userName.substring(0, 1)}
           </div>
           <div className="flex-1 min-w-0">
              <div className="text-sm font-bold truncate">{settings.userName}</div>
              <div className="text-[10px] text-gray-500 font-mono">الخطة المجانية</div>
           </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
