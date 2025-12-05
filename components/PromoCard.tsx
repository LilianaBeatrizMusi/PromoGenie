import React, { useState } from 'react';
import { Promo } from '../types';
import { Copy, Check, Clock, Tag } from 'lucide-react';

interface PromoCardProps {
  promo: Promo;
}

export const PromoCard: React.FC<PromoCardProps> = ({ promo }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(promo.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group overflow-hidden rounded-xl border border-slate-700 bg-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Decorative colored top bar */}
      <div className={`h-2 w-full ${promo.color}`} />
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-700 text-slate-300 border border-slate-600`}>
               <Tag size={12} className="mr-1" /> {promo.category}
            </span>
            <div className="flex items-center text-xs text-slate-400">
                <Clock size={12} className="mr-1" />
                <span>Exp: {promo.expiry}</span>
            </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-1 leading-tight">{promo.title}</h3>
        <p className="text-sm text-slate-400 mb-4 min-h-[40px]">{promo.description}</p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
             <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Discount</span>
             <span className={`text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400`}>
                {promo.discount}
             </span>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-mono text-sm border border-slate-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-slate-500"
            title="Copy Code"
          >
            <span className="tracking-wider">{promo.code}</span>
            {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          </button>
        </div>
      </div>
      
      {/* Glossy overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </div>
  );
};