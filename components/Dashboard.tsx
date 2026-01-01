
import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import ChatArea from './ChatArea';
import ImageArea from './ImageArea';
import SettingsView from './SettingsView';
import { Conversation, ViewType, ChatMessage, AppSettings } from '../types';

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeView, setActiveView] = useState<ViewType>('chat');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'dark', // Default to dark for premium feel
    language: 'ar',
    userName: 'مستخدم ليث المميز',
    fontSize: 'medium',
    accentColor: '#3b82f6',
    borderRadius: 'large',
    autoTitle: true,
    useEmojis: true,
    contextRetention: true,
    voiceEnabled: false,
    voiceVolume: 80,
    readAloudResponses: false,
    saveHistory: true,
    notifications: true,
    debugMode: false,
    twoFactorAuth: false,
    modelSelection: 'flash',
    responseSpeed: 'balanced',
    creativityLevel: 0.7
  });

  useEffect(() => {
    const savedConvs = localStorage.getItem('conversations');
    const savedSettings = localStorage.getItem('appSettings');

    if (savedConvs) {
      const parsed = JSON.parse(savedConvs);
      const revived = parsed.map((c: any) => ({
        ...c,
        updatedAt: new Date(c.updatedAt),
        messages: c.messages.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }))
      }));
      setConversations(revived);
      if (revived.length > 0) setActiveConvId(revived[0].id);
    } else {
      handleNewConversation();
    }

    if (savedSettings) {
      setSettings(prev => ({ ...prev, ...JSON.parse(savedSettings) }));
    }
  }, []);

  useEffect(() => {
    if (settings.saveHistory) {
      localStorage.setItem('conversations', JSON.stringify(conversations));
    }
  }, [conversations, settings.saveHistory]);

  useEffect(() => {
    localStorage.setItem('appSettings', JSON.stringify(settings));
    document.documentElement.className = settings.theme === 'dark' ? 'dark' : (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : '');
  }, [settings]);

  const activeConv = conversations.find(c => c.id === activeConvId);

  const handleNewConversation = () => {
    const newId = Date.now().toString();
    const newConv: Conversation = {
      id: newId,
      title: 'محادثة ذكية جديدة',
      messages: [],
      updatedAt: new Date()
    };
    setConversations([newConv, ...conversations]);
    setActiveConvId(newId);
    setActiveView('chat');
  };

  const updateActiveConversation = (messages: ChatMessage[]) => {
    if (!activeConvId) return;
    setConversations(prev => prev.map(c => {
      if (c.id === activeConvId) {
        let title = c.title;
        if (settings.autoTitle) {
          const userMsg = messages.find(m => m.role === 'user');
          title = userMsg ? (userMsg.text.length > 30 ? userMsg.text.substring(0, 30) + '...' : userMsg.text) : c.title;
        }
        return { ...c, messages, title, updatedAt: new Date() };
      }
      return c;
    }));
  };

  const handleDeleteConversation = (id: string) => {
    const filtered = conversations.filter(c => c.id !== id);
    setConversations(filtered);
    if (activeConvId === id) {
      if (filtered.length > 0) setActiveConvId(filtered[0].id);
      else handleNewConversation();
    }
  };

  return (
    <div className={`flex h-screen overflow-hidden ${settings.theme === 'dark' ? 'bg-zinc-950 text-white' : 'bg-gray-50 text-zinc-900'} flex-row`}>
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 md:hidden animate-fade-in" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        conversations={conversations}
        activeId={activeConvId}
        onSelect={(id) => {
          setActiveConvId(id);
          setIsSidebarOpen(false);
          setActiveView('chat');
        }}
        onNew={handleNewConversation}
        onOpenSettings={() => {
          setActiveView('settings');
          setIsSidebarOpen(false);
        }}
        onDeleteConv={handleDeleteConversation}
        isOpen={isSidebarOpen}
        settings={settings}
      />

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-w-0 ${settings.theme === 'dark' ? 'bg-zinc-900' : 'bg-white'} shadow-2xl z-10 overflow-hidden`}>
        <header className={`h-16 sm:h-20 border-b ${settings.theme === 'dark' ? 'border-white/5 bg-zinc-900/50' : 'border-gray-100 bg-white/80'} backdrop-blur-xl flex items-center justify-between px-4 sm:px-10 sticky top-0 z-50`}>
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-3 hover:bg-zinc-800 rounded-2xl transition-all"
              onClick={() => setIsSidebarOpen(true)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div className="flex items-center gap-4">
               <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                  <div className="relative w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-white text-sm font-black shadow-lg">ل</div>
               </div>
               <div className="flex flex-col">
                  <span className="font-black text-xs sm:text-base tracking-tighter">
                    {activeView === 'chat' ? (activeConv?.title || 'محادثة جديدة') : activeView === 'image' ? 'الفنان الرقمي ليث' : 'إدارة المنظومة'}
                  </span>
                  <div className="flex items-center gap-1.5">
                     <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                     <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">System Active</span>
                  </div>
               </div>
            </div>
          </div>

          <div className={`hidden sm:flex p-1.5 rounded-[1.5rem] border ${settings.theme === 'dark' ? 'bg-zinc-950/50 border-white/5' : 'bg-gray-100 border-gray-200'}`}>
            <button
              onClick={() => setActiveView('chat')}
              className={`px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${activeView === 'chat' ? (settings.theme === 'dark' ? 'bg-zinc-800 text-white shadow-xl' : 'bg-white shadow-lg text-blue-600') : 'text-zinc-500 hover:text-zinc-600'}`}
            >
              المحادثة
            </button>
            <button
              onClick={() => setActiveView('image')}
              className={`px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${activeView === 'image' ? (settings.theme === 'dark' ? 'bg-zinc-800 text-white shadow-xl' : 'bg-white shadow-lg text-blue-600') : 'text-zinc-500 hover:text-zinc-600'}`}
            >
              الرسام
            </button>
          </div>

          <div className="flex items-center gap-3">
             <button 
                onClick={() => setActiveView('settings')} 
                className={`p-3 rounded-2xl transition-all ${activeView === 'settings' ? 'text-blue-500 bg-blue-500/10' : 'text-zinc-500 hover:bg-zinc-800 hover:text-white'}`}
                title="الإعدادات"
             >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
             </button>
             <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 border border-white/10 flex items-center justify-center text-xs font-black text-white shadow-xl hover:scale-110 transition-transform cursor-pointer">
                {settings.userName.substring(0, 1)}
             </div>
          </div>
        </header>

        <main className="flex-1 overflow-hidden relative">
          {activeView === 'chat' ? (
            <ChatArea 
              messages={activeConv?.messages || []} 
              onUpdateMessages={updateActiveConversation}
              settings={settings}
            />
          ) : activeView === 'image' ? (
            <ImageArea settings={settings} />
          ) : (
            <SettingsView 
              settings={settings} 
              setSettings={setSettings} 
              onLogout={onLogout}
              onClearConvs={() => {
                setConversations([]);
                handleNewConversation();
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
