import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Send, CornerDownLeft } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [message]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const isRTL = /[\u0600-\u06FF]/.test(message);

  return (
    <div className="relative rounded-2xl bg-white border border-cream-200 shadow-sm focus-within:ring-2 focus-within:ring-gold-500/20 focus-within:border-gold-300 transition-all p-2 flex items-end gap-2">
      <textarea
        ref={textareaRef}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Posez votre question juridique (Ex: كيفاش نأسس شركة ?)..."
        className={`w-full max-h-[200px] resize-none bg-transparent outline-none p-2 text-navy-900 placeholder:text-navy-300 min-h-[44px] ${
          isRTL ? "font-arabic" : "font-sans"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
        rows={1}
        disabled={isLoading}
      />
      <div className="flex-shrink-0 flex flex-col justify-end pb-1">
        <Button
          onClick={handleSubmit}
          disabled={!message.trim() || isLoading}
          size="icon"
          className={`h-10 w-10 rounded-xl transition-all ${
            message.trim()
              ? "bg-gold-500 hover:bg-gold-600 text-white shadow-md"
              : "bg-cream-100 text-cream-300"
          }`}
        >
          <Send className={`h-4 w-4 ${isRTL ? "-scale-x-100" : ""}`} />
        </Button>
      </div>
      
      {/* Visual hint for enter to send */}
      <div className="absolute -bottom-6 right-4 flex items-center text-[10px] text-navy-300 opacity-0 md:opacity-100 pointer-events-none">
        Entrée pour envoyer <CornerDownLeft className="h-3 w-3 ml-1" />
      </div>
    </div>
  );
}
