import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { QuickReplyOption } from '../chatbot/types';

interface QuickRepliesProps {
  options: QuickReplyOption[];
  onSelect: (option: QuickReplyOption) => void;
}

export const QuickReplies: React.FC<QuickRepliesProps> = ({ options, onSelect }) => {
  if (!options.length) return null;

  return (
    <div className="quick-replies" role="group" aria-label="Suggested topics">
      {options.map((option) => (
        <button
          key={`${option.label}-${option.query}`}
          type="button"
          className="quick-reply-btn"
          onClick={() => onSelect(option)}
        >
          <span>{option.label}</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
};
