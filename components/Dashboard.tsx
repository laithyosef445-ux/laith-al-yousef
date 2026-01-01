
import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import ChatArea from './ChatArea';
import ImageArea from './ImageArea';
import { Conversation, ViewType, ChatMessage } from '../types';

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeView, setActiveView] = useState<ViewType>('chat');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // Load initial empty conversation
    const initialId = Date.now().toString();
    const initialConv: Conversation = {
      id: initialId,
      title: 'محادثة جديدة',
      messages: [],
      updatedAt: new Date()
    };
    setConversations([initialConv]);
    setActiveConvId(initialId);
  }, []);

  const activeConv = conversations.find(c => c.id === activeConvId);

  const handleNewConversation = () => {
    const newId = Date.now().toString();
    const newConv: Conversation = {
      id: newId,
      title: 'محادثة جديدة',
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
        // Simple heuristic for title: first user message
        const userMsg = messages.find(m => m.role === 'user');
        const title = userMsg ? (userMsg.text.length > 25 ? userMsg.text.substring(0, 25) + '...' : userMsg.text) : c.title;
        return { ...c, messages, title, updatedAt: new Date() };
      }
      return c;
    }));
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 relative">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden" 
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
        }}
        onNew={handleNewConversation}
        onLogout={onLogout}
        isOpen={isSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b bg-white flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button 
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
              onClick={() => setIsSidebarOpen(true)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-lg">ل</span>
              ليث AI
            </h1>
          </div>
          <div className="flex bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveView('chat')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${activeView === 'chat' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              محادثة
            </button>
            <button
              onClick={() => setActiveView('image')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${activeView === 'image' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              توليد صور
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-hidden">
          {activeView === 'chat' ? (
            <ChatArea 
              messages={activeConv?.messages || []} 
              onUpdateMessages={updateActiveConversation}
            />
          ) : (
            <ImageArea />
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
