import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Menu, ArrowDown } from 'lucide-react';
import { GeminiService } from './services/geminiService';
import { ChatMessage } from './components/ChatMessage';
import { Message, Sender } from './types';
import { APP_NAME } from './constants';

// Initialize service outside component to persist chat session
const geminiService = new GeminiService();

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
        id: 'welcome',
        sender: Sender.AGENT,
        text: `Hi! I'm ${APP_NAME}, your personal deals assistant. Ask me about active promos, discount codes, or offers! \n\nTry asking: \n* "Any pizza deals?" \n* "Discounts for new users?"`,
        timestamp: Date.now()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMsgId = Date.now().toString();
    const userMessage: Message = {
      id: userMsgId,
      sender: Sender.USER,
      text: inputText,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Add a temporary thinking message
      const thinkingMsgId = 'thinking-' + Date.now();
      setMessages(prev => [...prev, {
          id: thinkingMsgId,
          sender: Sender.AGENT,
          text: '',
          timestamp: Date.now(),
          isThinking: true
      }]);

      const response = await geminiService.sendMessage(userMessage.text);

      // Remove thinking message and add real response
      setMessages(prev => {
        const filtered = prev.filter(m => m.id !== thinkingMsgId);
        return [...filtered, {
            id: Date.now().toString(),
            sender: Sender.AGENT,
            text: response.text,
            timestamp: Date.now(),
            relatedPromos: response.promos
        }];
      });

    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => prev.filter(m => !m.isThinking)); // Remove thinking bubble on error
    } finally {
      setIsLoading(false);
    }
  };

  // Quick prompt helper
  const sendQuickPrompt = (text: string) => {
      setInputText(text);
      // Optional: Auto submit? Let's just fill it for now to let user confirm.
      // Or we can just call the handler directly. Let's direct call.
      // But we need to update state first, which is async. 
      // Better to just set input and let them click send, OR refactor handler.
      // Simplest: setInputText(text) and focus.
  };

  return (
    <div className="flex h-screen w-full flex-col bg-slate-900 text-slate-100 overflow-hidden relative">
        
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-900/20 rounded-full blur-[100px]"></div>
      </div>

      {/* Header */}
      <header className="z-10 flex items-center justify-between px-6 py-4 glass-panel border-b border-white/5 sticky top-0">
        <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2 rounded-lg shadow-lg">
                <Sparkles size={20} className="text-white" />
            </div>
            <div>
                <h1 className="text-xl font-bold tracking-tight text-white">{APP_NAME}</h1>
                <p className="text-xs text-slate-400">AI-Powered Deal Finder</p>
            </div>
        </div>
        <button className="p-2 text-slate-400 hover:text-white transition-colors">
            <Menu size={24} />
        </button>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-y-auto px-4 py-6 md:px-6 z-10 scroll-smooth">
        <div className="max-w-3xl mx-auto flex flex-col min-h-full justify-end">
            
            {/* Empty State / Intro */}
            {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center flex-1 text-center py-10 opacity-50">
                    <Sparkles size={48} className="text-slate-600 mb-4" />
                    <h2 className="text-2xl font-bold text-slate-500">How can I help you save?</h2>
                </div>
            )}

            {messages.map(msg => (
                <ChatMessage key={msg.id} message={msg} />
            ))}
            
            <div ref={messagesEndRef} className="h-4" />
        </div>
      </main>

      {/* Input Area */}
      <footer className="z-20 p-4 pb-6 md:p-6 glass-panel border-t border-white/5">
        <div className="max-w-3xl mx-auto">
            
            {/* Quick Prompts (only show if few messages) */}
            {messages.length < 3 && (
                <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
                    {['🍔 Food Deals', '💻 Tech Offers', '✈️ Travel Savings'].map(p => (
                        <button 
                            key={p}
                            onClick={() => sendQuickPrompt(`Any active ${p.split(' ')[1].toLowerCase()} promos?`)}
                            className="whitespace-nowrap px-4 py-2 rounded-full bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs md:text-sm text-slate-300 transition-colors"
                        >
                            {p}
                        </button>
                    ))}
                </div>
            )}

            <form onSubmit={handleSendMessage} className="relative flex items-center gap-2">
                <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Search for promos (e.g. 'Pizza', 'Free Shipping')..."
                    className="flex-1 bg-slate-800/80 text-white placeholder-slate-500 border border-slate-700 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all shadow-inner"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={!inputText.trim() || isLoading}
                    className={`p-4 rounded-xl transition-all duration-200 shadow-lg ${
                        !inputText.trim() || isLoading 
                        ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                        : 'bg-emerald-600 text-white hover:bg-emerald-500 hover:shadow-emerald-500/20 active:scale-95'
                    }`}
                >
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <Send size={20} />
                    )}
                </button>
            </form>
            <div className="text-center mt-2">
                <p className="text-[10px] text-slate-600">
                    AI can make mistakes. Please verify promo codes before use.
                </p>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;