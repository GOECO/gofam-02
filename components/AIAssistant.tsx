import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const initialMessages: Message[] = [
  {
    id: 'm1',
    sender: 'assistant',
    text: 'Xin chào! Tôi là GOFAM Agronomist AI. Bạn cần hỗ trợ gì về kỹ thuật canh tác, dinh dưỡng thủy canh, kiểm soát sâu bệnh sinh học hay điều hòa vi khí hậu nhà màng?',
    timestamp: '10:00 AM'
  }
];

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || loading) return;

    const userText = inputValue;
    const userMsg: Message = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setLoading(true);

    try {
      const reply = await geminiService.askAgricultureAssistant(userText);
      const botMsg: Message = {
        id: `b_${Date.now()}`,
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const sampleQuestions = [
    'How to balance EC and pH for strawberries in fruiting stage?',
    'What bio-fungicide is best for powdery mildew on tomatoes?',
    'Optimal VPD range for greenhouse bell peppers?'
  ];

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-140px)] flex flex-col space-y-4">
      {/* Header */}
      <div className="flex items-center space-x-3 pb-3 border-b border-black/5 dark:border-white/10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-dark to-primary flex items-center justify-center text-black shadow-glow">
          <span className="material-symbols-outlined text-2xl fill-1">smart_toy</span>
        </div>
        <div>
          <h1 className="text-xl font-bold font-display text-slate-900 dark:text-white">
            GOFAM AI Agronomist
          </h1>
          <p className="text-xs text-emerald-600 dark:text-primary font-medium">
            Online • Gemini Multimodal Precision Agriculture Engine
          </p>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 p-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-primary text-black font-medium rounded-tr-none shadow-sm'
                  : 'bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 text-slate-800 dark:text-slate-200 rounded-tl-none shadow-sm'
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.text}</p>
              <span className="block text-[10px] mt-1.5 opacity-60 text-right">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-4 rounded-tl-none flex items-center space-x-2 text-xs text-slate-500">
              <span className="material-symbols-outlined animate-spin text-base text-primary">
                progress_activity
              </span>
              <span>Agronomist analyzing crop telemetry...</span>
            </div>
          </div>
        )}
      </div>

      {/* Suggested chips */}
      <div className="flex flex-wrap gap-2 pt-2">
        {sampleQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => {
              setInputValue(q);
            }}
            className="text-[11px] bg-black/5 dark:bg-white/5 hover:bg-primary/20 hover:text-emerald-900 dark:hover:text-primary border border-black/5 dark:border-white/10 px-3 py-1 rounded-full transition-all text-slate-600 dark:text-slate-300"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input bar */}
      <form onSubmit={handleSend} className="flex items-center space-x-2 pt-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask about crop health, irrigation, nutrient solution or greenhouse climate..."
          className="flex-1 bg-surface-light dark:bg-surface-dark border border-black/10 dark:border-white/10 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-primary shadow-sm"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || loading}
          className="w-12 h-12 rounded-2xl bg-primary hover:bg-primary-dark disabled:opacity-50 text-black font-bold flex items-center justify-center shadow-glow transition-all"
        >
          <span className="material-symbols-outlined text-xl">send</span>
        </button>
      </form>
    </div>
  );
};

export default AIAssistant;
