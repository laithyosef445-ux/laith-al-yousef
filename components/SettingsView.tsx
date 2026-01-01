
import React, { useState } from 'react';
import { AppSettings } from '../types';

interface SettingsViewProps {
  settings: AppSettings;
  setSettings: (settings: AppSettings) => void;
  onLogout: () => void;
  onClearConvs: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ settings, setSettings, onLogout, onClearConvs }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'personal' | 'voice' | 'security' | 'data'>('general');
  
  const updateSetting = (key: keyof AppSettings, value: any) => {
    setSettings({ ...settings, [key]: value });
  };

  const isDark = settings.theme === 'dark';

  const TabButton = ({ id, label, icon }: { id: typeof activeTab, label: string, icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-3 px-6 py-4 rounded-2xl transition-all font-black text-xs tracking-tight ${activeTab === id ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20 scale-[1.05]' : (isDark ? 'text-zinc-500 hover:bg-white/5 hover:text-white' : 'text-gray-500 hover:bg-gray-100 hover:text-blue-600')}`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className={`h-full overflow-y-auto ${isDark ? 'bg-zinc-900' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto p-6 sm:p-12">
        <header className="mb-12 flex flex-col sm:flex-row items-center justify-between gap-8 border-b border-white/5 pb-10">
          <div>
            <h1 className="text-5xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-400">الإعدادات</h1>
            <p className="text-zinc-500 font-bold text-lg">تحكم كامل في ذكاء ليث وتفضيلاتك الشخصية</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 p-2 bg-zinc-200/50 dark:bg-zinc-950 rounded-[2.5rem] border border-white/5">
            <TabButton id="general" label="عام" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} />
            <TabButton id="personal" label="تخصيص" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>} />
            <TabButton id="voice" label="الصوت" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>} />
            <TabButton id="security" label="الأمان" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>} />
            <TabButton id="data" label="البيانات" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>} />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 animate-fade-in">
          <div className="lg:col-span-2 space-y-10">
            {activeTab === 'general' && (
              <section className={`p-10 rounded-[3rem] border transition-all glass ${isDark ? 'border-white/5' : 'border-gray-100 shadow-2xl shadow-blue-500/5'}`}>
                <h2 className="text-2xl font-black mb-10 pb-6 border-b border-white/5 flex items-center gap-4">إعدادات الواجهة</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">الوضع الحالي</label>
                    <div className="flex gap-2 p-1.5 bg-zinc-100 dark:bg-zinc-950 rounded-2xl">
                      {['light', 'dark', 'system'].map((t) => (
                        <button
                          key={t}
                          onClick={() => updateSetting('theme', t)}
                          className={`flex-1 py-3 px-4 rounded-xl text-xs font-black transition-all ${settings.theme === t ? 'bg-white dark:bg-zinc-800 text-blue-600 shadow-xl' : 'text-zinc-500'}`}
                        >
                          {t === 'light' ? 'نهاري' : t === 'dark' ? 'ليلي' : 'تلقائي'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">حجم الخط</label>
                    <select 
                      value={settings.fontSize}
                      onChange={(e) => updateSetting('fontSize', e.target.value)}
                      className={`w-full px-5 py-4 rounded-2xl border transition-all font-black text-sm ${isDark ? 'bg-zinc-800 border-white/5 text-white' : 'bg-gray-50 border-gray-200 text-zinc-800'}`}
                    >
                      <option value="small">صغير جداً</option>
                      <option value="medium">متوسط (افتراضي)</option>
                      <option value="large">كبير وواضح</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">لون التمييز</label>
                    <div className="flex gap-4">
                      {['#3b82f6', '#8b5cf6', '#ec4899', '#10b981'].map((color) => (
                        <button
                          key={color}
                          onClick={() => updateSetting('accentColor', color)}
                          className={`w-10 h-10 rounded-full border-4 transition-all hover:scale-125 ${settings.accentColor === color ? 'border-white scale-110 shadow-lg shadow-blue-500/20' : 'border-transparent'}`}
                          style={{ backgroundColor: color }}
                        ></button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">انحناء الحواف</label>
                    <select 
                      value={settings.borderRadius}
                      onChange={(e) => updateSetting('borderRadius', e.target.value)}
                      className={`w-full px-5 py-4 rounded-2xl border transition-all font-black text-sm ${isDark ? 'bg-zinc-800 border-white/5 text-white' : 'bg-gray-50 border-gray-200 text-zinc-800'}`}
                    >
                      <option value="none">حادة (Classic)</option>
                      <option value="medium">متوسطة</option>
                      <option value="large">دائرية (Modern)</option>
                    </select>
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'personal' && (
              <section className={`p-10 rounded-[3rem] border transition-all glass ${isDark ? 'border-white/5' : 'border-gray-100 shadow-2xl'}`}>
                <h2 className="text-2xl font-black mb-10 pb-6 border-b border-white/5 flex items-center gap-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">التخصيص المتقدم</h2>
                <div className="space-y-8">
                  <div className="flex items-center justify-between p-6 bg-zinc-100 dark:bg-zinc-950 rounded-3xl group hover:border-blue-500/50 border border-transparent transition-all">
                    <div>
                      <div className="font-black text-lg mb-1">الاحتفاظ بالسياق</div>
                      <div className="text-sm text-zinc-500">جعل ليث يتذكر تفاصيل أعمق من محادثاتك السابقة</div>
                    </div>
                    <button 
                      onClick={() => updateSetting('contextRetention', !settings.contextRetention)}
                      className={`w-16 h-8 rounded-full transition-all relative ${settings.contextRetention ? 'bg-blue-600 shadow-lg shadow-blue-500/30' : 'bg-zinc-700'}`}
                    >
                      <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${settings.contextRetention ? 'right-9' : 'right-1'}`}></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-6 bg-zinc-100 dark:bg-zinc-950 rounded-3xl group hover:border-emerald-500/50 border border-transparent transition-all">
                    <div>
                      <div className="font-black text-lg mb-1">ذكاء الرموز التعبيرية</div>
                      <div className="text-sm text-zinc-500">إضافة طابع بشري ومرح للردود 🤖✨</div>
                    </div>
                    <button 
                      onClick={() => updateSetting('useEmojis', !settings.useEmojis)}
                      className={`w-16 h-8 rounded-full transition-all relative ${settings.useEmojis ? 'bg-emerald-500 shadow-lg shadow-emerald-500/30' : 'bg-zinc-700'}`}
                    >
                      <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${settings.useEmojis ? 'right-9' : 'right-1'}`}></div>
                    </button>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-4 px-2">مستوى الإبداع (Temperature)</label>
                    <input 
                      type="range" min="0" max="1" step="0.1" 
                      value={settings.creativityLevel} 
                      onChange={(e) => updateSetting('creativityLevel', parseFloat(e.target.value))}
                      className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-[10px] font-black text-zinc-600 mt-2 px-1">
                      <span>دقيق ومنطقي</span>
                      <span>إبداعي وخيالي</span>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'voice' && (
              <section className={`p-10 rounded-[3rem] border transition-all glass ${isDark ? 'border-white/5' : 'border-gray-100 shadow-2xl'}`}>
                <h2 className="text-2xl font-black mb-10 pb-6 border-b border-white/5 flex items-center gap-4">الصوت والتحدث</h2>
                <div className="space-y-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-black text-lg mb-1">تفعيل التفاعل الصوتي</div>
                      <div className="text-sm text-zinc-500">القدرة على التحدث مع ليث مباشرة</div>
                    </div>
                    <button 
                      onClick={() => updateSetting('voiceEnabled', !settings.voiceEnabled)}
                      className={`w-16 h-8 rounded-full transition-all relative ${settings.voiceEnabled ? 'bg-purple-600' : 'bg-zinc-700'}`}
                    >
                      <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${settings.voiceEnabled ? 'right-9' : 'right-1'}`}></div>
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">مستوى صوت القراءة</label>
                    <div className="flex items-center gap-6">
                      <svg className="w-6 h-6 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                      <input 
                        type="range" min="0" max="100" 
                        value={settings.voiceVolume} 
                        onChange={(e) => updateSetting('voiceVolume', parseInt(e.target.value))}
                        className="flex-1 h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-600"
                      />
                      <span className="font-black text-sm text-purple-400 w-8">{settings.voiceVolume}%</span>
                    </div>
                  </div>

                  <div className="p-6 bg-purple-600/10 rounded-3xl border border-purple-500/20 flex items-center gap-6 animate-pulse">
                     <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" /></svg>
                     </div>
                     <div className="flex-1">
                        <div className="font-black text-purple-400">تحسين جودة الصوت AI</div>
                        <div className="text-xs text-purple-300 opacity-70">يتم معالجة الصوت باستخدام نماذج عصبية متقدمة</div>
                     </div>
                  </div>
                </div>
              </section>
            )}
            
            {(activeTab === 'security' || activeTab === 'data') && (
              <section className={`p-10 rounded-[3rem] border transition-all glass ${isDark ? 'border-white/5' : 'border-gray-100 shadow-2xl'}`}>
                <h2 className="text-2xl font-black mb-10 pb-6 border-b border-white/5 flex items-center gap-4 text-red-500">الأمان والبيانات الحساسة</h2>
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-black text-lg mb-1">المصادقة الثنائية (2FA)</div>
                      <div className="text-sm text-zinc-500">زيادة أمان حسابك الشخصي</div>
                    </div>
                    <button 
                      onClick={() => updateSetting('twoFactorAuth', !settings.twoFactorAuth)}
                      className={`w-16 h-8 rounded-full transition-all relative ${settings.twoFactorAuth ? 'bg-red-600 shadow-lg shadow-red-500/30' : 'bg-zinc-700'}`}
                    >
                      <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${settings.twoFactorAuth ? 'right-9' : 'right-1'}`}></div>
                    </button>
                  </div>
                  
                  <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row gap-6">
                    <button 
                      onClick={onClearConvs}
                      className="flex-1 px-8 py-5 bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white rounded-[2rem] font-black transition-all shadow-xl shadow-red-600/5 flex items-center justify-center gap-3 border border-red-500/20"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      تدمير سجل المحادثات
                    </button>
                  </div>
                </div>
              </section>
            )}
          </div>

          <div className="space-y-10">
            <section className={`p-10 rounded-[3rem] border transition-all glass ${isDark ? 'border-white/5' : 'border-gray-100 shadow-2xl'} text-center relative overflow-hidden group`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-600/20 transition-all"></div>
              <div className="relative mb-8 group">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-purple-500 rounded-[2.5rem] blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
                <div className="relative w-28 h-28 bg-zinc-900 rounded-[2.5rem] mx-auto flex items-center justify-center text-white text-4xl font-black shadow-2xl rotate-6 group-hover:rotate-0 transition duration-500">ل</div>
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tighter">بروفايل ليث</h3>
              <p className="text-zinc-500 text-sm font-bold mb-10 leading-relaxed px-4">أنت تستخدم أحدث إصدار من تقنية ليث AI المدمجة مع نماذج جوجل العالمية.</p>
              
              <div className="space-y-4">
                <button 
                  onClick={onLogout}
                  className="w-full py-5 bg-zinc-900 dark:bg-white dark:text-zinc-950 text-white rounded-[2rem] font-black hover:bg-red-600 dark:hover:bg-red-600 dark:hover:text-white transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-3"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                  خروج آمن
                </button>
                <div className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.4em]">Auth Hash: 7X-001-LAYTH</div>
              </div>
            </section>
            
            <section className={`p-10 rounded-[3rem] border transition-all ${isDark ? 'bg-gradient-to-br from-blue-600/20 to-zinc-900 border-white/5' : 'bg-gradient-to-br from-blue-600 to-blue-700 text-white'} shadow-2xl`}>
               <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               </div>
               <h4 className="text-xl font-black mb-4">الدعم التقني المميز</h4>
               <p className="text-sm opacity-80 leading-relaxed font-bold mb-8 italic">"نحن هنا لضمان حصولك على أفضل تجربة ذكاء اصطناعي ممكنة باللغة العربية."</p>
               <button className={`w-full py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-3 active:scale-95 ${isDark ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-xl shadow-blue-500/20' : 'bg-white text-blue-600 hover:bg-zinc-100 shadow-xl shadow-black/10'}`}>
                  فتح تذكرة دعم
               </button>
            </section>
          </div>
        </div>

        <footer className="mt-20 text-center pb-20 border-t border-white/5 pt-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
           <div className="flex flex-wrap justify-center gap-10 mb-10">
              {['سياسة الخصوصية', 'شروط الاستخدام', 'التراخيص', 'عن ليث AI'].map(item => (
                <a key={item} href="#" className="text-[10px] font-black text-zinc-500 hover:text-blue-500 transition-colors uppercase tracking-[0.2em]">{item}</a>
              ))}
           </div>
           <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-1 px-4 bg-zinc-800 rounded-full"></div>
              <div className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.6em]">Made with Pride in the Arab World</div>
              <div className="flex gap-2">
                {['🇸🇦', '🇪🇬', '🇯🇴', '🇦🇪', '🇲🇦'].map(flag => <span key={flag} className="text-xl">{flag}</span>)}
              </div>
           </div>
        </footer>
      </div>
    </div>
  );
};

export default SettingsView;
