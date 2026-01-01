
import React, { useState } from 'react';
import { generateImageWithGemini } from '../services/geminiService';
import { AppSettings } from '../types';

interface ImageAreaProps {
  settings: AppSettings;
}

const ImageArea: React.FC<ImageAreaProps> = ({ settings }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<{ url: string; prompt: string }[]>([]);
  const isDark = settings.theme === 'dark';

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const imageUrl = await generateImageWithGemini(prompt);
      setGeneratedImages([{ url: imageUrl, prompt }, ...generatedImages]);
      setPrompt('');
    } catch (error) {
      alert("عذراً، لم نتمكن من توليد الصورة المطلوبة. يرجى تجربة وصف آخر.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`flex flex-col h-full ${isDark ? 'bg-zinc-800' : 'bg-gray-50/50'}`}>
      <div className="flex-1 overflow-y-auto p-4 sm:p-12 lg:p-20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center animate-fade-in">
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4">مولد الصور الذكي</span>
            <h2 className={`text-4xl sm:text-5xl font-black mb-6 tracking-tight ${isDark ? 'text-white' : 'text-gray-800'}`}>حوّل خيالك إلى حقيقة</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">اكتب وصفاً تفصيلياً لما يدور في ذهنك، وسيقوم "ليث" برسمه لك بدقة مذهلة.</p>
          </div>

          <div className="sticky top-0 z-20 mb-20">
             <form onSubmit={handleGenerate} className={`max-w-3xl mx-auto flex flex-col sm:flex-row gap-4 p-3 border rounded-[2rem] shadow-2xl ${isDark ? 'bg-zinc-900 border-zinc-700 shadow-zinc-900/50' : 'bg-white/80 backdrop-blur-xl border-gray-100 shadow-blue-100/50'}`}>
                <div className="flex-1 flex items-center px-4">
                   <input
                    type="text"
                    className={`w-full bg-transparent py-4 placeholder-gray-400 focus:outline-none text-lg font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}
                    placeholder="رائد فضاء يركب خيلاً على سطح القمر..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    disabled={isLoading}
                   />
                </div>
                <button
                  type="submit"
                  disabled={isLoading || !prompt.trim()}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 text-white font-black px-10 py-4 rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                  )}
                  توليد
                </button>
             </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {isLoading && (
              <div className={`${isDark ? 'bg-zinc-900 border-zinc-700' : 'bg-white border-gray-100'} aspect-square rounded-[2rem] shadow-xl flex flex-col items-center justify-center p-12 text-center animate-pulse`}>
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-6"></div>
                <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>لحظات قليلة...</h3>
              </div>
            )}
            {generatedImages.map((img, idx) => (
              <div key={idx} className={`group relative rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border ${isDark ? 'bg-zinc-900 border-zinc-700' : 'bg-white border-gray-100'}`}>
                <div className="aspect-square relative overflow-hidden">
                  <img src={img.url} alt={img.prompt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                    <button 
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = img.url;
                        link.download = `layth-art-${Date.now()}.png`;
                        link.click();
                      }}
                      className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold transition-all text-sm flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                      تحميل
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <p className={`text-xs leading-relaxed italic line-clamp-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>"{img.prompt}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageArea;
