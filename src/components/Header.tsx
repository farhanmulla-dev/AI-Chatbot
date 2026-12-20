import React from 'react';
import { Bot, Menu, RotateCcw } from 'lucide-react';

interface HeaderProps {
  messageCount: number;
  onOpenMenu: () => void;
  onResetChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  messageCount,
  onOpenMenu,
  onResetChat,
}) => {
  return (
    <header className="chat-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMenu}
          aria-label="Open topic directory"
        >
          <Menu size={20} aria-hidden="true" />
        </button>

        <div className="header-avatar" aria-hidden="true">
          <Bot size={22} />
        </div>

        <div className="header-title-wrap">
          <div className="header-title-row">
            <h1 className="header-title">CampusConnect</h1>
            <span className="online-pill">
              <span className="online-pill-dot" aria-hidden="true" />
              Online
            </span>
          </div>
          <p className="header-subtitle">
            Virtual College Assistant • Admissions, Courses, Fees, Library &amp; Campus Support
          </p>
        </div>
      </div>

      <div className="header-actions">
        <span className="msg-count-pill" aria-label={`${messageCount} messages in conversation`}>
          {messageCount} {messageCount === 1 ? 'message' : 'messages'}
        </span>
        <button
          type="button"
          className="reset-btn"
          onClick={onResetChat}
          aria-label="Reset conversation"
        >
          <RotateCcw size={16} aria-hidden="true" />
          <span className="reset-label">Reset Chat</span>
        </button>
      </div>
    </header>
  );
};
