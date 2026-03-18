"use client";
import { motion } from "framer-motion";
import { CheckCircle2, Info, Sprout, ShieldAlert } from "lucide-react";
import { useTranslation } from "react-i18next";
import "@/lib/i18n";

interface ScanResult {
    imageUrl: string;
    cropName: string;
    disease: string;
    confidence: number;
    explanation: string;
    treatment: string;
    prevention: string;
}

export default function ResultCard({ result, onReset }: { result: ScanResult, onReset: () => void }) {
    const { t } = useTranslation();
    const confidencePercent = (result.confidence * 100).toFixed(1);

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-4xl mx-auto"
        >
            <div className="glass rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/50">
                <div className="grid md:grid-cols-2">
                    {/* Image Section */}
                    <div className="relative h-64 md:h-full min-h-[400px]">
                        <img 
                            src={result.imageUrl} 
                            alt="Scanned Lab"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                            <div>
                                <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-bold mb-2 inline-block">
                                    {confidencePercent}% {t('result.confidence')}
                                </span>
                                <h2 className="text-3xl font-bold text-white">{result.cropName}</h2>
                                <p className="text-emerald-100 text-lg">{result.disease}</p>
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 md:p-10 space-y-8">
                        <div>
                            <div className="flex items-center gap-2 text-emerald-600 mb-3">
                                <Info size={20} />
                                <span className="font-bold uppercase tracking-wider text-sm">Diagnosis</span>
                            </div>
                            <p className="text-slate-700 leading-relaxed font-medium">
                                {result.explanation}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                            <div className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100">
                                <div className="flex items-center gap-2 text-emerald-700 mb-2">
                                    <CheckCircle2 size={18} />
                                    <span className="font-bold">{t('result.treatment')}</span>
                                </div>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    {result.treatment}
                                </p>
                            </div>

                            <div className="bg-amber-50/50 p-6 rounded-3xl border border-amber-100">
                                <div className="flex items-center gap-2 text-amber-700 mb-2">
                                    <ShieldAlert size={18} />
                                    <span className="font-bold">{t('result.prevention')}</span>
                                </div>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    {result.prevention}
                                </p>
                            </div>
                        </div>

                        <button 
                            onClick={onReset}
                            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                        >
                            <Sprout size={20} />
                            {t('result.scanAnother')}
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
