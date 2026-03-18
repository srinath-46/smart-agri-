"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Thermometer, Droplets, CloudRain, Wind, AlertTriangle, BarChart3 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import "@/lib/i18n";

export default function ClimateDashboard() {
    const { t } = useTranslation();
    const [current, setCurrent] = useState<any>(null);
    const [weekly, setWeekly] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [curRes, weekRes] = await Promise.all([
                    fetch('http://localhost:5000/api/climate/current'),
                    fetch('http://localhost:5000/api/climate/weekly')
                ]);
                setCurrent(await curRes.json());
                setWeekly(await weekRes.json());
            } catch (err) {
                console.error('Failed to fetch climate data');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
        </div>
    );

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
        >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 pb-10">
                <div>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">{t('climate.title')}</h2>
                    <p className="text-slate-500 font-medium mt-2">{t('climate.subtitle')}</p>
                </div>
                <div className="flex items-center gap-3 glass-card px-5 py-3 rounded-2xl border-emerald-500/20">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-sm font-bold text-slate-700 uppercase tracking-widest">Live: {current?.location || 'Coimbatore'}</span>
                </div>
            </div>

            {/* Current Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                    label={t('climate.temp')} 
                    value={`${current?.temperature?.toFixed(1) || '--'}°C`}
                    icon={<Thermometer className="w-6 h-6" />}
                    subtext={t('climate.dailyAvg')}
                    theme="rose"
                />
                <StatCard 
                    label={t('climate.humidity')} 
                    value={`${current?.humidity?.toFixed(0) || '--'}%`}
                    icon={<Droplets className="w-6 h-6" />}
                    subtext={t('climate.relHum')}
                    theme="blue"
                />
                <StatCard 
                    label={t('climate.rainfall')} 
                    value={`${current?.rainfall?.toFixed(1) || '0.0'} mm`}
                    icon={<CloudRain className="w-6 h-6" />}
                    subtext={t('climate.totalPrecip')}
                    theme="indigo"
                />
                <StatCard 
                    label={t('climate.windSpeed')} 
                    value={`${current?.wind_speed?.toFixed(1) || '--'} km/h`}
                    icon={<Wind className="w-6 h-6" />}
                    subtext={t('climate.avgSpeed')}
                    theme="emerald"
                />
            </div>

            {/* Weekly Trend & Risk */}
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card rounded-[2.5rem] p-10 border-white/60">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                            <BarChart3 className="text-emerald-600" />
                            {t('climate.trend')}
                        </h3>
                        <span className="text-xs font-bold bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase tracking-tighter">Last 7 Days</span>
                    </div>
                    <p className="text-slate-600 font-medium mb-10 leading-relaxed max-w-lg">
                        {t('climate.weeklyDesc', { location: weekly?.location || 'your area' })}
                    </p>
                    
                    <div className="grid grid-cols-7 gap-4 h-48 items-end px-4">
                        {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                            <motion.div 
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                transition={{ delay: i * 0.1, duration: 0.8 }}
                                className="bg-gradient-to-t from-emerald-500 to-teal-400 rounded-xl w-full relative group"
                            >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {h}%
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="glass-card rounded-[2.5rem] p-10 border-white/60 flex flex-col items-center justify-center text-center relative overflow-hidden group">
                    <div className={`absolute inset-0 opacity-5 transition-opacity group-hover:opacity-10 ${
                        weekly?.disease_risk_level === 'High' ? 'bg-rose-500' : 
                        weekly?.disease_risk_level === 'Moderate' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} />
                    
                    <AlertTriangle className={`w-20 h-20 mb-8 animate-float ${
                        weekly?.disease_risk_level === 'High' ? 'text-rose-500' : 
                        weekly?.disease_risk_level === 'Moderate' ? 'text-amber-500' : 'text-emerald-500'
                    }`} />
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">{t('climate.risk')}</h3>
                    <h4 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">{t(`climate.${weekly?.disease_risk_level?.toLowerCase() || 'low'}`)}</h4>
                    <p className="text-slate-600 font-medium leading-relaxed px-4">
                        {weekly?.disease_risk_level === 'Low' ? t('climate.idealConditions') : t('climate.conduciveConditions')}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

function StatCard({ label, value, icon, subtext, theme }: { label: string, value: string, icon: React.ReactNode, subtext: string, theme: 'rose' | 'blue' | 'indigo' | 'emerald' }) {
    const themeColors = {
        rose: 'bg-rose-50 text-rose-600 border-rose-100',
        blue: 'bg-blue-50 text-blue-600 border-blue-100',
        indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
        emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    };

    return (
        <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-[2rem] border-white/60 group overflow-hidden relative"
        >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm border transition-transform group-hover:scale-110 duration-300 ${themeColors[theme]}`}>
                {icon}
            </div>
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{label}</h3>
            <div className="text-3xl font-black text-slate-900 mb-2 tracking-tighter">{value}</div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{subtext}</p>
        </motion.div>
    );
}
