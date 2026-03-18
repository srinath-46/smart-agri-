"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Upload, Loader2, Leaf, Image as ImageIcon, AlertCircle, Scan as ScanIcon, Cpu, Database, Activity, ArrowRight } from "lucide-react";
import axios from "axios";
import ResultCard from "@/components/ResultCard";
import { useTranslation } from "react-i18next";
import "@/lib/i18n";

export default function ScanPage() {
    const { t, i18n } = useTranslation();
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
    const [result, setResult] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const logs = [
        "Initializing neural network...",
        "Capturing leaf biometric data...",
        "Normalizing color histograms...",
        "Extracting pattern features...",
        "Consulting Groq Vision models...",
        "Cross-referencing disease database...",
        "Generating diagnostic report..."
    ];

    useEffect(() => {
        if (loading) {
            setTerminalLogs([]);
            let i = 0;
            const interval = setInterval(() => {
                if (i < logs.length) {
                    setTerminalLogs(prev => [...prev, `> ${logs[i]}`]);
                    i++;
                } else {
                    clearInterval(interval);
                }
            }, 800);
            return () => clearInterval(interval);
        }
    }, [loading]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setResult(null);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setLoading(true);

        const formData = new FormData();
        formData.append("image", file);
        formData.append("language", i18n.language);

        try {
            const res = await axios.post("http://localhost:5000/api/scan", formData);
            // Artificial delay for terminal effect
            setTimeout(() => {
                setResult(res.data);
                setLoading(false);
            }, 5000);
        } catch (error) {
            console.error("Upload failed", error);
            alert("Scanning failed. Please try again.");
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-20 min-h-screen">
            <div className="text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-xs font-black tracking-widest text-emerald-600 uppercase glass rounded-full"
                >
                    <ScanIcon size={14} />
                    AI Diagnostic Terminal
                </motion.div>
                <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
                    {t('scan.upload')}
                </h1>
                <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
                    {t('hero.subtitle')}
                </p>
            </div>

            <AnimatePresence mode="wait">
                {!result ? (
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="max-w-4xl mx-auto"
                    >
                        <div className={`relative glass-card rounded-[3rem] p-4 md:p-8 transition-all overflow-hidden border-white/80`}>
                            <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                ref={fileInputRef}
                                onChange={handleFileChange}
                            />

                            {loading ? (
                                <div className="grid md:grid-cols-2 gap-12 p-8">
                                    <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                                        <img src={preview!} className="w-full h-full object-cover" alt="Processing" />
                                        {/* Scanning Beam */}
                                        <motion.div 
                                            initial={{ top: "-10%" }}
                                            animate={{ top: "110%" }}
                                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                            className="absolute left-0 right-0 h-1 bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.8)] z-20"
                                        />
                                        <div className="absolute inset-0 bg-emerald-500/20 mix-blend-overlay animate-pulse" />
                                    </div>
                                    <div className="dark-glass rounded-[2rem] p-8 font-mono text-sm overflow-hidden flex flex-col">
                                        <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                                            <div className="flex gap-1.5">
                                                <div className="w-3 h-3 rounded-full bg-rose-500" />
                                                <div className="w-3 h-3 rounded-full bg-amber-500" />
                                                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                                            </div>
                                            <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest">Diagnostic Console</span>
                                        </div>
                                        <div className="flex-1 space-y-3">
                                            {terminalLogs.map((log, i) => (
                                                <motion.p 
                                                    key={i}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    className="text-emerald-400"
                                                >
                                                    {log}
                                                </motion.p>
                                            ))}
                                            <div className="text-white inline-flex items-center gap-2">
                                                <Loader2 className="w-3 h-3 animate-spin" />
                                                <span className="animate-pulse">_</span>
                                            </div>
                                        </div>
                                        <div className="mt-6 flex justify-between items-center text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                                            <div className="flex items-center gap-2">
                                                <Cpu size={12} /> CNN v4.2
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Database size={12} /> DB: 12.4k
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : preview ? (
                                <div className="p-8 text-center">
                                    <div className="relative w-80 h-80 mx-auto rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white mb-10 group">
                                        <img src={preview} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Preview" />
                                        <button 
                                            onClick={() => { setFile(null); setPreview(null); }}
                                            className="absolute top-4 right-4 glass p-3 rounded-2xl shadow-xl hover:bg-rose-50 hover:text-rose-600 transition-all text-slate-400"
                                        >
                                            <AlertCircle size={24} />
                                        </button>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                                            <span className="text-white text-xs font-black uppercase tracking-widest">Ready for Diagnosis</span>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={handleUpload}
                                        className="inline-flex group bg-slate-900 text-white px-12 py-5 rounded-[2rem] font-black text-lg gap-4 items-center hover:bg-emerald-600 hover:shadow-[0_20px_40px_rgba(5,150,105,0.3)] transition-all active:scale-95"
                                    >
                                        <Activity className="animate-pulse" />
                                        {t('nav.scan')}
                                        <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            ) : (
                                <div 
                                    onClick={() => fileInputRef.current?.click()}
                                    className="border-4 border-dashed border-slate-200 rounded-[2.5rem] p-20 text-center cursor-pointer hover:border-emerald-400 hover:bg-emerald-50/20 transition-all group"
                                >
                                    <div className="w-24 h-24 bg-slate-50 text-slate-400 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                                        <Upload size={48} />
                                    </div>
                                    <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">{t('scan.upload')}</h3>
                                    <p className="text-slate-500 mb-10 font-medium text-lg max-w-sm mx-auto">{t('scan.dropzone')}</p>
                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <div className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-emerald-200 group-hover:translate-y-[-2px] transition-transform">
                                            <ImageIcon size={20} />
                                            {t('scan.upload')}
                                        </div>
                                        <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3">
                                            <Camera size={20} />
                                            {t('scan.takePhoto')}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ) : (
                    <div className="max-w-4xl mx-auto">
                        <ResultCard result={result} onReset={() => { setResult(null); setFile(null); setPreview(null); }} />
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
