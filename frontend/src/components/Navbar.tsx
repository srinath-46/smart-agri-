"use client";
import Link from "next/link";
import { Leaf, Camera, History, Languages, CloudRain } from "lucide-react";
import { useTranslation } from "react-i18next";
import "@/lib/i18n";

export default function Navbar() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  return (
    <nav className="fixed top-6 left-6 right-6 z-50 glass px-8 py-4 flex items-center justify-between rounded-3xl max-w-7xl mx-auto border-white/40">
      <Link href="/" className="flex items-center gap-3 group">
        <div className="bg-emerald-600 p-2.5 rounded-xl shadow-lg shadow-emerald-200 group-hover:rotate-12 transition-transform duration-300">
          <Leaf className="text-white w-6 h-6" />
        </div>
        <span className="font-black text-2xl tracking-tighter text-slate-900">AgriGuard<span className="text-emerald-600">AI</span></span>
      </Link>

      <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
        <Link href="/" className="hover:text-primary transition-colors">{t('nav.home')}</Link>
        <Link href="/scan" className="hover:text-primary transition-colors flex items-center gap-2">
           <Camera size={18} /> {t('nav.scan')}
        </Link>
        <Link href="/history" className="hover:text-primary transition-colors flex items-center gap-2">
           <History size={18} /> {t('nav.history')}
        </Link>
        <Link href="/climate" className="hover:text-primary transition-colors flex items-center gap-2">
           <CloudRain size={18} /> {t('nav.climate', { defaultValue: 'Climate' })}
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all">
            <Languages size={16} />
            {i18n.language.toUpperCase()}
          </button>
          <div className="absolute right-0 top-full mt-2 w-32 bg-white border border-slate-200 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
            <button onClick={() => changeLanguage('en')} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 rounded-t-xl">English</button>
            <button onClick={() => changeLanguage('ta')} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50">தமிழ்</button>
            <button onClick={() => changeLanguage('hi')} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50">हिन्दी</button>
            <button onClick={() => changeLanguage('te')} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50">తెలుగు</button>
            <button onClick={() => changeLanguage('kn')} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 rounded-b-xl">ಕನ್ನಡ</button>
          </div>
        </div>

        <button className="bg-primary text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg hover:shadow-emerald-200 transition-all active:scale-95">
          {t('nav.getStarted')}
        </button>
      </div>
    </nav>
  );
}
