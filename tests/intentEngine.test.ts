import { describe, expect, it } from 'vitest';
import { resolveIntent } from '../src/chatbot/intentEngine';

describe('CampusConnect Rule-Based Intent Engine', () => {
  it('recognizes admission phrasings accurately', () => {
    const queries = [
      'How can I apply for admission?',
      'How do I get admission?',
      'Admission process?',
      'I want to apply for college.',
      'Tell me about admissions.',
    ];
    for (const q of queries) {
      const res = resolveIntent(q);
      expect(res.intentId).toBe('admissions');
      expect(res.isFallback).toBe(false);
    }
  });

  it('recognizes courses & programs phrasings', () => {
    expect(resolveIntent('What courses are available?').intentId).toBe('courses');
    expect(resolveIntent('Tell me about undergraduate and postgraduate degrees').intentId).toBe('courses');
    expect(resolveIntent('Which BCA or MBA programs are offered?').intentId).toBe('courses');
  });

  it('recognizes fee information without colliding with hostel or bus fees', () => {
    expect(resolveIntent('What is the college fee?').intentId).toBe('fees');
    expect(resolveIntent('HOW TO PAY TUITION FEES').intentId).toBe('fees');
    expect(resolveIntent('What is the hostel fee?').intentId).toBe('hostel');
    expect(resolveIntent('What are the bus charges?').intentId).toBe('transportation');
  });

  it('recognizes library queries and avoids false positives on the verb "book"', () => {
    expect(resolveIntent('What are the library timings?').intentId).toBe('library');
    expect(resolveIntent('How do I borrow books from the reading room?').intentId).toBe('library');
    const flightRes = resolveIntent('Can you book me a flight?');
    expect(flightRes.intentId).toBe('fallback');
    expect(flightRes.isFallback).toBe(true);
  });

  it('recognizes examination queries', () => {
    expect(resolveIntent('When are the examinations?').intentId).toBe('examination');
    expect(resolveIntent('Where do I download my hall ticket and exam timetable?').intentId).toBe('examination');
  });

  it('recognizes scholarship queries including minor typos', () => {
    expect(resolveIntent('Are scholarships available?').intentId).toBe('scholarships');
    expect(resolveIntent('Tell me about financial aid and scholorship').intentId).toBe('scholarships');
  });

  it('recognizes hostel and transportation queries', () => {
    expect(resolveIntent('Does the college provide hostel facilities?').intentId).toBe('hostel');
    expect(resolveIntent('Is college transportation available?').intentId).toBe('transportation');
    expect(resolveIntent('Are shuttle bus routes available?').intentId).toBe('transportation');
  });

  it('recognizes campus facilities and contact support queries', () => {
    expect(resolveIntent('What facilities are available on campus?').intentId).toBe('campus_facilities');
    expect(resolveIntent('Do you have computer labs, sports, and cafeteria?').intentId).toBe('campus_facilities');
    expect(resolveIntent('How can I contact the college?').intentId).toBe('contact_support');
    expect(resolveIntent('Need student helpdesk email and office phone').intentId).toBe('contact_support');
  });

  it('handles out-of-domain, empty, and gibberish queries with fallback', () => {
    const unsupported = [
      'Can you book me a flight?',
      'What is the weather forecast tomorrow?',
      'Order me a pepperoni pizza',
      '   ',
      'xyzzy plugh',
    ];
    for (const q of unsupported) {
      const res = resolveIntent(q);
      expect(res.intentId).toBe('fallback');
      expect(res.isFallback).toBe(true);
      expect(res.suggestedReplies.length).toBeGreaterThanOrEqual(5);
    }
  });
});
