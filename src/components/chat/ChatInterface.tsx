import { useEffect, useRef } from "react";
import { useChat } from "@/hooks/use-chat";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { TypingIndicator } from "./TypingIndicator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trash2, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ChatInterface() {
  const { messages, isTyping, sendMessage, clearChat } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] md:h-[calc(100vh-6rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Heart className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">MindfulAI Coach</h2>
            <p className="text-xs text-muted-foreground">Here to listen and support you</p>
          </div>
        </div>
        {messages.length > 0 && (
          <Button variant="ghost" size="icon" onClick={clearChat} className="text-muted-foreground hover:text-destructive">
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 -mx-2 px-2">
        <div className="flex flex-col gap-4 py-4">
          {messages.length === 0 && (
            <div className="text-center py-12 animate-fade-in">
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-lg font-medium text-foreground mb-2">Welcome to your safe space</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                I'm your AI wellness companion. Share what's on your mind, ask for coping strategies,
                or just talk. Everything stays private on your device.
              </p>
              <div className="flex flex-wrap justify-center gap-2 mt-6">
                {["I'm feeling anxious", "I need to vent", "Help me relax", "I'm grateful today"].map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => sendMessage(prompt)}
                    className="px-3 py-1.5 rounded-full border bg-card text-xs text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="pt-3">
        <ChatInput onSend={sendMessage} disabled={isTyping} />
      </div>
    </div>
  );
}
