import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, User, Sparkles, Loader2 } from 'lucide-react';
import axios from 'axios';
import API_URL from '../config';

/**
 * @component AIAgent
 * @description Sección de orientación interactiva con un agente de IA para ayudar al usuario en su compra.
 */
const AIAgent = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "¡Hola! Soy tu asistente de moda personal. ¿En qué puedo ayudarte hoy?", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!input.trim() || isTyping) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        
        // Agregar mensaje del usuario localmente primero para UX rápida
        const newHistory = [...messages, userMsg];
        setMessages(newHistory);
        
        setInput('');
        
        // Realizar la llamada a la API con este nuevo historial de forma asíncrona
        fetchAIResponse(newHistory);
    };

    const fetchAIResponse = async (historyToSend) => {
        setIsTyping(true);
        try {
            const response = await axios.post(`${API_URL}/api/ai/chat`, { messages: historyToSend });
            const aiMsg = {
                id: Date.now() + 1,
                text: response.data.text,
                sender: 'ai',
                recommendations: response.data.recommendations
            };
            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            console.error('Error al contactar con la IA:', error);
            const errorMsg = {
                id: Date.now() + 1,
                text: "Lo siento, tuve un pequeño problema técnico al comunicarme. ¿Podrías intentar nuevamente?",
                sender: 'ai'
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="container mx-auto px-6 py-12 max-w-4xl">
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 text-primary mb-4">
                    <Bot size={40} />
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Orientación Inteligente</h1>
                <p className="text-gray-500 text-lg text-balance">Nuestro Agente de IA está aquí para ayudarte a encontrar el outfit perfecto.</p>
            </div>

            <div className="card h-[600px] flex flex-col bg-slate-50 border-none shadow-2xl">
                {/* Chat Header */}
                <div className="p-4 bg-primary text-white flex items-center gap-3">
                    <Sparkles size={20} />
                    <span className="font-semibold">Chat de Estilo IA</span>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    <AnimatePresence initial={false}>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[85%] p-4 rounded-2xl flex items-start gap-3 shadow-sm ${msg.sender === 'user'
                                        ? 'bg-primary text-white rounded-tr-none'
                                        : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                                    }`}>
                                    {msg.sender === 'ai' && <Bot size={18} className="mt-1 flex-shrink-0 text-primary" />}
                                    <div>
                                        <p className="text-sm leading-relaxed">{msg.text}</p>
                                        {msg.recommendations && msg.recommendations.length > 0 && (
                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {msg.recommendations.map((rec, i) => (
                                                    <span key={i} className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded-full font-bold">
                                                        {rec.name}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex justify-start"
                            >
                                <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-2 shadow-sm text-gray-400">
                                    <Loader2 size={16} className="animate-spin" />
                                    <span className="text-xs font-medium">La IA está pensando...</span>
                                </div>
                            </motion.div>
                        )}
                        <div ref={messagesEndRef} />
                    </AnimatePresence>
                </div>

                {/* Chat Input */}
                <div className="p-4 bg-white border-t border-gray-100">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            disabled={isTyping}
                            placeholder={isTyping ? "Esperando respuesta..." : "Pregunta algo como: '¿Qué me recomiendas para una boda?'"}
                            className="flex-1 border-gray-100 rounded-xl focus:ring-primary focus:border-primary px-4 text-sm disabled:bg-gray-50"
                        />
                        <button
                            onClick={handleSend}
                            disabled={isTyping}
                            className={`bg-primary text-white p-3 rounded-xl transition-all ${isTyping ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 active:scale-95'}`}
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIAgent;
