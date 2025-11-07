// src/lib/gemini-analyzer.ts

import { ThreatAnalysis } from "../types";
import { detectNigerianPatterns } from "./nigerian-pattern";

// Mock Gemini AI analysis for demo
export class GeminiAnalyzer {
  static async analyzeEmail(content: string, subject: string): Promise<ThreatAnalysis> {
    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const nigerianPatterns = detectNigerianPatterns(content + ' ' + subject);
    
    // Calculate threat score based on patterns
    let baseScore = 0;
    const indicators: string[] = [];

    nigerianPatterns.forEach(pattern => {
      baseScore += pattern.risk;
      indicators.push(`${pattern.type}: ${pattern.pattern}`);
    });

    // Additional heuristic checks
    if (content.includes('password') || content.includes('login')) {
      baseScore += 0.5;
      indicators.push('Credentials request detected');
    }

    if (content.includes('http://') && !content.includes('https://')) {
      baseScore += 0.3;
      indicators.push('Unsecure HTTP links');
    }

    const finalScore = Math.min(baseScore, 10);
    
    return {
      score: finalScore,
      level: finalScore < 3 ? 'low' : finalScore < 6 ? 'medium' : finalScore < 9 ? 'high' : 'critical',
      indicators,
      nigerianPatterns
    };
  }
}