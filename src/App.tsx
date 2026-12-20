import React, { useCallback, useEffect, useRef, useState } from 'react';
import { resolveIntent } from './chatbot/intentEngine';
import { ChatMessage, IntentId, QuickReplyOption, TopicId } from './chatbot/types';
import { ChatInput } from './components/ChatInput';
import { ChatWindow } from './components/ChatWindow';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { INITIAL_QUICK_REPLIES, WELCOME_MESSAGE_TEXT } from './data/knowledgeBase';

const STORAGE_KEY = 'campusconnect_chat_history_v1';

function formatTimestamp(date: Date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: `welcome-${Date.now()}`,
    sender: 'bot',
    text: WELCOME_MESSAGE_TEXT,
    intentId: 'greeting',
    intentLabel: 'Welcome Assistant',
    timestamp: formatTimestamp(),
    quickReplies: INITIAL_QUICK_REPLIES,
  };
}

function loadSavedMessages(): ChatMessage[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [createWelcomeMessage()];
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as ChatMessage[];
    }
  } catch {
    // Ignore corrupt localStorage entries and fall back to fresh welcome state
  }
  return [createWelcomeMessage()];
}

export const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadSavedMessages());
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeIntent, setActiveIntent] = useState<IntentId | undefined>(undefined);
  const typingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [messages]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && sidebarOpen) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [sidebarOpen]);

  const handleSendQuery = useCallback((rawText: string) => {
    const text = rawText.trim();
    if (!text) return;

    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      sender: 'user',
      text,
      timestamp: formatTimestamp(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    const match = resolveIntent(text);
    setActiveIntent(match.intentId);

    typingTimerRef.current = window.setTimeout(() => {
      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        sender: 'bot',
        responseBlock: match.responseBlock,
        intentId: match.intentId,
        intentLabel: match.intentLabel,
        matchedTerms: match.matchedTerms,
        timestamp: formatTimestamp(),
        quickReplies: match.suggestedReplies,
        isFallback: match.isFallback,
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
      typingTimerRef.current = null;
    }, 320);
  }, []);

  const handleSelectQuickReply = useCallback(
    (option: QuickReplyOption) => {
      if (isTyping) return;
      handleSendQuery(option.query);
    },
    [handleSendQuery, isTyping]
  );

  const handleSelectSidebarTopic = useCallback(
    (query: string, topicId: TopicId) => {
      if (isTyping) return;
      setActiveIntent(topicId);
      handleSendQuery(query);
    },
    [handleSendQuery, isTyping]
  );

  const handleResetChat = useCallback(() => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    setIsTyping(false);
    setActiveIntent(undefined);
    const fresh = [createWelcomeMessage()];
    setMessages(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <div className="app-shell">
      <Sidebar
        activeIntent={activeIntent}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onSelectTopic={handleSelectSidebarTopic}
      />

      <main className="chat-workspace">
        <Header
          messageCount={messages.length}
          onOpenMenu={() => setSidebarOpen(true)}
          onResetChat={handleResetChat}
        />

        <ChatWindow
          messages={messages}
          isTyping={isTyping}
          onSelectQuickReply={handleSelectQuickReply}
        />

        <ChatInput disabled={isTyping} onSendMessage={handleSendQuery} />
      </main>
    </div>
  );
};

export default App;
