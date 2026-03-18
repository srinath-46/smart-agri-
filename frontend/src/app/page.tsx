"use client";
import { Leaf, ShieldCheck, Zap, ArrowRight, MousePointerClick, BarChart3, CloudSun } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import "@/lib/i18n";

export default function Home() {
  const { t } = useTranslation();
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 1.1]);

  return (
    <div className="relative bg-white font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          {/* Enhanced readability overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 z-10" />
          <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px] z-5" />
          
          <Image 
            src="/images/hero.png" 
            alt="Agriculture Field" 
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="drop-shadow-[0_2px_15px_rgba(255,255,255,0.8)]"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-black tracking-widest text-emerald-800 uppercase glass rounded-full animate-pulse-soft border-white/60">
              <span className="w-2 h-2 bg-emerald-600 rounded-full" />
              {t('hero.badge')}
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.9] text-shadow-glow">
              {t('hero.title', { defaultValue: 'Protect Your Crops' })} <br />
              <span className="gradient-text drop-shadow-sm">{t('hero.title2')}</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-900 mb-12 max-w-3xl mx-auto leading-relaxed font-bold text-shadow-glow">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/scan" className="group relative bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg flex items-center gap-3 transition-all hover:bg-emerald-600 hover:shadow-[0_20px_40px_rgba(5,150,105,0.3)] hover:-translate-y-1 active:scale-95 overflow-hidden">
                <span className="relative z-10">{t('hero.startScanning')}</span>
                <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link href="/history" className="glass py-5 px-10 rounded-2xl font-bold text-lg text-slate-900 hover:bg-white/80 transition-all border-white/50 shadow-sm hover:shadow-md">
                {t('hero.viewHistory')}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-20 right-10 hidden xl:block"
        >
          <div className="glass-card p-6 rounded-3xl border-emerald-500/20 max-w-[240px]">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-emerald-500 p-2 rounded-xl">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-slate-900">Live Protection</span>
            </div>
            <p className="text-xs text-slate-600 font-medium">Monitoring 2,400+ hectares of farmland via satellite AI.</p>
          </div>
        </motion.div>
      </section>

      {/* Modern Features Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 tracking-tight">
                Advanced AI at your <br />
                <span className="text-emerald-600">Fingertips</span>
              </h2>
              <div className="space-y-10">
                <FeatureItem 
                  icon={<Zap className="text-orange-500" />}
                  title={t('features.title1')}
                  description={t('features.desc1')}
                />
                <FeatureItem 
                  icon={<ShieldCheck className="text-emerald-500" />}
                  title={t('features.title2')}
                  description={t('features.desc2')}
                />
                <FeatureItem 
                  icon={<BarChart3 className="text-indigo-500" />}
                  title={t('features.title3')}
                  description={t('features.desc3')}
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square perspective-1000 hidden lg:block"
            >
              <div className="absolute inset-0 bg-emerald-500/10 rounded-[4rem] rotate-6 scale-95" />
              <div className="absolute inset-0 bg-slate-100 rounded-[4rem] -rotate-3 scale-105 shadow-xl" />
              <div className="relative h-full w-full bg-white rounded-[4rem] shadow-2xl overflow-hidden rotate-y-12 transition-transform hover:rotate-y-0 duration-700 border border-slate-100 p-8 flex flex-col items-center justify-center">
                <Image 
                  src="/images/ai-diagnosis.png" 
                  alt="AI Analysis" 
                  width={400} 
                  height={400}
                  className="animate-float" 
                />
                <div className="mt-8 text-center">
                  <span className="text-emerald-600 font-bold text-sm tracking-widest uppercase mb-2 block">Powered by CNN</span>
                  <h3 className="text-2xl font-black text-slate-900">Neural Network Sync</h3>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Steps */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6">How it Works</h2>
            <p className="text-slate-400 text-xl font-medium max-w-2xl mx-auto">Get expert-level disease diagnosis in three simple steps.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <StepCard 
              num="01"
              icon={<MousePointerClick className="w-8 h-8" />}
              title="Upload Photo"
              desc="Snap or upload a clear photo of the affected plant leaf."
            />
            <StepCard 
              num="02"
              icon={<Zap className="w-8 h-8" />}
              title="AI Analysis"
              desc="Our server-side AI analyzes the image for disease markers."
            />
            <StepCard 
              num="03"
              icon={<CloudSun className="w-8 h-8" />}
              title="Get Report"
              desc="Receive detailed treatment plans and environmental advice."
            />
          </div>
        </div>
      </section>

      {/* Footer-ish CTA */}
      <section className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-emerald-600 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-emerald-200">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight relative z-10">Ready to save <br /> your crops?</h2>
            <Link href="/scan" className="relative z-10 inline-flex bg-white text-emerald-900 px-12 py-6 rounded-3xl font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-xl">
              Get Started for Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex gap-6 group">
      <div className="flex-shrink-0 w-16 h-16 bg-white rounded-[1.5rem] shadow-lg shadow-slate-100 flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-6 duration-300">
        {icon}
      </div>
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 leading-relaxed font-medium">{description}</p>
      </div>
    </div>
  );
}

function StepCard({ num, icon, title, desc }: { num: string, icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-10 dark-glass rounded-[2.5rem] border-white/5 relative group hover:border-emerald-500/30 transition-colors"
    >
      <span className="absolute top-6 right-10 text-5xl font-black text-white/10 group-hover:text-emerald-500/20 transition-colors">{num}</span>
      <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-8 text-emerald-400 group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-slate-400 font-medium leading-relaxed">{desc}</p>
    </motion.div>
  );
}
