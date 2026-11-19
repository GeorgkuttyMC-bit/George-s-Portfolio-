import React, { useState } from 'react';
import { Download, Loader2, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { generatePortfolioPDF } from '../utils/generatePortfolioPDF';

export default function DownloadPDF() {
  const { language, t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'generating' | 'done'>('idle');

  const handleDownload = () => {
    if (status === 'generating') return;
    setStatus('generating');

    // Allow React to paint the loading state before synchronous PDF creation
    window.setTimeout(() => {
      try {
        generatePortfolioPDF(language);
        setStatus('done');
        window.setTimeout(() => setStatus('idle'), 2400);
      } catch (err) {
        console.error('Failed to generate portfolio PDF:', err);
        setStatus('idle');
      }
    }, 60);
  };

  const label =
    status === 'generating'
      ? t('pdf.generating')
      : status === 'done'
        ? t('pdf.downloaded')
        : t('pdf.download');

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      onClick={handleDownload}
      disabled={status === 'generating'}
      aria-label={label}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-blue-600 hover:bg-blue-500 disabled:opacity-80 disabled:cursor-wait text-white font-medium shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)] hover:shadow-[0_0_25px_-5px_rgba(37,99,235,0.7)] transition-all border border-blue-400/30 print:hidden whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
    >
      {status === 'generating' ? (
        <Loader2 className="w-5 h-5 animate-spin shrink-0" />
      ) : status === 'done' ? (
        <Check className="w-5 h-5 shrink-0" />
      ) : (
        <Download className="w-5 h-5 shrink-0" />
      )}
      <span className="hidden sm:inline tracking-wide text-sm">{label}</span>
    </motion.button>
  );
}
