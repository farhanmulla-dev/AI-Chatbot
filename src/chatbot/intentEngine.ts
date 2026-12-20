import {
  FALLBACK_RESPONSE_BLOCK,
  INITIAL_QUICK_REPLIES,
  INTENT_RULES,
  SYNONYM_MAP,
} from '../data/knowledgeBase';
import { EngineMatchResult, IntentRule } from './types';

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'am',
  'was',
  'were',
  'be',
  'been',
  'to',
  'of',
  'in',
  'on',
  'at',
  'for',
  'from',
  'by',
  'with',
  'about',
  'what',
  'when',
  'where',
  'who',
  'whom',
  'which',
  'how',
  'can',
  'could',
  'do',
  'does',
  'did',
  'will',
  'would',
  'should',
  'i',
  'me',
  'my',
  'we',
  'you',
  'your',
  'it',
  'this',
  'that',
  'there',
  'please',
  'tell',
  'give',
  'know',
  'want',
  'need',
  'get',
  'provide',
  'available',
  'college',
]);

/**
 * Normalizes user text: lowercase, strips punctuation, collapses whitespace.
 */
export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Tokenizes normalized text and applies domain synonym canonicalization.
 */
export function tokenizeAndNormalize(normalizedText: string): string[] {
  if (!normalizedText) return [];
  return normalizedText
    .split(' ')
    .filter(Boolean)
    .map((token) => SYNONYM_MAP[token] ?? token);
}

/**
 * Lightweight bounded Levenshtein distance for typo resilience on longer words.
 */
function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 99;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dp: number[][] = Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[a.length][b.length];
}

function scoreRule(
  rule: IntentRule,
  normalizedText: string,
  tokens: string[],
  rawTokens: string[]
): { score: number; matchedTerms: string[] } {
  let score = 0;
  const matched = new Set<string>();
  const meaningfulTokens = tokens.filter((t) => !STOP_WORDS.has(t));
  const tokenSet = new Set(tokens);
  const rawTokenSet = new Set(rawTokens);

  // 1. Exact phrase matches (highest confidence)
  for (const phrase of rule.phrases) {
    const normPhrase = normalizeText(phrase);
    if (normPhrase && normalizedText.includes(normPhrase)) {
      score += 6;
      matched.add(phrase);
    }
  }

  // 2. Primary keyword matching (exact, prefix stem, or small typo distance)
  for (const kw of rule.keywords) {
    const normKw = SYNONYM_MAP[normalizeText(kw)] ?? normalizeText(kw);
    if (tokenSet.has(normKw) || rawTokenSet.has(normalizeText(kw))) {
      score += 3;
      matched.add(kw);
      continue;
    }

    // Prefix stem or typo tolerance only for longer domain words (length >= 6)
    // to prevent short everyday verbs like "book" or "room" from false-matching.
    if (normKw.length >= 6) {
      for (const tok of meaningfulTokens) {
        if (tok.length < 5) continue;
        if (tok.startsWith(normKw.slice(0, 5)) || normKw.startsWith(tok.slice(0, 5))) {
          score += 2;
          matched.add(kw);
          break;
        }
        if (
          tok.length >= 6 &&
          Math.abs(tok.length - normKw.length) <= 1 &&
          levenshtein(tok, normKw) === 1
        ) {
          score += 1.8;
          matched.add(kw);
          break;
        }
      }
    }
  }

  // 3. Synonym matching
  for (const syn of rule.synonyms) {
    const normSyn = SYNONYM_MAP[normalizeText(syn)] ?? normalizeText(syn);
    if (tokenSet.has(normSyn) || rawTokenSet.has(normalizeText(syn))) {
      score += 2.2;
      matched.add(syn);
    }
  }

  // 4. Negative disambiguation penalty to prevent keyword overlap
  if (rule.negativeKeywords && score > 0) {
    for (const neg of rule.negativeKeywords) {
      const normNeg = normalizeText(neg);
      if (normalizedText.includes(normNeg) || tokenSet.has(normNeg)) {
        score -= 3.5;
      }
    }
  }

  // 5. Optional priority boost for specific intents (e.g., hostel/transport over generic fee)
  if (score > 0 && rule.priorityBoost) {
    score += rule.priorityBoost;
  }

  // Pure greeting/thanks shouldn't override an actual domain question
  if ((rule.id === 'greeting' || rule.id === 'gratitude') && score > 0) {
    const hasDomainWord = meaningfulTokens.some((t) =>
      INTENT_RULES.some(
        (other) =>
          other.isCoreTopic &&
          (other.keywords.includes(t) || other.synonyms.includes(t))
      )
    );
    if (hasDomainWord) {
      score = 0;
    }
  }

  return { score, matchedTerms: Array.from(matched) };
}

const MATCH_THRESHOLD = 2.0;

/**
 * Evaluates user input against the CampusConnect knowledge base using
 * deterministic rule-based intent recognition, synonym normalization,
 * negative disambiguation, and fallback handling.
 */
export function resolveIntent(userInput: string): EngineMatchResult {
  const normalized = normalizeText(userInput);
  if (!normalized) {
    return {
      intentId: 'fallback',
      intentLabel: 'Fallback Response',
      confidence: 0,
      matchedTerms: [],
      responseBlock: FALLBACK_RESPONSE_BLOCK,
      suggestedReplies: INITIAL_QUICK_REPLIES,
      isFallback: true,
    };
  }

  const rawTokens = normalized.split(' ').filter(Boolean);
  const tokens = tokenizeAndNormalize(normalized);

  let bestRule: IntentRule | null = null;
  let bestScore = 0;
  let bestTerms: string[] = [];

  for (const rule of INTENT_RULES) {
    const { score, matchedTerms } = scoreRule(rule, normalized, tokens, rawTokens);
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
      bestTerms = matchedTerms;
    }
  }

  if (!bestRule || bestScore < MATCH_THRESHOLD) {
    return {
      intentId: 'fallback',
      intentLabel: 'Fallback Response',
      confidence: 0,
      matchedTerms: [],
      responseBlock: FALLBACK_RESPONSE_BLOCK,
      suggestedReplies: INITIAL_QUICK_REPLIES,
      isFallback: true,
    };
  }

  const normalizedConfidence = Math.min(100, Math.round((bestScore / 9) * 100));

  return {
    intentId: bestRule.id,
    intentLabel: bestRule.categoryLabel,
    confidence: normalizedConfidence,
    matchedTerms: bestTerms,
    responseBlock: bestRule.response,
    suggestedReplies: bestRule.suggestedReplies,
    isFallback: false,
  };
}
