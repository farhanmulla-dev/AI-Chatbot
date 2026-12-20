import React, { useEffect, useRef } from 'react';
import { ChatMessage, QuickReplyOption } from '../chatbot/types';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { WelcomeBanner } from './WelcomeBanner';

interface ChatWindowProps {
  messages: ChatMessage[];
  isTyping: boolean;
  onSelectQuickReply: (option: QuickReplyOption) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  isTyping,
  onSelectQuickReply,
}) => {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const bottomAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping]);

  // Attach quick replies only to the most recent bot message
  const lastBotIndex = messages.reduce(
    (acc, msg, idx) => (msg.sender === 'bot' ? idx : acc),
    -1
  );

  return (
    <div
      ref={scrollAreaRef}
      className="chat-scroll-area"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      aria-label="Conversation history"
    >
      <div className="chat-container">
        <WelcomeBanner />

        {messages.map((msg, idx) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            showQuickReplies={!isTyping && idx === lastBotIndex}
            onSelectQuickReply={onSelectQuickReply}
          />
        ))}

        {isTyping && <TypingIndicator />}

        <div ref={bottomAnchorRef} aria-hidden="true" />
      </div>
    </div>
  );
};
