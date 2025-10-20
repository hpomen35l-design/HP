

import React, { useState, useRef, useEffect } from 'react';
import { askExcelExpert } from '../services/geminiService';
import { AIChatIcon, SendIcon, CloseIcon } from './icons/AIIcons';

interface Message {
    text: string;
    sender: 'user' | 'ai';
}

const AIAssistant: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { text: "أهلاً بك! أنا خبير Excel وجاهز لمساعدتك. كيف يمكنني خدمتك اليوم؟", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatBoxRef = useRef<HTMLDivElement>(null);
    
    const suggestions = ["كيف أستخدم دالة VLOOKUP؟", "ما هي الجداول المحورية؟", "شرح التنسيق الشرطي"];

    useEffect(() => {
        if (chatBoxRef.current) {
            chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async (messageText: string) => {
        if (messageText.trim() === '' || isLoading) return;

        const userMessage: Message = { text: messageText, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const aiResponse = await askExcelExpert(messageText);
            const aiMessage: Message = { text: aiResponse, sender: 'ai' };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            const errorMessage: Message = { text: "حدث خطأ ما. يرجى المحاولة مرة أخرى.", sender: 'ai' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleSend(input);
    };
    
    const handleSuggestionClick = (suggestion: string) => {
        handleSend(suggestion);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-8 right-8 bg-primary hover:bg-primary-dark text-white rounded-full px-5 py-4 shadow-lg z-50 flex items-center space-x-3 rtl:space-x-reverse transition-transform transform hover:scale-105 animate-pulse-custom"
                aria-label="Open AI Assistant"
            >
                <AIChatIcon className="w-8 h-8" />
                <span className="font-bold text-lg hidden sm:inline">مساعد Excel الذكي</span>
            </button>

            {isOpen && (
                <div className="fixed bottom-24 right-8 w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-2xl z-50 flex flex-col h-[70vh] border border-gray-200 dark:border-gray-700">
                    <header className="flex items-center justify-between p-4 bg-primary text-white rounded-t-lg">
                        <div className="flex items-center space-x-3 rtl:space-x-reverse">
                            <div className="relative">
                                <AIChatIcon className="w-8 h-8" />
                                <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-400 ring-2 ring-primary"></span>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">خبير Excel</h3>
                                <p className="text-sm opacity-90">متصل الآن</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white opacity-80 hover:opacity-100">
                            <CloseIcon className="w-6 h-6" />
                        </button>
                    </header>
                    <div ref={chatBoxRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50 dark:bg-gray-900">
                        {messages.map((msg, index) => (
                             <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0"><AIChatIcon className="w-5 h-5"/></div> }
                                <div className={`max-w-xs md:max-w-sm rounded-lg p-3 ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'}`}>
                                    <p className="whitespace-pre-wrap">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        
                        {messages.length === 1 && messages[0].sender === 'ai' && (
                            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 text-center">أو جرب أحد هذه الأسئلة:</p>
                                <div className="flex flex-wrap justify-center gap-2">
                                    {suggestions.map((s, i) => (
                                        <button 
                                            key={i} 
                                            onClick={() => handleSuggestionClick(s)}
                                            className="bg-primary-light dark:bg-gray-700 text-primary dark:text-gray-200 text-sm px-3 py-1 rounded-full hover:bg-primary/20 dark:hover:bg-gray-600 transition-colors"
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {isLoading && (
                            <div className="flex items-end gap-2 justify-start">
                                 <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0"><AIChatIcon className="w-5 h-5"/></div>
                                <div className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg p-3 rounded-bl-none">
                                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                       <span className="typing-dot"></span>
                                       <span className="typing-dot" style={{ animationDelay: '0.2s' }}></span>
                                       <span className="typing-dot" style={{ animationDelay: '0.4s' }}></span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <form onSubmit={handleFormSubmit} className="p-4 border-t border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-b-lg">
                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="اكتب سؤالك هنا..."
                                className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-primary focus:outline-none"
                                disabled={isLoading}
                            />
                            <button type="submit" disabled={isLoading || input.trim() === ''} className="bg-primary text-white p-3 rounded-lg hover:bg-primary-dark disabled:bg-gray-400 dark:disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors">
                                <SendIcon className="w-6 h-6" />
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
};

export default AIAssistant;