"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { History as HistoryIcon, Calendar, Leaf, ArrowRight, Search, Filter } from "lucide-react";
import axios from "axios";
import Link from "next/link";

interface ScanRecord {
    _id: string;
    imageUrl: string;
    cropName: string;
    disease: string;
    confidence: number;
    timestamp: string;
}

export default function HistoryPage() {
    const [scans, setScans] = useState<ScanRecord[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/history");
                setScans(res.data);
            } catch (error) {
                console.error("Failed to fetch history", error);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-2">Scan History</h1>
                    <p className="text-slate-600">Track and monitor your crop health over time.</p>
                </div>
                
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search crops..." 
                            className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                        />
                    </div>
                    <button className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-all">
                        <Filter size={20} className="text-slate-600" />
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-64 rounded-[2rem] bg-slate-100 animate-pulse" />
                    ))}
                </div>
            ) : scans.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {scans.map((scan, index) => (
                        <motion.div 
                            key={scan._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="glass rounded-[2rem] overflow-hidden border border-white/50 group"
                        >
                            <div className="relative h-48">
                                <img src={scan.imageUrl} alt={scan.cropName} className="w-full h-full object-cover" />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-emerald-600 shadow-sm">
                                    {(scan.confidence * 100).toFixed(0)}% Match
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-2 text-slate-400 text-xs mb-3">
                                    <Calendar size={14} />
                                    {new Date(scan.timestamp).toLocaleDateString()}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">{scan.cropName}</h3>
                                <p className="text-emerald-600 font-medium text-sm mb-4">{scan.disease}</p>
                                
                                <Link 
                                    href="/scan" 
                                    className="flex items-center justify-between text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors"
                                >
                                    View Detailed Report
                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-24 glass rounded-[3rem] border-dashed border-2 border-slate-300">
                    <HistoryIcon size={48} className="mx-auto text-slate-300 mb-6" />
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">No scans found</h2>
                    <p className="text-slate-500 mb-8 text-lg">Start by scanning your first crop to build your history.</p>
                    <Link href="/scan" className="bg-primary text-white px-8 py-3.5 rounded-xl font-bold hover:shadow-lg transition-all">
                        Scan Now
                    </Link>
                </div>
            )}
        </div>
    );
}
