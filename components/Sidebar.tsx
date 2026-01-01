
import React from 'react';
import { Conversation } from '../types';

interface SidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onLogout: () => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ conversations, activeId, onSelect, onNew, onLogout, isOpen }) => {
  return (
    <aside className={`
      fixed md:static inset-y-0 right-0 z-30
      w-72 bg-white border-l flex flex-col transition-transform duration-300
      ${isOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
    `}>
      <div className="p-4 border-b">
        <button
          onClick={onNew}
          className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-600 hover:bg-blue-100 font-bold py-3 px-4 rounded-xl transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          محادثة جديدة
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        <h3 className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">السجل</h3>
        {conversations.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm italic px-4">لا توجد محادثات سابقة</div>
        ) : (
          conversations.map(conv => (
            <button
              key={conv.id}
              onClick={() => onSelect(conv.id)}
              className={`w-full text-right px-4 py-3 rounded-xl flex items-center gap-3 transition group ${activeId === conv.id ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-gray-50 text-gray-700'}`}
            >
              <svg className={`w-4 h-4 flex-shrink-0 ${activeId === conv.id ? 'text-blue-100' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
              <span className="truncate flex-1 text-sm">{conv.title}</span>
            </button>
          ))
        )}
      </div>

      <div className="p-4 border-t mt-auto">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 py-2 rounded-lg transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
