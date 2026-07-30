"use client";

import { useState, useRef, useEffect } from "react";
import { ChatMessage, MessageRole } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { Info } from "lucide-react";

interface Message {
  id: string;
  role: MessageRole;
  content: string;
  legalRefs?: string[];
}

// Initial mock welcome message
const initialMessages: Message[] = [
  {
    id: "welcome",
    role: "assistant",
    content: "Bonjour ! Je suis l'assistant juridique virtuel de Qanoun.ma.\n\nJe suis là pour répondre à vos questions sur le droit marocain (Code Pénal, Code du Travail, Code de la Famille, etc.). Vous pouvez me parler en Darija, Arabe classique, ou Français.\n\nComment puis-je vous aider aujourd'hui ?",
  },
];

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isSimulating, setIsSimulating] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSimulating]);

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsSimulating(true);

    // Mock API Call delay (Simulating RAG processing)
    setTimeout(() => {
      const isArabic = /[\u0600-\u06FF]/.test(content);
      
      const mockResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: isArabic 
          ? "شكرا على سؤالك. وفقا للقانون المغربي، هذا الموضوع ينظمه مدونة الشغل. \n\n(هذه إجابة تجريبية مؤقتة في انتظار ربط الذكاء الاصطناعي بالمحرك القانوني في المرحلة 2)."
          : "Merci pour votre question. D'après la législation marocaine en vigueur, cette situation est encadrée par le D.O.C.\n\n(Ceci est une réponse de simulation en attendant l'intégration du moteur RAG à l'Étape 2).",
        legalRefs: isArabic ? ["مدونة الشغل", "قانون الالتزامات والعقود"] : ["D.O.C Marocain", "Code de procédure civile"],
      };

      setMessages((prev) => [...prev, mockResponse]);
      setIsSimulating(false);
    }, 2500); // 2.5s delay to simulate thinking
  };

  return (
    <div className="flex flex-col h-full bg-cream-50 rounded-2xl overflow-hidden border border-cream-200 shadow-sm relative">
      {/* Header Info Banner */}
      <div className="bg-navy-900 text-white px-4 py-3 flex items-center justify-center gap-2 text-xs font-medium z-10 shadow-sm">
        <Info className="h-4 w-4 text-gold-400" />
        <p>Interface de simulation. Le moteur IA juridique complet sera intégré à l'Étape 2.</p>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-2">
        {messages.map((msg) => (
          <ChatMessage
            key={msg.id}
            role={msg.role}
            content={msg.content}
            legalRefs={msg.legalRefs}
          />
        ))}
        
        {isSimulating && (
          <ChatMessage
            role="assistant"
            content=""
            isSimulating={true}
          />
        )}
        <div ref={messagesEndRef} className="h-4" />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white/50 backdrop-blur-md border-t border-cream-200 z-10">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSendMessage={handleSendMessage} isLoading={isSimulating} />
          <div className="text-center mt-3">
            <p className="text-[10px] text-navy-400 font-medium">
              L'IA peut faire des erreurs. Consultez un professionnel du droit pour des conseils officiels.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
