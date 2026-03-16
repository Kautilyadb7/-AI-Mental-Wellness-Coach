import { useState, useCallback } from "react";
import { useLocalStorage } from "./use-local-storage";
import { generateResponse } from "@/lib/wellness-responses";
import type { ChatMessage } from "@/types";

export function useChat() {
  const [messages, setMessages] = useLocalStorage<ChatMessage[]>("wellness-chat-messages", []);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = useCallback((content: string) => {
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI thinking delay
    const delay = 1000 + Math.random() * 1500;
    setTimeout(() => {
      const response = generateResponse(content);
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, delay);
  }, [setMessages]);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, [setMessages]);

  return { messages, isTyping, sendMessage, clearChat };
}
