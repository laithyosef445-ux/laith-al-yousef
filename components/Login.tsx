
import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth with a smooth delay
    setTimeout(() => {
      if (email && password) {
        onLogin();
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-zinc-950">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-blue-400/10 blur-[80px] rounded-full animate-bounce" style={{ animationDuration: '8s' }}></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

      <div className="relative z-10 w-full max-w-md px-6 animate-fade-in">
        <div className="glass p-10 rounded-[2.5rem] shadow-2xl border border-white/10 flex flex-col items-center">
          <div className="relative mb-8 group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            <div className="relative w-20 h-20 bg-zinc-900 rounded-3xl flex items-center justify-center text-white text-4xl font-black shadow-2xl">
              ل
            </div>
          </div>

          <h1 className="text-4xl font-black text-white mb-2 tracking-tighter">ليث AI</h1>
          <p className="text-zinc-400 text-sm mb-10 text-center font-medium">الجيل القادم من الذكاء الاصطناعي بين يديك</p>

          <form onSubmit={handleSubmit} className="w-full space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-1">البريد الإلكتروني</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  className="w-full bg-zinc-900/50 border border-white/5 rounded-2xl px-5 py-4 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-1">كلمة المرور</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  className="w-full bg-zinc-900/50 border border-white/5 rounded-2xl px-5 py-4 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between px-1 mb-4 text-xs font-bold">
              <label className="flex items-center gap-2 text-zinc-400 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 bg-zinc-800 border-white/5 rounded" />
                <span className="group-hover:text-blue-400 transition">تذكرني</span>
              </label>
              <a href="#" className="text-blue-500 hover:text-blue-400 transition">نسيت كلمة السر؟</a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full group relative bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-900/20 transition-all active:scale-[0.98] overflow-hidden"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  <span>جاري الدخول...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <span>تسجيل الدخول</span>
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
              )}
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-zinc-500 font-bold">
            ليس لديك حساب؟ <a href="#" className="text-white hover:text-blue-400 transition underline underline-offset-4">أنشئ حساباً مجانياً</a>
          </div>
        </div>
        
        <div className="mt-10 text-center opacity-30 text-[10px] text-white font-black uppercase tracking-[0.5em]">
          LAYTH AI SYSTEM v3.0
        </div>
      </div>
    </div>
  );
};

export default Login;
