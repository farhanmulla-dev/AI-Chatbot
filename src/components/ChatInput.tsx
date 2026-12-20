import React, { useRef, useState } from 'react';
import { SendHorizontal } from 'lucide-react';

interface ChatInputProps {
  disabled: boolean;
  onSendMessage: (text: string) => void;
}

export const ChatInput: React.FC<ChatInputProps> = ({ disabled, onSendMessage }) => {
  const [value, setValue] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const resetTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSendMessage(trimmed);
    setValue('');
    resetTextareaHeight();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      // IME-safe check: prevent submitting while composing characters (incl. WebKit keyCode 229)
      if (e.nativeEvent.isComposing || e.keyCode === 229) {
        return;
      }
      formRef.current?.requestSubmit();
    }
  };

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <div className="composer-wrapper">
      <form ref={formRef} className="composer-form" onSubmit={handleSubmit}>
        <div className="composer-box">
          <label htmlFor="chat-input" className="visually-hidden">
            Ask CampusConnect a college-related question
          </label>
          <textarea
            ref={textareaRef}
            id="chat-input"
            className="composer-textarea"
            rows={1}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask about admissions, courses, fees, library, exams, hostel..."
            aria-describedby="composer-hint"
            disabled={disabled}
          />
          <button
            type="submit"
            className="send-btn"
            disabled={!canSend}
            aria-label="Send message"
          >
            <span className="send-btn-text">Send</span>
            <SendHorizontal size={17} aria-hidden="true" />
          </button>
        </div>
        <div id="composer-hint" className="composer-hint-row">
          <span>Press Enter to send • Shift+Enter for new line</span>
          <span>Powered by custom rule-based intent engine</span>
        </div>
      </form>
    </div>
  );
};
