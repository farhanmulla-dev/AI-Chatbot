import React from 'react';
import {
  Award,
  BookOpen,
  Building2,
  Bus,
  CreditCard,
  FileCheck2,
  GraduationCap,
  Info,
  Landmark,
  Library,
  PhoneCall,
  X,
} from 'lucide-react';
import { INTENT_RULES } from '../data/knowledgeBase';
import { IntentId, TopicId } from '../chatbot/types';

interface SidebarProps {
  activeIntent?: IntentId;
  isOpen: boolean;
  onClose: () => void;
  onSelectTopic: (query: string, topicId: TopicId) => void;
}

const TOPIC_ICON_MAP: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap size={17} aria-hidden="true" />,
  BookOpen: <BookOpen size={17} aria-hidden="true" />,
  CreditCard: <CreditCard size={17} aria-hidden="true" />,
  Library: <Library size={17} aria-hidden="true" />,
  FileCheck2: <FileCheck2 size={17} aria-hidden="true" />,
  Award: <Award size={17} aria-hidden="true" />,
  Building2: <Building2 size={17} aria-hidden="true" />,
  Bus: <Bus size={17} aria-hidden="true" />,
  Landmark: <Landmark size={17} aria-hidden="true" />,
  PhoneCall: <PhoneCall size={17} aria-hidden="true" />,
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeIntent,
  isOpen,
  onClose,
  onSelectTopic,
}) => {
  const coreTopics = INTENT_RULES.filter((rule) => rule.isCoreTopic);

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`sidebar ${isOpen ? 'is-open' : ''}`}
        aria-label="CampusConnect Topic Directory"
      >
        <div className="sidebar-header">
          <div className="brand-lockup">
            <div className="brand-icon" aria-hidden="true">
              <GraduationCap size={22} />
            </div>
            <div className="brand-text">
              <div className="brand-name">CampusConnect</div>
              <div className="brand-role">Virtual College Assistant</div>
            </div>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close topic directory"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="sidebar-status-card">
          <div className="status-row">
            <span className="status-dot" aria-hidden="true" />
            <span>Assistant Online</span>
          </div>
          <p className="status-sub">
            Instant rule-based student &amp; visitor support across 10 campus departments.
          </p>
        </div>

        <nav className="sidebar-nav" aria-label="Supported College Topics">
          <div className="sidebar-section-label">Support Topics</div>
          <ul className="topic-list" role="list">
            {coreTopics.map((topic) => {
              const isActive =
                activeIntent === topic.id ||
                (activeIntent === 'admissions_eligibility' && topic.id === 'admissions');
              return (
                <li key={topic.id}>
                  <button
                    type="button"
                    className={`topic-nav-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      if (topic.quickQuery) {
                        onSelectTopic(topic.quickQuery, topic.id as TopicId);
                      }
                      onClose();
                    }}
                  >
                    {TOPIC_ICON_MAP[topic.sidebarIconName ?? 'BookOpen']}
                    <span>{topic.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="demo-badge-box">
            <Info size={16} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <span>
              <strong>Demo Mode:</strong> Sample college details are illustrative. Verify official
              dates, fees, and policies with college offices.
            </span>
          </div>
          <div className="sidebar-meta">
            <span>Local Rule-Based Engine</span>
            <span>v1.0</span>
          </div>
        </div>
      </aside>
    </>
  );
};
