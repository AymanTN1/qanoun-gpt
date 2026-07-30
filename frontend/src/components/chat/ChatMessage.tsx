import { Scale, Check, Copy, User } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

export type MessageRole = "user" | "assistant";

export interface ChatMessageProps {
  role: MessageRole;
  content: string;
  legalRefs?: string[];
  isSimulating?: boolean; // For typing animation
}

export function ChatMessage({ role, content, legalRefs, isSimulating }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = role === "user";
  const isRTL = /[\u0600-\u06FF]/.test(content);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Convert newlines to paragraphs
  const formattedContent = content.split('\n').map((paragraph, index) => (
    <p key={index} className="min-h-[1rem]">
      {paragraph}
    </p>
  ));

  return (
    <div className={`flex w-full gap-4 py-4 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {/* Avatar */}
      <div className="flex-shrink-0 flex items-start">
        {isUser ? (
          <div className="w-9 h-9 rounded-full bg-navy-100 flex items-center justify-center border border-cream-200">
            <User className="w-5 h-5 text-navy-500" />
          </div>
        ) : (
          <div className="w-9 h-9 rounded-xl bg-gradient-gold flex items-center justify-center shadow-sm">
            <Scale className="w-5 h-5 text-navy-900" strokeWidth={2.5} />
          </div>
        )}
      </div>

      {/* Message Content Area */}
      <div className={`flex flex-col max-w-[85%] sm:max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        {/* Main Bubble */}
        <div
          className={`relative group px-5 py-3.5 text-[15px] leading-relaxed shadow-sm ${
            isUser
              ? "bg-navy-900 text-white rounded-2xl rounded-tr-sm"
              : "bg-white border border-cream-200 text-navy-800 rounded-2xl rounded-tl-sm"
          }`}
          dir={isRTL ? "rtl" : "ltr"}
        >
          {/* Content */}
          <div className={`space-y-3 ${isRTL ? "font-arabic" : "font-sans"}`}>
            {isSimulating ? (
              <div className="flex space-x-1 items-center h-5 opacity-50 px-2" dir="ltr">
                <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            ) : (
              formattedContent
            )}
          </div>

          {/* Copy Button (Only for AI) */}
          {!isUser && !isSimulating && (
            <button
              onClick={handleCopy}
              className={`absolute top-2 ${
                isRTL ? "left-2" : "right-2"
              } p-1.5 rounded-lg opacity-0 group-hover:opacity-100 bg-cream-50 hover:bg-cream-100 text-navy-400 transition-all`}
              title="Copier la réponse"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Legal References (Only for AI) */}
        {!isUser && legalRefs && legalRefs.length > 0 && !isSimulating && (
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="text-xs font-medium text-navy-400 self-center uppercase tracking-wider mr-1">
              Sources:
            </span>
            {legalRefs.map((ref, idx) => (
              <Badge key={idx} variant="outline" className="bg-cream-100/50 border-cream-200 text-gold-600 text-[11px] font-medium hover:bg-cream-200 transition-colors cursor-default">
                {ref}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
