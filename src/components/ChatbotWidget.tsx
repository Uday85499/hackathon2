import { useEffect, useRef } from "react";
import "@n8n/chat/style.css";
import { createChat } from "@n8n/chat";

interface ChatbotWidgetProps {
  webhookUrl: string;
}

export const ChatbotWidget = ({ webhookUrl }: ChatbotWidgetProps) => {
  const mountedUrl = useRef<string | null>(null);

  useEffect(() => {
    if (!webhookUrl) return;
    if (mountedUrl.current === webhookUrl) return;

    // Clean previous widget DOM if reinitializing
    document.querySelectorAll("#n8n-chat, .chat-window-wrapper, .chat-window-toggle").forEach((el) => el.remove());

    try {
      createChat({
        webhookUrl,
        mode: "window",
        showWelcomeScreen: true,
        initialMessages: [
          "Hi there! 👋 I'm your Get fit coach.",
          "Ask me about workouts, nutrition, or how to stay consistent.",
        ],
        i18n: {
          en: {
            title: "Get fit Coach",
            subtitle: "Friendly guidance, anytime you need a nudge.",
            footer: "",
            getStarted: "Start chatting",
            inputPlaceholder: "Ask your coach…",
            closeButtonTooltip: "Close chat",
          },
        },
      });
      mountedUrl.current = webhookUrl;
    } catch (err) {
      console.error("Failed to init chat", err);
    }
  }, [webhookUrl]);

  return null;
};
