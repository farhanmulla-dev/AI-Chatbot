import React from 'react';
import { Bot } from 'lucide-react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="message-row is-bot" aria-label="CampusConnect is typing">
      <div className="msg-avatar is-bot" aria-hidden="true">
        <Bot size={18} />
      </div>
      <div className="message-content-col">
        <div className="message-meta">
          <span className="sender-label">CampusConnect</span>
          <span>Typing…</span>
        </div>
        <div className="typing-bubble" role="status" aria-live="off">
          <span className="typing-dot" />
          <span className="typing-dot" />
          <span className="typing-dot" />
        </div>
      </div>
    </div>
  );
};
