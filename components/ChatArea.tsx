
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, AppSettings } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

interface ChatAreaProps {
  messages: ChatMessage[];
  onUpdateMessages: (messages: ChatMessage[]) => void;
  settings: AppSettings;
}

const ChatArea: React.FC<ChatAreaProps> = ({ messages, onUpdateMessages, settings }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDeepThinking, setIsDeepThinking] = useState(false);
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isDark = settings.theme === 'dark';

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAttachedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      image: attachedImage || undefined,
      timestamp: new Date(),
      isDeepThinking: isDeepThinking
    };

    const newMessages = [...messages, userMessage];
    onUpdateMessages(newMessages);
    setInput('');
    setAttachedImage(null);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const responseText = await sendMessageToGemini(input, history, isDeepThinking);

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };

      onUpdateMessages([...newMessages, aiMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "عذراً، يبدو أن ليث يواجه بعض الصعوبات التقنية حالياً. يرجى المحاولة مرة أخرى. 🔄",
        timestamp: new Date()
      };
      onUpdateMessages([...newMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const getFontSizeClass = () => {
    switch(settings.fontSize) {
      case 'small': return 'text-sm';
      case 'large': return 'text-xl';
      default: return 'text-base';
    }
  };

  return (
    <div className={`flex flex-col h-full relative ${isDark ? 'bg-zinc-900' : 'bg-white'}`}>
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-20 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 sm:p-10 space-y-12 scroll-smooth relative z-10"
      >
        {messages.length === 0 && !isLoading && (
          <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-fade-in">
            <div className="relative mb-10 group">
              <div className="absolute -inset-4 bg-blue-600/20 blur-2xl rounded-full group-hover:bg-blue-500/30 transition-all duration-700"></div>
              <div className="relative w-28 h-28 bg-gradient-to-tr from-blue-700 to-blue-500 rounded-[2rem] flex items-center justify-center text-white shadow-2xl animate-float">
                <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
            </div>
            <h2 className={`text-4xl font-black mb-4 tracking-tighter ${isDark ? 'text-white' : 'text-gray-900'}`}>أهلاً بك، كيف يمكنني مساعدتك؟ 👋</h2>
            <p className="max-w-md text-zinc-500 font-medium px-6 text-lg leading-relaxed">
              أنا ليث، مساعدك الذكي المتطور. اسألني أي شيء أو اطلب مني توليد أفكار إبداعية. ✨
            </p>
            
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 px-6 w-full max-w-2xl">
              {[
                { label: "اكتب كود بايثون 🐍", prompt: "اكتب لي كود بايثون يقوم بتحليل البيانات من ملف CSV" },
                { label: "خطط لرحلتي ✈️", prompt: "خطط لي رحلة سياحية لمدة ٥ أيام في دبي للعائلة" },
                { label: "أفكار محتوى 🎥", prompt: "أعطني ٥ أفكار لفيديوهات تيك توك تعليمية عن الذكاء الاصطناعي" },
                { label: "تنسيق نظام غذائي 🥗", prompt: "ساعدني في وضع جدول وجبات صحية لخسارة الوزن في أسبوع" }
              ].map((suggestion, i) => (
                <button 
                  key={i} 
                  onClick={() => { setInput(suggestion.prompt); textareaRef.current?.focus(); }}
                  className={`group p-5 rounded-2xl text-right transition-all border ${isDark ? 'bg-zinc-800/50 border-white/5 text-zinc-300 hover:bg-zinc-800 hover:border-blue-500/50' : 'bg-gray-50 border-gray-100 text-gray-700 hover:bg-white hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5'} flex items-start gap-4`}
                >
                  <div className="flex-1 font-bold text-sm">{suggestion.label}</div>
                  <svg className="w-4 h-4 text-zinc-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex group animate-slide-up ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
          >
            <div className={`
              max-w-[90%] sm:max-w-[80%] p-6 rounded-[2rem] transition-all relative
              ${msg.role === 'user' 
                ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/10 rounded-tr-none' 
                : (isDark ? 'bg-zinc-800 text-zinc-200 border border-white/5 rounded-tl-none' : 'bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200 shadow-sm')}
            `}>
              <div className="flex items-center gap-2 mb-3 opacity-50 text-[10px] font-black uppercase tracking-widest">
                <span className="bg-white/10 px-2 py-0.5 rounded-full">{msg.role === 'user' ? 'أنت' : 'ليث AI'}</span>
                {msg.isDeepThinking && <span className="text-yellow-400 font-black tracking-normal text-[8px] flex items-center gap-1"><div className="w-1 h-1 bg-yellow-400 rounded-full animate-ping"></div> تفكير عميق</span>}
                <span>•</span>
                <span>{msg.timestamp.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              {msg.image && (
                <div className="mb-4 overflow-hidden rounded-2xl border border-white/10 shadow-lg max-w-sm">
                  <img src={msg.image} alt="User upload" className="w-full h-auto object-cover hover:scale-105 transition duration-700" />
                </div>
              )}
              <p className={`whitespace-pre-wrap leading-relaxed ${getFontSizeClass()} font-medium`}>{msg.text}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-end animate-pulse">
            <div className={`${isDark ? 'bg-zinc-800 border-white/5 text-zinc-400' : 'bg-gray-100 border-gray-200 text-gray-500'} p-6 rounded-[2rem] rounded-tl-none border flex items-center gap-4`}>
              <div className="relative">
                 <div className="w-8 h-8 bg-blue-600/20 rounded-full animate-ping absolute inset-0"></div>
                 <div className="relative w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-black text-[10px]">ل</div>
              </div>
              <div>
                <span className="text-xs font-black italic tracking-widest block">{isDeepThinking ? 'ليث يغوص في أعماق المعرفة...' : 'ليث يبحث عن الكلمات...'}</span>
                <div className="flex space-x-1 space-x-reverse mt-1">
                  <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
                  <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '400ms' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Futuristic Floating Input Bar - ChatGPT Style */}
      <div className={`p-6 sm:p-10 relative z-10 ${isDark ? 'bg-transparent' : 'bg-transparent'}`}>
        <div className="max-w-4xl mx-auto">
          {attachedImage && (
            <div className="mb-4 flex items-center gap-3 p-3 bg-zinc-800/80 backdrop-blur border border-white/10 rounded-2xl w-fit relative animate-slide-up shadow-2xl">
              <div className="w-14 h-14 overflow-hidden rounded-xl border border-white/5">
                <img src={attachedImage} className="w-full h-full object-cover" alt="Thumbnail" />
              </div>
              <div className="text-xs text-zinc-400 font-bold">صورة مرفقة</div>
              <button 
                onClick={() => setAttachedImage(null)}
                className="absolute -top-3 -right-3 bg-red-500 hover:bg-red-400 text-white rounded-full p-1 shadow-xl transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          )}

          <div className="relative">
            <div className={`absolute -inset-1 bg-gradient-to-r from-blue-600/30 to-purple-600/30 blur-lg rounded-[2.5rem] opacity-0 group-focus-within:opacity-100 transition-opacity`}></div>
            
            <form 
              onSubmit={handleSend} 
              className={`relative flex flex-col glass border transition-all duration-500 overflow-hidden shadow-2xl
                ${isDark ? 'bg-zinc-800/80 border-white/10 focus-within:border-blue-500/50' : 'bg-white/80 border-gray-200 focus-within:border-blue-500/50 shadow-blue-500/5'}
                rounded-[2.5rem]
              `}
            >
              <textarea
                ref={textareaRef}
                rows={1}
                className={`w-full bg-transparent px-8 pt-6 pb-2 text-lg focus:outline-none resize-none min-h-[60px] max-h-[200px] leading-relaxed
                  ${isDark ? 'text-white' : 'text-zinc-800'}
                `}
                placeholder="اسأل ليث عن أي شيء..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                disabled={isLoading}
              />

              <div className="flex items-center justify-between px-6 pb-4 pt-2">
                <div className="flex items-center gap-3">
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2.5 bg-zinc-200/50 dark:bg-white/5 rounded-full text-zinc-500 hover:text-blue-500 hover:bg-blue-500/10 transition-all active:scale-90"
                    title="إرفاق ملف"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsDeepThinking(!isDeepThinking)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all active:scale-95 font-black text-[10px] uppercase tracking-tighter
                      ${isDeepThinking 
                        ? 'bg-yellow-500 text-zinc-950 border-yellow-400 shadow-lg shadow-yellow-500/20' 
                        : 'bg-zinc-200/50 dark:bg-white/5 border-transparent text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'}
                    `}
                  >
                    <svg className={`w-4 h-4 ${isDeepThinking ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    التفكير العميق
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className={`flex items-center justify-center w-12 h-12 rounded-full shadow-2xl transition-all duration-300 active:scale-90
                    ${input.trim() 
                      ? 'bg-blue-600 hover:bg-blue-500 text-white translate-y-0 opacity-100' 
                      : 'bg-zinc-300 dark:bg-zinc-800 text-zinc-500 opacity-50 cursor-not-allowed translate-y-1'}
                  `}
                >
                  <svg className="w-6 h-6 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </form>
          </div>
          <p className="text-center text-[9px] font-black text-zinc-500 uppercase tracking-[0.3em] mt-6 opacity-50">
            Powered by Google Gemini 3.0 • Secure End-to-End Encryption
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatArea;
