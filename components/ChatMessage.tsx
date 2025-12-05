import React from 'react';
import { Message, Sender } from '../types';
import { PromoCard } from './PromoCard';
import { Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.USER;

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[90%] md:max-w-[80%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shadow-md ${
            isUser ? 'bg-indigo-600' : 'bg-emerald-600'
        }`}>
            {isUser ? <User size={18} className="text-white" /> : <Bot size={18} className="text-white" />}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-2">
            <div className={`px-4 py-3 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed ${
              isUser 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none'
            }`}>
              {message.isThinking ? (
                 <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                 </div>
              ) : (
                <div className="prose prose-invert max-w-none">
                     <ReactMarkdown>{message.text}</ReactMarkdown>
                </div>
              )}
            </div>

            {/* Render Promos if available */}
            {message.relatedPromos && message.relatedPromos.length > 0 && (
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {message.relatedPromos.map(promo => (
                        <PromoCard key={promo.id} promo={promo} />
                    ))}
                </div>
            )}
            
            <span className={`text-[10px] text-slate-500 mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
                {new Date(message.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </span>
        </div>
      </div>
    </div>
  );
};