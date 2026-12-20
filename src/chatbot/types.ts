export type TopicId =
  | 'admissions'
  | 'courses'
  | 'fees'
  | 'library'
  | 'examination'
  | 'scholarships'
  | 'hostel'
  | 'transportation'
  | 'campus_facilities'
  | 'contact_support';

export type IntentId =
  | TopicId
  | 'admissions_eligibility'
  | 'greeting'
  | 'gratitude'
  | 'help'
  | 'fallback';

export interface QuickReplyOption {
  label: string;
  query: string;
  topicId?: TopicId;
}

export interface ResponseBlock {
  heading?: string;
  paragraphs?: string[];
  orderedList?: string[];
  unorderedList?: string[];
  sampleNote?: string;
  followUp?: string;
}

export interface IntentRule {
  id: IntentId;
  title: string;
  categoryLabel: string;
  isCoreTopic?: boolean;
  sidebarIconName?: string;
  quickQuery?: string;
  phrases: string[];
  keywords: string[];
  synonyms: string[];
  negativeKeywords?: string[];
  priorityBoost?: number;
  response: ResponseBlock;
  suggestedReplies: QuickReplyOption[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text?: string;
  responseBlock?: ResponseBlock;
  intentId?: IntentId;
  intentLabel?: string;
  matchedTerms?: string[];
  timestamp: string;
  quickReplies?: QuickReplyOption[];
  isFallback?: boolean;
}

export interface EngineMatchResult {
  intentId: IntentId;
  intentLabel: string;
  confidence: number;
  matchedTerms: string[];
  responseBlock: ResponseBlock;
  suggestedReplies: QuickReplyOption[];
  isFallback: boolean;
}
