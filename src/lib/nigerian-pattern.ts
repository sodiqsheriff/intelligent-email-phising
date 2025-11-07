import { NigerianPattern } from "../types";

// src/lib/nigerian-patterns.ts
export const NIGERIAN_PATTERNS = {
  PIDGIN_KEYWORDS: ['abeg', 'na wa', 'chai', 'wahala', 'shebi'],
  URGENCY_PATTERNS: ['urgent', 'immediately', 'last chance', 'final notice', 'act now'],
  FINANCIAL_SCAMS: ['CBN', 'BVN', 'tax refund', 'lottery', 'inheritance', 'million dollars'],
  GOVERNMENT_IMPERSONATION: ['EFCC', 'CBN directive', 'federal government', 'national security']
};

export function detectNigerianPatterns(content: string): NigerianPattern[] {
  const patterns: NigerianPattern[] = [];
  const text = content.toLowerCase();

  // Check for Pidgin English
  NIGERIAN_PATTERNS.PIDGIN_KEYWORDS.forEach(keyword => {
    if (text.includes(keyword)) {
      patterns.push({
        type: 'PIDGIN',
        pattern: keyword,
        risk: 0.7
      });
    }
  });

  // Check urgency patterns
  NIGERIAN_PATTERNS.URGENCY_PATTERNS.forEach(pattern => {
    if (text.includes(pattern)) {
      patterns.push({
        type: 'URGENCY',
        pattern,
        risk: 0.8
      });
    }
  });

  return patterns;
}