import React from 'react';
import { AlertCircle, Bot, Info, Sparkles, User } from 'lucide-react';
import { ChatMessage, QuickReplyOption } from '../chatbot/types';
import { QuickReplies } from './QuickReplies';

interface MessageBubbleProps {
  message: ChatMessage;
  showQuickReplies: boolean;
  onSelectQuickReply: (option: QuickReplyOption) => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  showQuickReplies,
  onSelectQuickReply,
}) => {
  const isUser = message.sender === 'user';
  const block = message.responseBlock;

  return (
    <article
      className={`message-row ${isUser ? 'is-user' : 'is-bot'}`}
      aria-label={`${isUser ? 'You' : 'CampusConnect'} at ${message.timestamp}`}
    >
      <div className={`msg-avatar ${isUser ? 'is-user' : 'is-bot'}`} aria-hidden="true">
        {isUser ? <User size={18} /> : <Bot size={18} />}
      </div>

      <div className="message-content-col">
        <div className="message-meta">
          <span className="sender-label">{isUser ? 'You' : 'CampusConnect'}</span>
          {!isUser && message.intentLabel && (
            <span className={`intent-tag ${message.isFallback ? 'is-fallback' : ''}`}>
              {message.isFallback ? (
                <AlertCircle size={11} aria-hidden="true" />
              ) : (
                <Sparkles size={11} aria-hidden="true" />
              )}
              <span>{message.intentLabel}</span>
            </span>
          )}
          <time dateTime={message.timestamp}>{message.timestamp}</time>
        </div>

        <div
          className={`bubble ${isUser ? 'is-user' : 'is-bot'} ${
            message.isFallback ? 'is-fallback-bubble' : ''
          }`}
        >
          {message.text && !block && <p className="bubble-text-pre">{message.text}</p>}

          {block && (
            <div>
              {block.heading && <h3 className="response-heading">{block.heading}</h3>}

              {block.paragraphs?.map((para, idx) => (
                <p key={idx} className="response-para">
                  {para}
                </p>
              ))}

              {block.orderedList && block.orderedList.length > 0 && (
                <ol className="response-ordered-list">
                  {block.orderedList.map((step, idx) => (
                    <li key={idx} className="response-ordered-item">
                      <span className="step-badge" aria-hidden="true">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              )}

              {block.unorderedList && block.unorderedList.length > 0 && (
                <ul className="response-unordered-list">
                  {block.unorderedList.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {block.sampleNote && (
                <div className="sample-callout" role="note">
                  <Info size={15} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <span>{block.sampleNote}</span>
                </div>
              )}

              {block.followUp && <p className="followup-prompt">{block.followUp}</p>}
            </div>
          )}
        </div>

        {!isUser && showQuickReplies && message.quickReplies && message.quickReplies.length > 0 && (
          <QuickReplies options={message.quickReplies} onSelect={onSelectQuickReply} />
        )}
      </div>
    </article>
  );
};
