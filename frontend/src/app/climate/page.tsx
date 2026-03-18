"use client";
import ClimateDashboard from "@/components/ClimateDashboard";
import { useTranslation } from "react-i18next";
import "@/lib/i18n";

export default function ClimatePage() {
    const { t } = useTranslation();

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">{t('climate.title')}</h1>
                <p className="text-slate-600">{t('climate.subtitle')}</p>
            </div>
            
            <ClimateDashboard />
        </div>
    );
}
